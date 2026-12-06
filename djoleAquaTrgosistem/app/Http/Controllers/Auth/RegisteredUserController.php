<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\Korisnici;
use Illuminate\Auth\Events\Registered;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class RegisteredUserController extends Controller
{
    /**
     * Display the registration view.
     */
    public function create(): Response
    {
        return Inertia::render('RegisterPage');
    }

    /**
     * Handle an incoming registration request.
     *
     * @throws ValidationException
     */
    public function store(Request $request): RedirectResponse
    {
        $request->validate([
            'first_name' => ['required', 'string', 'max:255'],
            'last_name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'lowercase', 'email', 'max:255', 'unique:korisnici,email'],
            'phone' => ['nullable', 'string', 'max:50'],
            'user_type' => ['required', 'in:fizicko_lice,pravno_lice'],
            'password' => ['required', 'confirmed', Rules\Password::defaults()],
        ]);

        $korisnik = Korisnici::create([
            'first_name' => $request->first_name,
            'last_name' => $request->last_name,
            'email' => $request->email,
            'phone' => $request->phone,
            'user_type' => $request->user_type,
            'role' => 'kupac',
            'password_hash' => Hash::make($request->password),
            'is_active' => 1,
        ]);

        Auth::login($korisnik);

        if ($korisnik->user_type === 'pravno_lice') {
            return redirect()->route('firma.create');
        }

        return redirect(route('home', absolute: false));
    }
}
