<?php

namespace App\Http\Controllers;

use App\Models\Adrese;
use App\Models\PodaciOFirmi;
use App\Models\PodesavanjaObavestenja;
use App\Models\Porudzbine;
use App\Models\StavkePorudzbine;
use App\Models\Proizvod;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Password;
use App\Models\Korisnici;
use App\Models\Zaliha;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;

class SettingsController extends Controller
{
    // render podesavanja stranice
    public function Podesavanja(Request $request)
    {
        $user = $request->user();

        $firma = $user->user_type === 'pravno_lice'
            ? PodaciOFirmi::where('user_id', $user->id)->first()
            : null;

        $porudzbine = Porudzbine::with([
            'adresa',
            'stavke.proizvod.jedinicaMere',
            'faktura',
        ])
            ->where('user_id', $user->id)
            ->orderByDesc('created_at')
            ->orderByDesc('id')
            ->get();

        $obavestenja = PodesavanjaObavestenja::firstOrCreate(
            ['user_id' => $user->id],
            [
                'order_updates' => true,
                'promotions' => true,
                'newsletter' => false,
                'b2b_invoices' => true,
                'wishlist_alerts' => true,
            ]
        );

        return Inertia::render('Account/Settings', [
            'firma' => $firma,
            'porudzbine' => $porudzbine,
            'obavestenja' => $obavestenja,
        ]);
    }
    // podesavanje osnovnih inofrmacija
    public function UpdateDefaultData(Request $request)
    {
        $user = $request->user();

        $validated = $request->validate([
            'first_name' => ['required', 'string', 'max:100'],
            'last_name' => ['required', 'string', 'max:100'],
            'email' => [
                'required',
                'email',
                'max:255',
                Rule::unique('korisnici', 'email')->ignore($user->id),
            ],
            'phone' => ['nullable', 'string', 'max:30'],
        ]);

        $noviEmail = strtolower(trim($validated['email']));
        $stariEmail = strtolower(trim($user->email));
        $emailPromenjen = $noviEmail !== $stariEmail;

        $validated['email'] = $noviEmail;

        if ($emailPromenjen) {
            $validated['email_verified_at'] = null;
        }

        $user->update($validated);

        if ($emailPromenjen) {
            $user->sendEmailVerificationNotification();
            return redirect()->route('verification.notice');
        }

        return redirect()->route('settings');
    }

    public function MakeAdress(Request $request)
    {
        $userId = auth()->id();

        $validated = $request->validate([
            'address_type' => ['required', 'in:dostava,gradiliste'],
            'recipient_name' => ['nullable', 'string', 'max:255'],
            'street' => ['required', 'string', 'max:255'],
            'number' => ['required', 'integer'],
            'city' => ['required', 'string', 'max:100'],
            'postal_code' => ['required', 'string', 'max:20'],
            'country' => ['nullable', 'string', 'max:100'],
            'is_default' => ['required', 'boolean'],
        ]);

        $isDefault = (int) $validated['is_default'];

        if ($isDefault === 1) {
            Adrese::where('user_id', $userId)->update(['is_default' => 0]);
        }

        Adrese::create([
            'user_id' => $userId,
            'address_type' => $validated['address_type'],
            'recipient_name' => $validated['recipient_name'],
            'street' => $validated['street'],
            'number' => $validated['number'],
            'city' => $validated['city'],
            'postal_code' => $validated['postal_code'],
            'country' => $validated['country'] ?: 'Srbija',
            'is_default' => $isDefault,
        ]);

        return redirect()->route('settings');
    }

    public function UpdateAdress(Request $request)
    {
        $userId = auth()->id();

        $validated = $request->validate([
            'id' => ['required', 'integer'],
            'address_type' => ['required', 'in:dostava,gradiliste'],
            'recipient_name' => ['nullable', 'string', 'max:255'],
            'street' => ['required', 'string', 'max:255'],
            'number' => ['required', 'integer'],
            'city' => ['required', 'string', 'max:100'],
            'postal_code' => ['required', 'string', 'max:20'],
            'country' => ['nullable', 'string', 'max:100'],
            'is_default' => ['required', 'boolean'],
        ]);

        $isDefault = (int) $validated['is_default'];

        if ($isDefault === 1) {
            Adrese::where('user_id', $userId)->update(['is_default' => 0]);
        }

        Adrese::where('id', $validated['id'])
            ->where('user_id', $userId)
            ->update([
                'address_type' => $validated['address_type'],
                'recipient_name' => $validated['recipient_name'],
                'street' => $validated['street'],
                'number' => $validated['number'],
                'city' => $validated['city'],
                'postal_code' => $validated['postal_code'],
                'country' => $validated['country'] ?: 'Srbija',
                'is_default' => $isDefault,
            ]);

        return redirect()->route('settings');
    }
    public function DeleteAdress($id)
    {
        $userId = auth()->id();

        Adrese::where('id', $id)
            ->where('user_id', $userId)
            ->delete();

        Adrese::where('user_id', $userId)
            ->orderBy('created_at', 'desc')
            ->orderBy('id', 'desc')
            ->limit(1)
            ->update(['is_default' => 1]);

        return redirect()->route('settings');
    }

    public function UpdateFirmaData(Request $request)
    {
        $user = $request->user();

        abort_unless($user->user_type === 'pravno_lice', 403);

        $validated = $request->validate([
            'company_name' => [
                'required',
                'string',
                'max:255',
                Rule::unique('podaci_o_firmi', 'company_name')->ignore($user->id, 'user_id'),
            ],
            'pib' => [
                'required',
                'digits:9',
                Rule::unique('podaci_o_firmi', 'pib')->ignore($user->id, 'user_id'),
            ],
            'mb' => [
                'required',
                'digits:8',
                Rule::unique('podaci_o_firmi', 'mb')->ignore($user->id, 'user_id'),
            ],
            'legal_address' => ['required', 'string', 'max:255'],
            'city' => ['required', 'string', 'max:100'],
            'postal_code' => ['required', 'string', 'max:20'],
        ], [
            'company_name.unique' => 'Firma sa ovim nazivom je već registrovana.',
            'pib.digits' => 'PIB mora imati tačno 9 cifara.',
            'pib.unique' => 'Firma sa ovim PIB-om već postoji.',
            'mb.digits' => 'Matični broj mora imati tačno 8 cifara.',
            'mb.unique' => 'Firma sa ovim matičnim brojem već postoji.',
        ]);

        PodaciOFirmi::updateOrCreate(
            ['user_id' => $user->id],
            $validated
        );

        return redirect()->route('settings', ['tab' => 'firma']);
    }

    public function CancelOrder(Request $request, int $id)
    {
        $porudzbina = Porudzbine::where('id', $id)
            ->where('user_id', $request->user()->id)
            ->firstOrFail();

        if ($porudzbina->status !== 'na_cekanju') {
            return back()->withErrors([
                'order' => 'Moguće je otkazati samo porudžbine koje su na čekanju.',
            ]);
        }

        $porudzbina->update(['status' => 'otkazano']);

        DB::transaction(function () use ($porudzbina) {
            $stavkeP = StavkePorudzbine::where('order_id', $porudzbina->id)->get();

            foreach ($stavkeP as $stavka) {
                $proizvod = Proizvod::where('id', $stavka->product_id)
                    ->lockForUpdate()
                    ->firstOrFail();

                if (!$proizvod->usluga) {
                    $kolicina = (float) $stavka->quantity;

                    // Vrati u prvi magacin gde postoji red za taj artikal (ili preračunaj po tvojoj logici)
                    $zaliha = Zaliha::where('artikal_id', $proizvod->id)
                        ->lockForUpdate()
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

        return redirect()->route('settings', ['tab' => 'porudzbine']);
    }

    public function UpdatePassword(Request $request)
    {
        $user = $request->user();

        $validated = $request->validate([
            'current_password' => ['required', 'current_password'],
            'password' => ['required', Password::defaults(), 'confirmed'],
        ], [
            'current_password.current_password' => 'Trenutna lozinka nije ispravna.',
            'password.confirmed' => 'Potvrda nove lozinke se ne poklapa.',
        ]);

        if (Hash::check($validated['password'], $user->password_hash)) {
            return back()->withErrors([
                'password' => 'Nova lozinka ne sme biti ista kao trenutna.',
            ]);
        }

        $stareLozinke = $user->istorijaLozinki()
            ->latest('id')
            ->take(5)
            ->get();

        foreach ($stareLozinke as $stara) {
            if (Hash::check($validated['password'], $stara->lozinka)) {
                return back()->withErrors([
                    'password' => 'Ovu lozinku ste već koristili ranije.',
                ]);
            }
        }

        $user->update([
            'password_hash' => Hash::make($validated['password']),
        ]);

        return redirect()->route('settings', ['tab' => 'lozinka']);
    }

    public function UpdateNotifications(Request $request)
    {
        $validated = $request->validate([
            'order_updates' => ['required', 'boolean'],
            'promotions' => ['required', 'boolean'],
            'newsletter' => ['required', 'boolean'],
            'b2b_invoices' => ['required', 'boolean'],
            'wishlist_alerts' => ['required', 'boolean'],
        ]);

        PodesavanjaObavestenja::updateOrCreate(
            ['user_id' => $request->user()->id],
            $validated
        );

        return redirect()->route('settings', ['tab' => 'obavestenja']);
    }

    public function DeleteAcc(Request $request)
    {
        $request->validate([
            'password' => ['required', 'current_password'],
        ]);

        $user = $request->user();

        Auth::logout();
        $user->delete();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect('/');
    }
}
