<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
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

    private function makeInternalEan13(int $productId): string
    {
        $base = '200' . str_pad((string) $productId, 9, '0', STR_PAD_LEFT);
        if (strlen($base) > 12) {
            $base = substr($base, 0, 12);
        }

        return $base . $this->ean13CheckDigit($base);
    }

    public function up(): void
    {
        // 1. Šifarnici
        Schema::create('jedinica_mere', function (Blueprint $table) {
            $table->id();
            $table->string('oznaka', 15)->unique();
            $table->string('naziv', 50);
            $table->boolean('decimalna')->default(false);
        });

        Schema::create('poreska_stopa', function (Blueprint $table) {
            $table->id();
            $table->string('oznaka', 5)->unique();
            $table->decimal('stopa', 5, 2);
            $table->string('naziv', 50);
        });

        Schema::create('proizvodjac', function (Blueprint $table) {
            $table->id();
            $table->string('naziv', 100)->unique();
            $table->string('zemlja', 50)->nullable();
        });

        Schema::create('dobavljac', function (Blueprint $table) {
            $table->id();
            $table->string('naziv', 150);
            $table->string('pib', 9)->nullable();
            $table->string('maticni_br', 8)->nullable();
            $table->string('adresa', 200)->nullable();
            $table->string('mesto', 100)->nullable();
            $table->string('telefon', 50)->nullable();
            $table->string('email', 150)->nullable();
            $table->boolean('aktivan')->default(true);
        });

        Schema::create('magacin', function (Blueprint $table) {
            $table->id();
            $table->string('naziv', 100);
            $table->string('tip', 20)->default('maloprodaja');
        });

        // 2. Početni šifarnici iz POS specifikacije
        DB::table('jedinica_mere')->insert([
            ['id' => 1, 'oznaka' => 'kom', 'naziv' => 'Komad', 'decimalna' => 0],
            ['id' => 2, 'oznaka' => 'm', 'naziv' => 'Metar', 'decimalna' => 1],
            ['id' => 3, 'oznaka' => 'kg', 'naziv' => 'Kilogram', 'decimalna' => 1],
            ['id' => 4, 'oznaka' => 'l', 'naziv' => 'Litar', 'decimalna' => 1],
            ['id' => 5, 'oznaka' => 'pak', 'naziv' => 'Pakovanje', 'decimalna' => 0],
            ['id' => 6, 'oznaka' => 'set', 'naziv' => 'Set', 'decimalna' => 0],
            ['id' => 7, 'oznaka' => 'par', 'naziv' => 'Par', 'decimalna' => 0],
            ['id' => 8, 'oznaka' => 'm2', 'naziv' => 'Kvadratni metar', 'decimalna' => 1],
            ['id' => 9, 'oznaka' => 'rol', 'naziv' => 'Rolna', 'decimalna' => 0],
            ['id' => 10, 'oznaka' => 'kut', 'naziv' => 'Kutija', 'decimalna' => 0],
        ]);

        DB::table('poreska_stopa')->insert([
            ['id' => 1, 'oznaka' => 'Ђ', 'stopa' => 20.00, 'naziv' => 'Opšta stopa PDV 20%'],
            ['id' => 2, 'oznaka' => 'Е', 'stopa' => 10.00, 'naziv' => 'Posebna stopa PDV 10%'],
            ['id' => 3, 'oznaka' => 'Г', 'stopa' => 0.00, 'naziv' => 'Oslobođeno PDV 0%'],
        ]);

        DB::table('dobavljac')->insert([
            [
                'id' => 1,
                'naziv' => 'Primer Dobavljač d.o.o.',
                'pib' => '100000000',
                'mesto' => 'Beograd',
                'aktivan' => 1,
            ],
        ]);

        DB::table('magacin')->insert([
            ['id' => 1, 'naziv' => 'Prodavnica', 'tip' => 'maloprodaja'],
            ['id' => 2, 'naziv' => 'Magacin', 'tip' => 'veleprodaja'],
        ]);

        // Seed proizvođača iz POS primera + svi postojeći brendovi iz tabele proizvodi
        $defaultCountries = [
            'Bosch' => 'Nemačka',
            'Makita' => 'Japan',
            'Stanley' => 'SAD',
            'Fischer' => 'Nemačka',
            'Jupol' => 'Srbija',
            'Unior' => 'Slovenija',
            'Knipex' => 'Nemačka',
            'Wera' => 'Nemačka',
            'Gedore' => 'Nemačka',
            'Wurth' => 'Nemačka',
            'DeWalt' => 'SAD',
            'Einhell' => 'Nemačka',
            'Brennenstuhl' => 'Nemačka',
            'Ceresit' => 'Nemačka',
            'Herz' => 'Austrija',
            'Grohe' => 'Nemačka',
            'Grundfos' => 'Danska',
            'Fiskars' => 'Finska',
            'Gardena' => 'Nemačka',
            'Abus' => 'Nemačka',
            'Blum' => 'Austrija',
            'Austrotherm' => 'Austrija',
            'Belinka' => 'Slovenija',
            'Bane Sekulić' => 'Srbija',
            'Beorol' => 'Srbija',
            '3M' => 'SAD',
            'Cerva' => 'Češka',
            'Dupli-Color' => 'Nemačka',
        ];

        $initialManufacturers = [
            ['naziv' => 'Bosch', 'zemlja' => 'Nemačka'],
            ['naziv' => 'Makita', 'zemlja' => 'Japan'],
            ['naziv' => 'Stanley', 'zemlja' => 'SAD'],
            ['naziv' => 'Fischer', 'zemlja' => 'Nemačka'],
            ['naziv' => 'Jupol', 'zemlja' => 'Srbija'],
        ];

        foreach ($initialManufacturers as $m) {
            DB::table('proizvodjac')->insert($m);
        }

        $existingBrands = DB::table('proizvodi')
            ->whereNotNull('brand')
            ->where('brand', '!=', '')
            ->distinct()
            ->orderBy('brand')
            ->pluck('brand');

        foreach ($existingBrands as $brandName) {
            $trimmed = trim((string) $brandName);
            if ($trimmed === '') {
                continue;
            }
            $exists = DB::table('proizvodjac')->where('naziv', $trimmed)->exists();
            if (!$exists) {
                DB::table('proizvodjac')->insert([
                    'naziv' => $trimmed,
                    'zemlja' => $defaultCountries[$trimmed] ?? null,
                ]);
            }
        }

        // 3. Proširenje tabele kategorije (ekvivalent grupa_artikala.redosled)
        if (!Schema::hasColumn('kategorije', 'redosled')) {
            Schema::table('kategorije', function (Blueprint $table) {
                $table->integer('redosled')->default(0)->after('is_active');
            });

            $parents = DB::table('kategorije')->whereNull('parent_id')->orderBy('id')->pluck('id');
            foreach ($parents as $idx => $parentId) {
                DB::table('kategorije')->where('id', $parentId)->update(['redosled' => $idx + 1]);
                $children = DB::table('kategorije')->where('parent_id', $parentId)->orderBy('id')->pluck('id');
                foreach ($children as $cIdx => $childId) {
                    DB::table('kategorije')->where('id', $childId)->update(['redosled' => $cIdx + 1]);
                }
            }
        }

        // 4. Proširenje tabele proizvodi (POS artikal kolone)
        Schema::table('proizvodi', function (Blueprint $table) {
            $table->string('kataloski_broj', 50)->nullable()->index('idx_artikal_katbr')->after('sku');
            $table->string('kratak_naziv', 40)->nullable()->after('name');
            $table->unsignedBigInteger('proizvodjac_id')->nullable()->after('brand');
            $table->unsignedBigInteger('dobavljac_id')->nullable()->after('proizvodjac_id');
            $table->unsignedBigInteger('jm_id')->default(1)->after('unit');
            $table->decimal('pakovanje_kol', 12, 3)->default(1)->after('jm_id');
            $table->unsignedBigInteger('pakovanje_jm_id')->nullable()->after('pakovanje_kol');
            $table->unsignedBigInteger('poreska_stopa_id')->default(1)->after('pakovanje_jm_id');

            $table->decimal('price', 14, 2)->change();
            $table->decimal('nabavna_cena', 14, 4)->default(0)->after('price');
            $table->decimal('marza_procenat', 7, 2)->nullable()->after('nabavna_cena');
            $table->decimal('vpc', 14, 4)->default(0)->after('marza_procenat');
            $table->char('valuta', 3)->default('RSD')->after('vpc');

            $table->decimal('stock_quantity', 14, 3)->nullable()->default(0)->change();
            $table->decimal('min_zaliha', 14, 3)->default(0)->after('stock_quantity');
            $table->decimal('max_zaliha', 14, 3)->nullable()->after('min_zaliha');
            $table->string('lokacija', 50)->nullable()->after('max_zaliha');
            $table->decimal('tezina_kg', 10, 3)->nullable()->after('lokacija');
            $table->boolean('na_vagu')->default(false)->after('tezina_kg');
            $table->boolean('usluga')->default(false)->after('na_vagu');

            $table->timestamp('created_at')->useCurrent()->after('is_active');
            $table->timestamp('updated_at')->nullable()->useCurrentOnUpdate()->after('created_at');

            $table->foreign('proizvodjac_id', 'fk_proizvodi_proizvodjac')
                ->references('id')->on('proizvodjac')->nullOnDelete();
            $table->foreign('dobavljac_id', 'fk_proizvodi_dobavljac')
                ->references('id')->on('dobavljac')->nullOnDelete();
            $table->foreign('jm_id', 'fk_proizvodi_jm')
                ->references('id')->on('jedinica_mere');
            $table->foreign('pakovanje_jm_id', 'fk_proizvodi_pakovanje_jm')
                ->references('id')->on('jedinica_mere')->nullOnDelete();
            $table->foreign('poreska_stopa_id', 'fk_proizvodi_poreska_stopa')
                ->references('id')->on('poreska_stopa');
        });

        DB::statement('ALTER TABLE proizvodi ADD CONSTRAINT chk_proizvodi_nabavna_cena CHECK (nabavna_cena >= 0)');
        DB::statement('ALTER TABLE proizvodi ADD CONSTRAINT chk_proizvodi_price CHECK (price >= 0)');

        // 5. Prilagođavanje količine za decimalne jedinice mere (na_vagu) u korpi i porudžbinama
        Schema::table('stavke_korpe', function (Blueprint $table) {
            $table->decimal('quantity', 12, 3)->default(1)->change();
        });

        Schema::table('stavke_porudzbine', function (Blueprint $table) {
            $table->decimal('quantity', 12, 3)->change();
        });

        // 6. Nove zavisne POS tabele
        Schema::create('artikal_barkod', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('artikal_id');
            $table->string('barkod', 20)->unique();
            $table->boolean('glavni')->default(false);
            $table->decimal('kolicina', 12, 3)->default(1);

            $table->foreign('artikal_id', 'fk_barkod_artikal')
                ->references('id')->on('proizvodi')->onDelete('cascade');
            $table->index('artikal_id', 'idx_barkod_artikal');
        });

        Schema::create('zaliha', function (Blueprint $table) {
            $table->unsignedBigInteger('artikal_id');
            $table->unsignedBigInteger('magacin_id');
            $table->decimal('kolicina', 14, 3)->default(0);
            $table->decimal('rezervisano', 14, 3)->default(0);

            $table->primary(['artikal_id', 'magacin_id']);
            $table->foreign('artikal_id', 'fk_zaliha_artikal')
                ->references('id')->on('proizvodi')->onDelete('cascade');
            $table->foreign('magacin_id', 'fk_zaliha_magacin')
                ->references('id')->on('magacin')->onDelete('cascade');
        });

        Schema::create('artikal_cena_istorija', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('artikal_id');
            $table->decimal('nabavna_cena', 14, 4);
            $table->decimal('vpc', 14, 4);
            $table->decimal('mpc', 14, 2);
            $table->timestamp('vazi_od')->useCurrent();
            $table->timestamp('vazi_do')->nullable();

            $table->foreign('artikal_id', 'fk_cena_ist_artikal')
                ->references('id')->on('proizvodi')->onDelete('cascade');
            $table->index(['artikal_id', 'vazi_od'], 'idx_cena_ist_artikal');
        });

        // 7. Povezivanje i migracija postojećih 794 proizvoda sa POS tabelama
        $proizvodjacMap = DB::table('proizvodjac')->pluck('id', 'naziv')->toArray();
        $jmMap = DB::table('jedinica_mere')->get()->keyBy('oznaka');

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
        $barcodeRows = [];
        $stockRows = [];
        $priceHistoryRows = [];

        foreach ($products as $p) {
            $unitKey = strtolower(trim((string) $p->unit));
            $oznaka = $unitToOznaka[$unitKey] ?? 'kom';
            $jm = $jmMap[$oznaka] ?? $jmMap['kom'];

            $mpc = (float) $p->price;
            $vpc = round($mpc / 1.20, 4);
            $marza = 35.00;
            $nabavna = round($vpc / (1 + ($marza / 100)), 4);

            $shortName = mb_substr(trim((string) $p->name), 0, 40);
            $brandKey = $p->brand ? trim((string) $p->brand) : '';
            $proizvodjacId = $brandKey !== '' ? ($proizvodjacMap[$brandKey] ?? null) : null;
            $stock = (float) ($p->stock_quantity ?? 0);
            $minZaliha = max(1, min(10, (int) floor($stock * 0.2)));

            DB::table('proizvodi')->where('id', $p->id)->update([
                'kataloski_broj' => $p->sku,
                'kratak_naziv' => $shortName,
                'proizvodjac_id' => $proizvodjacId,
                'dobavljac_id' => 1,
                'jm_id' => $jm->id,
                'pakovanje_kol' => 1,
                'poreska_stopa_id' => 1,
                'nabavna_cena' => $nabavna,
                'marza_procenat' => $marza,
                'vpc' => $vpc,
                'valuta' => 'RSD',
                'min_zaliha' => $minZaliha,
                'lokacija' => 'R' . (($p->category_id % 10) + 1) . '-P' . (($p->id % 6) + 1),
                'na_vagu' => (int) $jm->decimalna,
                'usluga' => 0,
            ]);

            $barcodeRows[] = [
                'artikal_id' => $p->id,
                'barkod' => $this->makeInternalEan13((int) $p->id),
                'glavni' => 1,
                'kolicina' => 1,
            ];

            $stockRows[] = [
                'artikal_id' => $p->id,
                'magacin_id' => 1,
                'kolicina' => $stock,
                'rezervisano' => 0,
            ];

            $priceHistoryRows[] = [
                'artikal_id' => $p->id,
                'nabavna_cena' => $nabavna,
                'vpc' => $vpc,
                'mpc' => $mpc,
                'vazi_od' => $now,
                'vazi_do' => null,
            ];
        }

        foreach (array_chunk($barcodeRows, 250) as $chunk) {
            DB::table('artikal_barkod')->insert($chunk);
        }
        foreach (array_chunk($stockRows, 250) as $chunk) {
            DB::table('zaliha')->insert($chunk);
        }
        foreach (array_chunk($priceHistoryRows, 250) as $chunk) {
            DB::table('artikal_cena_istorija')->insert($chunk);
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('artikal_cena_istorija');
        Schema::dropIfExists('zaliha');
        Schema::dropIfExists('artikal_barkod');

        Schema::table('stavke_porudzbine', function (Blueprint $table) {
            $table->integer('quantity')->change();
        });

        Schema::table('stavke_korpe', function (Blueprint $table) {
            $table->integer('quantity')->default(1)->change();
        });

        try {
            DB::statement('ALTER TABLE proizvodi DROP CONSTRAINT chk_proizvodi_nabavna_cena');
        } catch (\Throwable) {
        }
        try {
            DB::statement('ALTER TABLE proizvodi DROP CONSTRAINT chk_proizvodi_price');
        } catch (\Throwable) {
        }

        Schema::table('proizvodi', function (Blueprint $table) {
            $table->dropForeign('fk_proizvodi_proizvodjac');
            $table->dropForeign('fk_proizvodi_dobavljac');
            $table->dropForeign('fk_proizvodi_jm');
            $table->dropForeign('fk_proizvodi_pakovanje_jm');
            $table->dropForeign('fk_proizvodi_poreska_stopa');
            $table->dropIndex('idx_artikal_katbr');

            $table->dropColumn([
                'kataloski_broj',
                'kratak_naziv',
                'proizvodjac_id',
                'dobavljac_id',
                'jm_id',
                'pakovanje_kol',
                'pakovanje_jm_id',
                'poreska_stopa_id',
                'nabavna_cena',
                'marza_procenat',
                'vpc',
                'valuta',
                'min_zaliha',
                'max_zaliha',
                'lokacija',
                'tezina_kg',
                'na_vagu',
                'usluga',
                'created_at',
                'updated_at',
            ]);

            $table->decimal('price', 10, 2)->change();
            $table->integer('stock_quantity')->nullable()->default(0)->change();
        });

        if (Schema::hasColumn('kategorije', 'redosled')) {
            Schema::table('kategorije', function (Blueprint $table) {
                $table->dropColumn('redosled');
            });
        }

        Schema::dropIfExists('magacin');
        Schema::dropIfExists('dobavljac');
        Schema::dropIfExists('proizvodjac');
        Schema::dropIfExists('poreska_stopa');
        Schema::dropIfExists('jedinica_mere');
    }
};
