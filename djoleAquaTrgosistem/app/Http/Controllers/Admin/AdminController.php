<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ArtikalBarkod;
use App\Models\ArtikalCenaIstorija;
use App\Models\Dobavljac;
use App\Models\JedinicaMere;
use App\Models\Kategorija;
use App\Models\Korisnici;
use App\Models\PodaciOFirmi;
use App\Models\PoreskaStopa;
use App\Models\Porudzbine;
use App\Models\Proizvod;
use App\Models\Proizvodjac;
use App\Models\StavkePorudzbine;
use App\Models\Zaliha;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class AdminController extends Controller
{
    public function dashboard(): Response
    {
        $stats = [
            'ukupnoProizvoda' => Proizvod::count(),
            'aktivniProizvodi' => Proizvod::where('is_active', true)->count(),
            'ispodMinZalihe' => Proizvod::where('usluga', false)
                ->whereColumn('stock_quantity', '<', 'min_zaliha')
                ->count(),
            'ukupnoPorudzbina' => Porudzbine::count(),
            'naCekanju' => Porudzbine::where('status', 'na_cekanju')->count(),
            'cekaB2b' => Korisnici::where('user_type', 'pravno_lice')
                ->where('is_approved_b2b', false)
                ->count(),
            'ukupanPrihod' => (float) Porudzbine::where('status', '!=', 'otkazano')->sum('total_amount'),
            'ukupnoKorisnika' => Korisnici::where('role', 'kupac')->count(),
        ];

        $recentOrders = Porudzbine::with('korisnik')
            ->orderByDesc('created_at')
            ->orderByDesc('id')
            ->limit(8)
            ->get();

        $lowStock = Proizvod::with('jedinicaMere')
            ->where('usluga', false)
            ->whereColumn('stock_quantity', '<', 'min_zaliha')
            ->orderBy('stock_quantity')
            ->limit(8)
            ->get();

        return Inertia::render('Admin/Dashboard', [
            'stats' => $stats,
            'recentOrders' => $recentOrders,
            'lowStock' => $lowStock,
        ]);
    }

    public function orders(Request $request): Response
    {
        $query = Porudzbine::with(['korisnik', 'adresa', 'stavke.proizvod.jedinicaMere', 'faktura'])
            ->orderByDesc('created_at')
            ->orderByDesc('id');

        if ($status = $request->query('status')) {
            if ($status !== 'sve') {
                $query->where('status', $status);
            }
        }

        if ($search = trim((string) $request->query('search', ''))) {
            $query->where(function ($q) use ($search) {
                if (ctype_digit($search)) {
                    $q->orWhere('id', (int) $search);
                }
                $q->orWhereHas('korisnik', function ($u) use ($search) {
                    $u->where('email', 'like', "%{$search}%")
                        ->orWhere('first_name', 'like', "%{$search}%")
                        ->orWhere('last_name', 'like', "%{$search}%");
                });
            });
        }

        return Inertia::render('Admin/Orders', [
            'orders' => $query->paginate(20)->withQueryString(),
            'filters' => [
                'status' => $request->query('status', 'sve'),
                'search' => $request->query('search', ''),
            ],
        ]);
    }

    public function updateOrderStatus(Request $request, int $id): RedirectResponse
    {
        $validated = $request->validate([
            'status' => ['required', Rule::in(['na_cekanju', 'u_obradi', 'poslato', 'isporuceno', 'otkazano'])],
        ]);

        $porudzbina = Porudzbine::where('id', $id)
            ->where('user_id', $request->user()->id)
            ->lockForUpdate()
            ->firstOrFail();

        $noviStatus = $validated['status'];
        $stariStatus = $porudzbina->status;

        if ($noviStatus === 'otkazano' && $stariStatus !== 'na_cekanju') {
            return back()->withErrors([
                'order' => 'Moguće je otkazati samo porudžbine koje su na čekanju.',
            ]);
        }

        if ($stariStatus === $noviStatus) {
            return back();
        }

        DB::transaction(function () use ($porudzbina, $stariStatus, $noviStatus) {
            $porudzbina->update(['status' => $noviStatus]);

            if ($noviStatus === 'otkazano' && $stariStatus !== 'otkazano') {
                $stavke = StavkePorudzbine::where('order_id', $porudzbina->id)->get();

                foreach ($stavke as $stavka) {
                    $proizvod = Proizvod::where('id', $stavka->product_id)
                        ->lockForUpdate()
                        ->first();

                    if (!$proizvod || $proizvod->usluga) {
                        continue;
                    }

                    $kolicina = (float) $stavka->quantity;

                    $zaliha = Zaliha::where('artikal_id', $proizvod->id)
                        ->orderBy('magacin_id')
                        ->first();

                    if ($zaliha) {
                        $novaKolicina = round((float) $zaliha->kolicina + $kolicina, 3);

                        Zaliha::where('artikal_id', $zaliha->artikal_id)
                            ->where('magacin_id', $zaliha->magacin_id)
                            ->update(['kolicina' => $novaKolicina]);
                    }

                    $novoStanje = round((float) $proizvod->stock_quantity + $kolicina, 3);
                    Proizvod::where('id', $proizvod->id)->update([
                        'stock_quantity' => floor($novoStanje) == $novoStanje ? (int) $novoStanje : $novoStanje,
                    ]);
                }
            }
        });

        return back();
    }

    public function products(Request $request): Response
    {
        $query = Proizvod::with(['kategorija', 'proizvodjac', 'jedinicaMere', 'poreskaStopa', 'glavniBarkod'])
            ->orderByDesc('id');

        if ($search = trim((string) $request->query('search', ''))) {
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('sku', 'like', "%{$search}%")
                    ->orWhere('kataloski_broj', 'like', "%{$search}%")
                    ->orWhereHas('barkodovi', fn($b) => $b->where('barkod', 'like', "%{$search}%"));
            });
        }

        if ($catId = $request->query('category_id')) {
            $query->where('category_id', (int) $catId);
        }

        if ($stock = $request->query('stock')) {
            if ($stock === 'low') {
                $query->where('usluga', false)->whereColumn('stock_quantity', '<', 'min_zaliha');
            } elseif ($stock === 'out') {
                $query->where('usluga', false)->where('stock_quantity', '<=', 0);
            }
        }

        return Inertia::render('Admin/Products', [
            'products' => $query->paginate(20)->withQueryString(),
            'filters' => [
                'search' => $request->query('search', ''),
                'category_id' => $request->query('category_id', ''),
                'stock' => $request->query('stock', ''),
            ],
            'kategorije' => Kategorija::orderBy('name')->get(['id', 'name', 'parent_id']),
            'proizvodjaci' => Proizvodjac::orderBy('naziv')->get(['id', 'naziv']),
            'jediniceMere' => JedinicaMere::orderBy('id')->get(['id', 'oznaka', 'naziv', 'decimalna']),
            'poreskeStope' => PoreskaStopa::orderBy('id')->get(['id', 'oznaka', 'stopa', 'naziv']),
            'dobavljaci' => Dobavljac::orderBy('naziv')->get(['id', 'naziv']),
        ]);
    }

    public function storeProduct(Request $request): RedirectResponse
    {
        $validated = $this->validateProduct($request);

        DB::transaction(function () use ($validated, $request) {
            $jm = JedinicaMere::find($validated['jm_id']);
            $brandName = !empty($validated['proizvodjac_id'])
                ? Proizvodjac::find($validated['proizvodjac_id'])?->naziv
                : ($validated['brand'] ?? null);

            $product = Proizvod::create([
                ...$validated,
                'brand' => $brandName,
                'unit' => $jm?->oznaka ?? 'kom',
                'kratak_naziv' => $validated['kratak_naziv'] ?: mb_substr($validated['name'], 0, 40),
                'kataloski_broj' => $validated['kataloski_broj'] ?: $validated['sku'],
            ]);

            $barkod = trim((string) $request->input('barkod', ''));
            if ($barkod === '') {
                $base = substr('200' . str_pad((string) $product->id, 9, '0', STR_PAD_LEFT), 0, 12);
                $sum = 0;
                for ($i = 0; $i < 12; $i++) {
                    $sum += ($i % 2 === 0) ? (int) $base[$i] : ((int) $base[$i] * 3);
                }
                $barkod = $base . ((10 - ($sum % 10)) % 10);
            }

            ArtikalBarkod::create([
                'artikal_id' => $product->id,
                'barkod' => $barkod,
                'glavni' => true,
                'kolicina' => 1,
            ]);

            Zaliha::create([
                'artikal_id' => $product->id,
                'magacin_id' => 1,
                'kolicina' => (float) ($product->stock_quantity ?? 0),
                'rezervisano' => 0,
            ]);

            ArtikalCenaIstorija::create([
                'artikal_id' => $product->id,
                'nabavna_cena' => (float) ($product->nabavna_cena ?? 0),
                'vpc' => (float) ($product->vpc ?? 0),
                'mpc' => (float) $product->price,
                'vazi_od' => now(),
            ]);
        });

        return back();
    }

    public function updateProduct(Request $request, int $id): RedirectResponse
    {
        $product = Proizvod::findOrFail($id);
        $validated = $this->validateProduct($request, $product->id);

        DB::transaction(function () use ($product, $validated, $request) {
            $oldPrice = (float) $product->price;
            $oldVpc = (float) $product->vpc;
            $oldNab = (float) $product->nabavna_cena;

            $jm = JedinicaMere::find($validated['jm_id']);
            $brandName = !empty($validated['proizvodjac_id'])
                ? Proizvodjac::find($validated['proizvodjac_id'])?->naziv
                : ($validated['brand'] ?? $product->brand);

            $product->update([
                ...$validated,
                'brand' => $brandName,
                'unit' => $jm?->oznaka ?? $product->unit,
                'kratak_naziv' => $validated['kratak_naziv'] ?: mb_substr($validated['name'], 0, 40),
            ]);

            if ($request->filled('barkod')) {
                ArtikalBarkod::updateOrCreate(
                    ['artikal_id' => $product->id, 'glavni' => true],
                    ['barkod' => trim((string) $request->input('barkod')), 'kolicina' => 1]
                );
            }

            Zaliha::updateOrCreate(
                ['artikal_id' => $product->id, 'magacin_id' => 1],
                ['kolicina' => (float) ($validated['stock_quantity'] ?? 0)]
            );

            if (
                $oldPrice !== (float) $product->price ||
                $oldVpc !== (float) $product->vpc ||
                $oldNab !== (float) $product->nabavna_cena
            ) {
                ArtikalCenaIstorija::where('artikal_id', $product->id)
                    ->whereNull('vazi_do')
                    ->update(['vazi_do' => now()]);

                ArtikalCenaIstorija::create([
                    'artikal_id' => $product->id,
                    'nabavna_cena' => (float) ($product->nabavna_cena ?? 0),
                    'vpc' => (float) ($product->vpc ?? 0),
                    'mpc' => (float) $product->price,
                    'vazi_od' => now(),
                ]);
            }
        });

        return back();
    }

    public function deleteProduct(int $id): RedirectResponse
    {
        Proizvod::findOrFail($id)->delete();

        return back();
    }

    public function categories(): Response
    {
        $categories = Kategorija::with('parent')
            ->withCount('proizvodi')
            ->orderByRaw('COALESCE(parent_id, id)')
            ->orderByRaw('parent_id IS NOT NULL')
            ->orderBy('redosled')
            ->orderBy('name')
            ->get();

        return Inertia::render('Admin/Categories', [
            'categories' => $categories,
            'parents' => Kategorija::whereNull('parent_id')->orderBy('redosled')->get(['id', 'name']),
        ]);
    }

    public function storeCategory(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'slug' => ['nullable', 'string', 'max:255', 'unique:kategorije,slug'],
            'parent_id' => ['nullable', 'integer', 'exists:kategorije,id'],
            'image_url' => ['nullable', 'string', 'max:500'],
            'redosled' => ['nullable', 'integer', 'min:0'],
            'is_active' => ['required', 'boolean'],
        ]);

        $slug = $validated['slug'] ?: Str::slug($validated['name']);
        if (Kategorija::where('slug', $slug)->exists()) {
            $slug .= '-' . rand(100, 999);
        }

        Kategorija::create([
            'name' => $validated['name'],
            'slug' => $slug,
            'parent_id' => $validated['parent_id'] ?: null,
            'image_url' => $validated['image_url'] ?: null,
            'redosled' => $validated['redosled'] ?? 0,
            'is_active' => $validated['is_active'],
        ]);

        return back();
    }

    public function updateCategory(Request $request, int $id): RedirectResponse
    {
        $category = Kategorija::findOrFail($id);

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'slug' => ['required', 'string', 'max:255', Rule::unique('kategorije', 'slug')->ignore($category->id)],
            'parent_id' => ['nullable', 'integer', 'exists:kategorije,id'],
            'image_url' => ['nullable', 'string', 'max:500'],
            'redosled' => ['nullable', 'integer', 'min:0'],
            'is_active' => ['required', 'boolean'],
        ]);

        if ((int) ($validated['parent_id'] ?? 0) === $category->id) {
            return back()->withErrors(['parent_id' => 'Kategorija ne može biti sama sebi nadkategorija.']);
        }

        $category->update([
            'name' => $validated['name'],
            'slug' => $validated['slug'],
            'parent_id' => $validated['parent_id'] ?: null,
            'image_url' => $validated['image_url'] ?: null,
            'redosled' => $validated['redosled'] ?? 0,
            'is_active' => $validated['is_active'],
        ]);

        return back();
    }

    public function deleteCategory(int $id): RedirectResponse
    {
        $category = Kategorija::withCount(['proizvodi', 'children'])->findOrFail($id);

        if ($category->proizvodi_count > 0 || $category->children_count > 0) {
            return back()->withErrors([
                'category' => 'Nije moguće obrisati kategoriju koja ima proizvode ili podkategorije.',
            ]);
        }

        $category->delete();

        return back();
    }

    public function b2b(): Response
    {
        $companies = Korisnici::with('podaciOFirmi')
            ->where('user_type', 'pravno_lice')
            ->orderBy('is_approved_b2b')
            ->orderByDesc('created_at')
            ->get();

        return Inertia::render('Admin/B2B', [
            'companies' => $companies,
        ]);
    }

    public function updateB2b(Request $request, int $id): RedirectResponse
    {
        $user = Korisnici::where('user_type', 'pravno_lice')->findOrFail($id);

        $validated = $request->validate([
            'is_approved_b2b' => ['required', 'boolean'],
            'discount_percentage' => ['required', 'numeric', 'min:0', 'max:100'],
        ]);

        DB::transaction(function () use ($user, $validated) {
            $user->update($validated);

            PodaciOFirmi::where('user_id', $user->id)->update([
                'verificated' => (bool) $validated['is_approved_b2b'],
            ]);
        });

        return back();
    }
    public function users(Request $request): Response
    {
        $query = Korisnici::orderByDesc('id');

        if ($role = $request->query('role')) {
            if ($role !== 'sve') {
                $query->where('role', $role);
            }
        }

        if ($search = trim((string) $request->query('search', ''))) {
            $query->where(function ($q) use ($search) {
                $q->where('email', 'like', "%{$search}%")
                    ->orWhere('first_name', 'like', "%{$search}%")
                    ->orWhere('last_name', 'like', "%{$search}%");
            });
        }

        return Inertia::render('Admin/Users', [
            'users' => $query->paginate(20)->withQueryString(),
            'filters' => [
                'role' => $request->query('role', 'sve'),
                'search' => $request->query('search', ''),
            ],
        ]);
    }

    public function storeUser(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'first_name' => ['required', 'string', 'max:100'],
            'last_name' => ['required', 'string', 'max:100'],
            'email' => ['required', 'email', 'max:255', 'unique:korisnici,email'],
            'phone' => ['nullable', 'string', 'max:30'],
            'role' => ['required', Rule::in(['admin', 'radnik', 'kupac'])],
            'password' => ['required', 'string', 'min:8'],
        ]);

        Korisnici::create([
            'first_name' => $validated['first_name'],
            'last_name' => $validated['last_name'],
            'email' => strtolower(trim($validated['email'])),
            'phone' => $validated['phone'] ?? '',
            'role' => $validated['role'],
            'user_type' => 'fizicko_lice',
            'password_hash' => Hash::make($validated['password']),
            'email_verified_at' => now(),
            'is_active' => 1,
        ]);

        return back();
    }

    public function updateUser(Request $request, int $id): RedirectResponse
    {
        $user = Korisnici::findOrFail($id);

        $validated = $request->validate([
            'role' => ['required', Rule::in(['admin', 'radnik', 'kupac'])],
            'is_active' => ['required', 'boolean'],
            'discount_percentage' => ['required', 'numeric', 'min:0', 'max:100'],
            'password' => ['nullable', 'string', 'min:8'],
        ]);

        $payload = [
            'role' => $validated['role'],
            'is_active' => $validated['is_active'],
            'discount_percentage' => $validated['discount_percentage'],
        ];

        if (!empty($validated['password'])) {
            $payload['password_hash'] = Hash::make($validated['password']);
        }

        $user->update($payload);

        return back();
    }

    private function validateProduct(Request $request, ?int $ignoreId = null): array
    {
        return $request->validate([
            'category_id' => ['required', 'integer', 'exists:kategorije,id'],
            'sku' => ['required', 'string', 'max:100', Rule::unique('proizvodi', 'sku')->ignore($ignoreId)],
            'kataloski_broj' => ['nullable', 'string', 'max:50'],
            'name' => ['required', 'string', 'max:255'],
            'kratak_naziv' => ['nullable', 'string', 'max:40'],
            'proizvodjac_id' => ['nullable', 'integer', 'exists:proizvodjac,id'],
            'dobavljac_id' => ['nullable', 'integer', 'exists:dobavljac,id'],
            'brand' => ['nullable', 'string', 'max:100'],
            'material' => ['nullable', 'string', 'max:100'],
            'dimensions' => ['nullable', 'string', 'max:100'],
            'description' => ['nullable', 'string'],
            'jm_id' => ['required', 'integer', 'exists:jedinica_mere,id'],
            'poreska_stopa_id' => ['required', 'integer', 'exists:poreska_stopa,id'],
            'nabavna_cena' => ['nullable', 'numeric', 'min:0'],
            'vpc' => ['nullable', 'numeric', 'min:0'],
            'price' => ['required', 'numeric', 'min:0'],
            'stock_quantity' => ['required', 'numeric', 'min:0'],
            'min_zaliha' => ['nullable', 'numeric', 'min:0'],
            'lokacija' => ['nullable', 'string', 'max:50'],
            'warranty_months' => ['nullable', 'integer', 'min:0'],
            'is_set' => ['boolean'],
            'na_vagu' => ['boolean'],
            'usluga' => ['boolean'],
            'is_active' => ['boolean'],
            'barkod' => ['nullable', 'string', 'max:20', Rule::unique('artikal_barkod', 'barkod')->ignore($ignoreId, 'artikal_id')],
        ]);
    }
}
