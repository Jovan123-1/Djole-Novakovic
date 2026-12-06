<?php

namespace App\Http\Controllers;

use App\Models\Kategorija;
use App\Models\Korpa;
use App\Models\ListaZelja;
use App\Models\Proizvod;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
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

    public function index(?string $slug = null)
    {
        $categories = Kategorija::whereNull('parent_id')->get();
        $subcategories = Kategorija::whereNotNull('parent_id')->get();
        $selectedCategory = $slug
            ? Kategorija::where('slug', $slug)->first()
            : null;

        return Inertia::render('Welcome', [
            'categories' => $categories,
            'subcategories' => $subcategories,
            'initialCategory' => $selectedCategory,
        ]);
    }

    public function Products(string $slug): Response
    {
        $subcategory = Kategorija::query()
            ->where('slug', $slug)
            ->firstOrFail();

        $proizvodi = Proizvod::query()
            ->where('category_id', $subcategory->id)
            ->where('is_active', true)
            ->get();

        return Inertia::render('Products', [
            'subcategory' => $subcategory,
            'products' => $proizvodi,
        ]);
    }

    public function Cart(Request $request)
    {
        $validated = $request->validate([
            'product' => 'required|integer|exists:proizvodi,id',
            'quantity' => 'required|integer|min:1',
        ]);

        $proizvod = Proizvod::where('is_active', true)
            ->findOrFail($validated['product']);

        $owner = $this->ownerColumn($request);

        $stavka = Korpa::where($owner)
            ->where('product_id', $proizvod->id)
            ->first();

        $novaKolicina = ($stavka?->quantity ?? 0) + $validated['quantity'];

        if ($proizvod->stock_quantity < $novaKolicina) {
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
            'quantity' => 'required|integer|min:1',
        ]);

        $proizvod = Proizvod::where('is_active', true)
            ->findOrFail($validated['product']);

        if ($proizvod->stock_quantity < $validated['quantity']) {
            return back()->withErrors([
                'quantity' => 'Nema dovoljno artikala na stanju.',
            ]);
        }

        Korpa::where($this->ownerColumn($request))
            ->where('product_id', $proizvod->id)
            ->update(['quantity' => $validated['quantity']]);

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
}