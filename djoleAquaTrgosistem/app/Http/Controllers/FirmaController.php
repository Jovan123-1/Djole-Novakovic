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

        return Inertia::render('PodaciOFirmi');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'company_name' => 'required|string|max:255',
            'pib' => 'required|string|max:20',
            'mb' => 'required|string|max:20',
            'legal_address' => 'required|string|max:255',
            'city' => 'required|string|max:100',
            'postal_code' => 'required|string|max:20',
            'country' => 'required|string|max:100',
        ]);

        PodaciOFirmi::updateOrCreate(
            ['user_id' => Auth::id()],
            $validated
        );

        return redirect()->route('home');
    }
}