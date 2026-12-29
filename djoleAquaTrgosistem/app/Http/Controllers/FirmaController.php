<?php

namespace App\Http\Controllers;

use App\Models\PodaciOFirmi;
use App\Models\Kategorija;
use App\Models\Proizvod;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Response;
use Inertia\Inertia;

class FirmaController extends Controller
{
    public function create()
    {
        $user = Auth::user();

        if ($user->user_type !== 'pravno_lice' || $user->podaciOFirmi()->exists()) {
            return redirect()->route('home');
        }

        return Inertia::render('Account/PodaciOFirmi');
    }

    public function store(Request $request)
    {
        $user = Auth::user();

        if ($user->user_type !== 'pravno_lice') {
            return redirect()->route('home');
        }

        $validated = $request->validate([
            'company_name' => 'required|string|max:255|unique:podaci_o_firmi,company_name',
            'pib' => 'required|digits:9|unique:podaci_o_firmi,pib',
            'mb' => 'required|digits:8|unique:podaci_o_firmi,mb',
            'legal_address' => 'required|string|max:255',
            'city' => 'required|string|max:100',
            'postal_code' => 'required|string|max:20',
            'country' => 'required|string|max:100',
        ], [
            'company_name.unique' => 'Firma sa ovim nazivom je već registrovana.',
            'pib.unique' => 'Firma sa ovim PIB-om već postoji.',
            'pib.digits' => 'PIB mora imati tačno 9 cifara.',
            'mb.unique' => 'Firma sa ovim matičnim brojem već postoji.',
            'mb.digits' => 'Matični broj mora imati tačno 8 cifara.',
        ]);

        PodaciOFirmi::updateOrCreate(
            ['user_id' => $user->id],
            $validated
        );

        return redirect()->route('home');
    }
    public function waiting(Request $request): Response
    {
        $firma = $request->user()->podaciOFirmi;

        return Inertia::render('Account/FirmaVerificated', [
            'company_name' => $firma?->company_name,
            'pib' => $firma?->pib,
        ]);
    }
    public function B2BMain(Request $request): Response
    {
        $firma = $request->user()->podaciOFirmi;

        return Inertia::render('Shop/B2B/Main');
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

        return Inertia::render('Shop/B2B/Products', [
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
}