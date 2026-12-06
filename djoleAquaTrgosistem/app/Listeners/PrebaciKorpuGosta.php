<?php

namespace App\Listeners;

use App\Models\Gosti;
use App\Models\Korpa;
use App\Models\ListaZelja;
use Illuminate\Auth\Events\Registered;
use Illuminate\Support\Facades\DB;

class PrebaciKorpuGosta
{
    public function handle(Registered $event): void
    {
        $token = request()->cookie('guest_token');
        $gost = $token ? Gosti::where('guest_token', $token)->first() : null;

        if (!$gost) {
            return;
        }

        $userId = $event->user->getAuthIdentifier();

        // Novi korisnik nema svoju korpu, pa samo menjamo vlasnika
        DB::transaction(function () use ($gost, $userId) {
            Korpa::where('gost_id', $gost->id)
                ->update(['user_id' => $userId, 'gost_id' => null]);

            ListaZelja::where('gost_id', $gost->id)
                ->update(['user_id' => $userId, 'gost_id' => null]);
        });
    }
}