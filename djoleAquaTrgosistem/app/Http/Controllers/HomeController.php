<?php

namespace App\Http\Controllers;

use App\Models\Adrese;
use App\Models\Kategorija;
use App\Models\Korpa;
use App\Models\ListaZelja;
use App\Models\Porudzbine;
use App\Models\Proizvod;
use App\Models\StavkePorudzbine;
use App\Models\Zaliha;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    private function ownerColumn(Request $request): array
    {
        if (Auth::check()) {
            return ['user_id' => Auth::id(), 'gost_id' => null];
        }

        $gostId = $request->attributes->get('current_gost')?->id;
        abort_unless($gostId, 403);

        return ['user_id' => null, 'gost_id' => $gostId];
    }

    private function kreirajStavkeISkiniZalihe(Porudzbine $porudzbina, iterable $stavkeKorpe): void
    {
        foreach ($stavkeKorpe as $x) {
            $kolicina = (float) $x->quantity;

            $proizvod = Proizvod::where('id', $x->product_id)
                ->lockForUpdate()
                ->first();

            if (!$proizvod || !$proizvod->is_active) {
                throw ValidationException::withMessages([
                    'cart' => 'Jedan od proizvoda iz korpe više nije dostupan.',
                ]);
            }

            if (!$proizvod->usluga) {
                $zalihe = $proizvod->zalihe()
                    ->lockForUpdate()
                    ->orderBy('magacin_id')
                    ->get();

                $dostupnaZaliha = $zalihe->isNotEmpty()
                    ? (float) $zalihe->sum(fn($z) => max(0, (float) $z->kolicina - (float) $z->rezervisano))
                    : (float) $proizvod->stock_quantity;

                if ($dostupnaZaliha < $kolicina) {
                    throw ValidationException::withMessages([
                        'cart' => "Nema dovoljno artikla \"{$proizvod->name}\" na stanju (dostupno: {$dostupnaZaliha}).",
                    ]);
                }

                if ($zalihe->isNotEmpty()) {
                    $preostalo = $kolicina;

                    foreach ($zalihe as $zaliha) {
                        if ($preostalo <= 0) {
                            break;
                        }

                        $slobodno = max(0, (float) $zaliha->kolicina - (float) $zaliha->rezervisano);
                        if ($slobodno <= 0) {
                            continue;
                        }

                        $zaOduzimanje = min($slobodno, $preostalo);
                        $novaKolicina = max(0, round((float) $zaliha->kolicina - $zaOduzimanje, 3));

                        Zaliha::where('artikal_id', $zaliha->artikal_id)
                            ->where('magacin_id', $zaliha->magacin_id)
                            ->update(['kolicina' => $novaKolicina]);

                        $preostalo = round($preostalo - $zaOduzimanje, 3);
                    }
                }

                $novoStanje = max(0, round((float) $proizvod->stock_quantity - $kolicina, 3));
                Proizvod::where('id', $proizvod->id)->update([
                    'stock_quantity' => floor($novoStanje) == $novoStanje ? (int) $novoStanje : $novoStanje,
                ]);
            }

            StavkePorudzbine::create([
                'order_id' => $porudzbina->id,
                'product_id' => $proizvod->id,
                'quantity' => $kolicina,
                'unit_price' => $proizvod->price,
                'discount_applied' => 0,
                'total_price' => round((float) $proizvod->price * $kolicina, 2),
            ]);
        }
    }

    public function index(?string $slug = null)
    {
        $selectedCategory = $slug
            ? Kategorija::where('slug', $slug)->first()
            : null;

        return Inertia::render('Shop/Welcome', [
            'initialCategory' => $selectedCategory,
        ]);
    }

    public function Products(Request $request, string $slug): Response
    {
        $subcategory = Kategorija::query()
            ->where('slug', $slug)
            ->firstOrFail();

        $baseQuery = Proizvod::query()
            ->where('category_id', $subcategory->id)
            ->where('is_active', true);

        $dostupniProizvodjaci = (clone $baseQuery)
            ->whereNotNull('proizvodjac_id')
            ->with('proizvodjac')
            ->get()
            ->pluck('proizvodjac')
            ->filter()
            ->unique('id')
            ->sortBy('naziv')
            ->values();

        $opsegCena = (clone $baseQuery)
            ->selectRaw('MIN(price) as min, MAX(price) as max')
            ->first();

        $query = (clone $baseQuery)
            ->with(['jedinicaMere', 'poreskaStopa', 'proizvodjac', 'glavniBarkod']);

        if ($request->filled('proizvodjac')) {
            $query->whereIn('proizvodjac_id', (array) $request->input('proizvodjac'));
        }

        if ($request->filled('cena_od')) {
            $query->where('price', '>=', (float) $request->input('cena_od'));
        }

        if ($request->filled('cena_do')) {
            $query->where('price', '<=', (float) $request->input('cena_do'));
        }

        if ($request->boolean('na_stanju')) {
            $query->where('stock_quantity', '>', 0);
        }

        match ($request->input('sort')) {
            'price_asc' => $query->orderBy('price', 'asc'),
            'price_desc' => $query->orderBy('price', 'desc'),
            'newest' => $query->orderBy('id', 'desc'),
            default => $query->orderBy('name', 'asc'),
        };

        $proizvodi = $query->get();

        return Inertia::render('Shop/Products', [
            'subcategory' => $subcategory,
            'products' => $proizvodi,
            'filterOptions' => [
                'proizvodjaci' => $dostupniProizvodjaci,
                'minCena' => (float) ($opsegCena->min ?? 0),
                'maxCena' => (float) ($opsegCena->max ?? 0),
            ],
            'activeFilters' => $request->only(['q', 'proizvodjac', 'cena_od', 'cena_do', 'na_stanju', 'sort']),
        ]);
    }

    public function Cart(Request $request)
    {
        $validated = $request->validate([
            'product' => 'required|integer|exists:proizvodi,id',
            'quantity' => 'required|numeric|gt:0',
        ]);

        $proizvod = Proizvod::with(['jedinicaMere', 'zalihe'])
            ->where('is_active', true)
            ->findOrFail($validated['product']);

        $dozvoljenaDecimala = (bool) ($proizvod->na_vagu || $proizvod->jedinicaMere?->decimalna);
        $trazenaKolicina = (float) $validated['quantity'];

        if (!$dozvoljenaDecimala && floor($trazenaKolicina) != $trazenaKolicina) {
            return back()->withErrors([
                'quantity' => 'Količina za ovaj artikal mora biti ceo broj.',
            ]);
        }

        $owner = $this->ownerColumn($request);

        $stavka = Korpa::where($owner)
            ->where('product_id', $proizvod->id)
            ->first();

        $novaKolicina = $dozvoljenaDecimala
            ? round((float) ($stavka?->quantity ?? 0) + $trazenaKolicina, 3)
            : (int) (($stavka?->quantity ?? 0) + $trazenaKolicina);

        $dostupnaZaliha = $proizvod->zalihe->isNotEmpty()
            ? (float) $proizvod->zalihe->sum(fn($z) => max(0, (float) $z->kolicina - (float) $z->rezervisano))
            : (float) $proizvod->stock_quantity;

        if (!$proizvod->usluga && $dostupnaZaliha < $novaKolicina) {
            return back()->withErrors([
                'quantity' => 'Ukupna količina u korpi premašuje dostupne zalihe.',
            ]);
        }

        if ($stavka) {
            $stavka->update(['quantity' => $novaKolicina]);
        } else {
            Korpa::create([
                ...$owner,
                'product_id' => $proizvod->id,
                'quantity' => $novaKolicina,
            ]);
        }

        return back();
    }

    public function updateCart(Request $request)
    {
        $validated = $request->validate([
            'product' => 'required|integer|exists:proizvodi,id',
            'quantity' => 'required|numeric|gt:0',
        ]);

        $proizvod = Proizvod::with(['jedinicaMere', 'zalihe'])
            ->where('is_active', true)
            ->findOrFail($validated['product']);

        $dozvoljenaDecimala = (bool) ($proizvod->na_vagu || $proizvod->jedinicaMere?->decimalna);
        $novaKolicina = (float) $validated['quantity'];

        if (!$dozvoljenaDecimala && floor($novaKolicina) != $novaKolicina) {
            return back()->withErrors([
                'quantity' => 'Količina za ovaj artikal mora biti ceo broj.',
            ]);
        }

        $dostupnaZaliha = $proizvod->zalihe->isNotEmpty()
            ? (float) $proizvod->zalihe->sum(fn($z) => max(0, (float) $z->kolicina - (float) $z->rezervisano))
            : (float) $proizvod->stock_quantity;

        if (!$proizvod->usluga && $dostupnaZaliha < $novaKolicina) {
            return back()->withErrors([
                'quantity' => 'Nema dovoljno artikala na stanju.',
            ]);
        }

        $snimljenaKolicina = $dozvoljenaDecimala ? round($novaKolicina, 3) : (int) $novaKolicina;

        Korpa::where($this->ownerColumn($request))
            ->where('product_id', $proizvod->id)
            ->update(['quantity' => $snimljenaKolicina]);

        return back();
    }

    public function deleteCartItem(Request $request)
    {
        $validated = $request->validate([
            'product' => 'required|integer|exists:proizvodi,id',
        ]);

        Korpa::where($this->ownerColumn($request))
            ->where('product_id', $validated['product'])
            ->delete();

        return back();
    }

    public function listaZelja(Request $request)
    {
        $validated = $request->validate([
            'product' => 'required|integer|exists:proizvodi,id',
        ]);

        $proizvod = Proizvod::where('is_active', true)
            ->findOrFail($validated['product']);

        ListaZelja::firstOrCreate([
            ...$this->ownerColumn($request),
            'product_id' => $proizvod->id,
        ]);

        return back();
    }

    public function deleteWishItem(Request $request)
    {
        $validated = $request->validate([
            'product' => 'required|integer|exists:proizvodi,id',
        ]);

        ListaZelja::where($this->ownerColumn($request))
            ->where('product_id', $validated['product'])
            ->delete();

        return back();
    }

    public function Korpa()
    {
        $previous = url()->previous();

        if (!str_contains($previous, '/korpa')) {
            session(['url_pre_korpe' => $previous]);
        }

        return Inertia::render('Shop/Korpa');
    }

    public function Order(Request $request)
    {
        $user = $request->user();
        $isGuest = !Auth::check();

        $validated = $request->validate([
            'first_name' => $isGuest ? ['required', 'string', 'max:100'] : ['nullable'],
            'last_name' => $isGuest ? ['required', 'string', 'max:100'] : ['nullable'],
            'email' => $isGuest
                ? ['required', 'email', 'max:255', Rule::unique('korisnici', 'email')]
                : ['nullable'],
            'phone' => $isGuest ? ['required', 'string', 'max:13'] : ['nullable'],
            'recipient_name' => ['nullable', 'string', 'max:100'],
            'address_type' => ['required', Rule::in(['dostava', 'gradiliste'])],
            'street' => ['required', 'string', 'max:255'],
            'number' => ['required', 'integer', 'min:1'],
            'city' => ['required', 'string', 'max:100'],
            'postal_code' => ['required', 'string', 'max:5'],
            'country' => ['nullable', 'string', 'max:100'],
            'note' => ['nullable', 'string'],
            'payment_method' => ['required', Rule::in(['pouzece', 'kartica', 'virman'])],
        ]);

        $owner = $this->ownerColumn($request);
        $stavkeKorpe = Korpa::with('product')->where($owner)->get();

        if ($stavkeKorpe->isEmpty()) {
            return back()->withErrors(['cart' => 'Korpa je prazna.']);
        }

        DB::transaction(function () use ($request, $user, $isGuest, $owner, $stavkeKorpe, $validated) {
            if (!$isGuest) {
                $adresa = Adrese::firstOrCreate(
                    [
                        'user_id' => $user->id,
                        'street' => $validated['street'],
                        'number' => $validated['number'],
                        'city' => $validated['city'],
                        'postal_code' => $validated['postal_code'],
                    ],
                    [
                        'gost_id' => null,
                        'address_type' => $validated['address_type'],
                        'recipient_name' => $validated['recipient_name'] ?? trim($user->first_name . ' ' . $user->last_name),
                        'country' => $validated['country'] ?? 'Srbija',
                        'is_default' => Adrese::where('user_id', $user->id)->doesntExist() ? 1 : 0,
                    ]
                );

                $totalAmount = $stavkeKorpe->sum(
                    fn($stavka) => (float) $stavka->product->price * (float) $stavka->quantity
                );

                $porudzbina = Porudzbine::create([
                    'user_id' => $user->id,
                    'gost_id' => null,
                    'shipping_address_id' => $adresa->id,
                    'payment_method' => $validated['payment_method'],
                    'total_amount' => $totalAmount,
                    'notes' => $validated['note'] ?? null,
                ]);
            } else {
                $gost = $request->attributes->get('current_gost');
                abort_unless($gost, 403);

                $gost->update([
                    'first_name' => $validated['first_name'],
                    'last_name' => $validated['last_name'],
                    'email' => $validated['email'],
                    'phone' => $validated['phone'],
                ]);

                $adresa = Adrese::firstOrCreate(
                    [
                        'gost_id' => $gost->id,
                        'street' => $validated['street'],
                        'number' => $validated['number'],
                        'city' => $validated['city'],
                        'postal_code' => $validated['postal_code'],
                    ],
                    [
                        'user_id' => null,
                        'address_type' => $validated['address_type'],
                        'recipient_name' => $validated['recipient_name'] ?? trim($validated['first_name'] . ' ' . $validated['last_name']),
                        'country' => $validated['country'] ?? 'Srbija',
                        'is_default' => 0,
                    ]
                );

                $totalAmount = $stavkeKorpe->sum(
                    fn($stavka) => (float) $stavka->product->price * (float) $stavka->quantity
                );

                $porudzbina = Porudzbine::create([
                    'user_id' => null,
                    'gost_id' => $gost->id,
                    'shipping_address_id' => $adresa->id,
                    'payment_method' => $validated['payment_method'],
                    'total_amount' => $totalAmount,
                    'notes' => $validated['note'] ?? null,
                ]);
            }

            $this->kreirajStavkeISkiniZalihe($porudzbina, $stavkeKorpe);
            Korpa::where($owner)->delete();
        });

        $redirectUrl = session()->pull('url_pre_korpe', route('home'));
        return redirect()->to($redirectUrl);
    }

    public function showProduct(int $id): Response
    {
        $proizvod = Proizvod::query()
            ->with(['jedinicaMere', 'poreskaStopa', 'proizvodjac', 'glavniBarkod', 'zalihe'])
            ->where('is_active', true)
            ->findOrFail($id);

        $povezaniProizvodi = Proizvod::query()
            ->with(['jedinicaMere', 'proizvodjac'])
            ->where('category_id', $proizvod->category_id)
            ->where('id', '!=', $proizvod->id)
            ->where('is_active', true)
            ->limit(4)
            ->get();

        return Inertia::render('Shop/Proizvod', [
            'product' => $proizvod,
            'relatedProducts' => $povezaniProizvodi,
        ]);
    }
}