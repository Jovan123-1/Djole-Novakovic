<?php

namespace App\Http\Controllers;

use App\Models\Kategorija;
use App\Models\Korpa;
use App\Models\ListaZelja;
use App\Models\Porudzbine;
use App\Models\Proizvod;
use App\Models\StavkePorudzbine;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Validation\Rule;
use Ramsey\Uuid\Type\Integer;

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

    public function index(?string $slug = null)
    {
        $selectedCategory = $slug
            ? Kategorija::where('slug', $slug)->first()
            : null;

        return Inertia::render('Shop/Welcome', [
            'initialCategory' => $selectedCategory,
        ]);
    }

    public function Products(string $slug): Response
    {
        $subcategory = Kategorija::query()
            ->where('slug', $slug)
            ->firstOrFail();

        $proizvodi = Proizvod::query()
            ->with(['jedinicaMere', 'poreskaStopa', 'proizvodjac', 'glavniBarkod'])
            ->where('category_id', $subcategory->id)
            ->where('is_active', true)
            ->get();

        return Inertia::render('Shop/Products', [
            'subcategory' => $subcategory,
            'products' => $proizvodi,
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
            'address_id' => ['nullable', 'integer'],
            'address_type' => ['nullable', 'required_without:address_id', Rule::in(['dostava', 'gradiliste'])],
            'street' => ['nullable', 'required_without:address_id', 'string', 'max:255'],
            'number' => ['nullable', 'required_without:address_id', 'integer', 'min:1'],
            'city' => ['nullable', 'required_without:address_id', 'string', 'max:100'],
            'postal_code' => ['nullable', 'required_without:address_id', 'string', 'max:5'],
            'country' => ['nullable', 'required_without:address_id', 'string', 'max:100'],
            'note' => ['nullable', 'string'],
            'payment_method' => ['required', Rule::in(['pouzece', 'kartica', 'virman'])],
        ]);

        if (Auth::check()) {
            $validated['first_name'] = $user->first_name;
            $validated['last_name'] = $user->last_name;
            $validated['email'] = $user->email;
            $validated['phone'] = $user->phone;

            $owner = $this->ownerColumn($request);

            $stavkeKorpe = Korpa::with('product')->where($owner)->get();

            if ($stavkeKorpe->isEmpty())
                return back()->withErrors(['cart' => 'Korpa je prazna.']);

            $totalAmount = $stavkeKorpe->sum(
                fn($stavka) => (float) $stavka->price * (float) $stavka->quantity
            );

            $porudzbina = Porudzbine::create([
                'user_id' => $user->id,
                'gost_id' => null,
                'shipping_address_id' => $validated['address_id'],
                'payment_method' => $validated['payment_method'],
                'total_amount' => $totalAmount,
                'notes' => $validated['note'],
            ]);

            $orderId = $porudzbina->id;

            foreach ($stavkeKorpe as $x) {
                StavkePorudzbine::create([
                    'order_id' => $orderId,
                    'product_id' => $x->product_id,
                    'quantity' => $x->quantity,
                    'unit_price' => $x->product->price,
                    'discount_applied' => 0,
                    'total_price' => (float) $x->product->price * (float) $x->quantity,
                ]);
            }

            Korpa::where($owner)->delete();
        } else {

        }

        $redirectUrl = session()->pull('url_pre_korpe', route('home')); // ili '/'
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