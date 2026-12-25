<?php

namespace App\Http\Controllers;

use App\Models\PodaciOFirmi;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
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
}