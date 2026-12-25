<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class PosSyncSeeder extends Seeder
{
    private function ean13CheckDigit(string $digits12): int
    {
        $sum = 0;
        for ($i = 0; $i < 12; $i++) {
            $digit = (int) $digits12[$i];
            $sum += ($i % 2 === 0) ? $digit : ($digit * 3);
        }

        return (10 - ($sum % 10)) % 10;
    }

    public function run(): void
    {
        $jmMap = DB::table('jedinica_mere')->get()->keyBy('oznaka');
        $proizvodjacMap = DB::table('proizvodjac')->pluck('id', 'naziv')->toArray();

        $unitToOznaka = [
            'kom' => 'kom',
            'm' => 'm',
            'kg' => 'kg',
            'l' => 'l',
            'pak' => 'pak',
            'pakovanje' => 'pak',
            'set' => 'set',
            'par' => 'par',
            'm2' => 'm2',
            'rol' => 'rol',
            'kut' => 'kut',
        ];

        $products = DB::table('proizvodi')->orderBy('id')->get();
        $now = now();

        foreach ($products as $p) {
            $brandKey = $p->brand ? trim((string) $p->brand) : '';
            if ($brandKey !== '' && !isset($proizvodjacMap[$brandKey])) {
                $proizvodjacMap[$brandKey] = DB::table('proizvodjac')->insertGetId([
                    'naziv' => $brandKey,
                    'zemlja' => null,
                ]);
            }

            $oznaka = $unitToOznaka[strtolower(trim((string) $p->unit))] ?? 'kom';
            $jm = $jmMap[$oznaka] ?? $jmMap['kom'];

            $mpc = (float) $p->price;
            $vpc = (float) $p->vpc > 0 ? (float) $p->vpc : round($mpc / 1.20, 4);
            $marza = $p->marza_procenat ?? 35.00;
            $nabavna = (float) $p->nabavna_cena > 0 ? (float) $p->nabavna_cena : round($vpc / (1 + ((float) $marza / 100)), 4);

            DB::table('proizvodi')->where('id', $p->id)->update([
                'kataloski_broj' => $p->kataloski_broj ?: $p->sku,
                'kratak_naziv' => $p->kratak_naziv ?: mb_substr(trim((string) $p->name), 0, 40),
                'proizvodjac_id' => $p->proizvodjac_id ?: ($brandKey !== '' ? ($proizvodjacMap[$brandKey] ?? null) : null),
                'dobavljac_id' => $p->dobavljac_id ?: 1,
                'jm_id' => $jm->id,
                'na_vagu' => (int) $jm->decimalna,
                'nabavna_cena' => $nabavna,
                'marza_procenat' => $marza,
                'vpc' => $vpc,
            ]);

            if (!DB::table('artikal_barkod')->where('artikal_id', $p->id)->exists()) {
                $base = substr('200' . str_pad((string) $p->id, 9, '0', STR_PAD_LEFT), 0, 12);
                DB::table('artikal_barkod')->insert([
                    'artikal_id' => $p->id,
                    'barkod' => $base . $this->ean13CheckDigit($base),
                    'glavni' => 1,
                    'kolicina' => 1,
                ]);
            }

            if (!DB::table('zaliha')->where('artikal_id', $p->id)->where('magacin_id', 1)->exists()) {
                DB::table('zaliha')->insert([
                    'artikal_id' => $p->id,
                    'magacin_id' => 1,
                    'kolicina' => (float) ($p->stock_quantity ?? 0),
                    'rezervisano' => 0,
                ]);
            }

            if (!DB::table('artikal_cena_istorija')->where('artikal_id', $p->id)->exists()) {
                DB::table('artikal_cena_istorija')->insert([
                    'artikal_id' => $p->id,
                    'nabavna_cena' => $nabavna,
                    'vpc' => $vpc,
                    'mpc' => $mpc,
                    'vazi_od' => $now,
                    'vazi_do' => null,
                ]);
            }
        }
    }
}
