<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

class ProductSeeder extends Seeder
{
    private function extractDimensions(string $name): ?string
    {
        if (preg_match('/(\d+(?:[.,]\d+)?\s*[xX×]\s*\d+(?:[.,]\d+)?(?:\s*[xX×]\s*\d+(?:[.,]\d+)?)?\s*(?:mm|cm|m|m2)?)/u', $name, $m)) {
            return trim($m[1]);
        }
        if (preg_match('/(M\d+(?:\.\d+)?(?:x\d+mm)?|\d+\/\d+"|\d+(?:[.,]\d+)?\s*(?:mm|cm|m2|m|ml|kg|g|L|V|W|A|J|KS|bar|Nm))/u', $name, $m)) {
            return trim($m[1]);
        }
        return null;
    }

    public function run(): void
    {
        $subcategories = DB::table('kategorije')
            ->whereNotNull('parent_id')
            ->get()
            ->keyBy('id');

        // Keep original 10 products and remove previously seeded ones before re-seeding
        DB::table('proizvodi')->where('id', '>', 10)->delete();

        $existingUpdates = [
            1 => ['brand' => 'Unior', 'material' => 'Hrom-vanadijum čelik', 'dimensions' => '1/2" (24 kom)', 'is_set' => true, 'unit' => 'set', 'warranty_months' => 24],
            2 => ['brand' => 'Bosch', 'material' => 'Ojačana plastika/Čelik', 'dimensions' => '18V 2.0Ah', 'is_set' => true, 'unit' => 'kom', 'warranty_months' => 36],
            3 => ['brand' => 'Makita', 'material' => 'Aluminijum/Čelik', 'dimensions' => '125mm 1100W', 'is_set' => false, 'unit' => 'kom', 'warranty_months' => 36],
            4 => ['brand' => 'Wurth', 'material' => 'Pocinkovani čelik', 'dimensions' => '4.5x50mm', 'is_set' => false, 'unit' => 'pakovanje', 'warranty_months' => 0],
            5 => ['brand' => 'Fischer', 'material' => 'Najlon/Čelik', 'dimensions' => '8x60mm', 'is_set' => false, 'unit' => 'pakovanje', 'warranty_months' => 0],
            6 => ['brand' => 'Bane Sekulić', 'material' => 'Čelik', 'dimensions' => '65mm', 'is_set' => false, 'unit' => 'kom', 'warranty_months' => 24],
            7 => ['brand' => 'Ceresit', 'material' => 'Silikon', 'dimensions' => '300ml', 'is_set' => false, 'unit' => 'kom', 'warranty_months' => 0],
            8 => ['brand' => 'Herz', 'material' => 'Mesing', 'dimensions' => '3/4" PN25', 'is_set' => false, 'unit' => 'kom', 'warranty_months' => 24],
            9 => ['brand' => 'Brennenstuhl', 'material' => 'Bakar/PVC', 'dimensions' => '25m 3x1.5mm2', 'is_set' => false, 'unit' => 'kom', 'warranty_months' => 24],
            10 => ['brand' => '3M', 'material' => 'Lateks/Nitril', 'dimensions' => 'Veličina 9', 'is_set' => false, 'unit' => 'par', 'warranty_months' => 0],
        ];

        foreach ($existingUpdates as $id => $fields) {
            $existing = DB::table('proizvodi')->where('id', $id)->first();
            if ($existing && isset($subcategories[$existing->category_id])) {
                $fields['image_url'] = $subcategories[$existing->category_id]->image_url ?? '';
                DB::table('proizvodi')->where('id', $id)->update($fields);
            }
        }

        // Catalog per subcategory ID (11..66), 8 realistic products each = 448 products (total 458)
        $catalog = [
            11 => [ // Ključevi i gedore
                ['Viljuškasto-okasti ključ 10mm CrV', 'Unior', 'Hrom-vanadijum čelik', 'kom', 490, 24],
                ['Viljuškasto-okasti ključ 13mm CrV', 'Unior', 'Hrom-vanadijum čelik', 'kom', 580, 24],
                ['Viljuškasto-okasti ključ 17mm CrV', 'Unior', 'Hrom-vanadijum čelik', 'kom', 740, 24],
                ['Set imbus ključeva 1.5-10mm 9 kom', 'Wera', 'Kaljeni čelik', 'set', 1890, 24],
                ['Set torx ključeva T10-T50 9 kom', 'Wera', 'Kaljeni čelik', 'set', 2150, 24],
                ['Francuski ključ podesivi 250mm', 'Stanley', 'Hrom-vanadijum čelik', 'kom', 1650, 12],
                ['Račna 1/2" reverzibilna 72 zuba', 'Gedore', 'Hrom-vanadijum čelik', 'kom', 3890, 36],
                ['Moment ključ 1/2" 40-200 Nm sa skalom', 'Unior', 'Hrom-vanadijum čelik', 'kom', 9490, 24],
            ],
            12 => [ // Odvijači (šrafcigeri) i bitovi
                ['Krstasti odvijač PH2 x 100mm magnetni', 'Wera', 'Kaljeni čelik', 'kom', 650, 12],
                ['Ravni odvijač 5.5 x 125mm', 'Unior', 'Hrom-vanadijum čelik', 'kom', 540, 12],
                ['Izolovani VDE set odvijača 1000V 6 kom', 'Wera', 'Kaljeni čelik', 'set', 3490, 24],
                ['Set preciznih odvijača za elektroniku 8 kom', 'Stanley', 'Kaljeni čelik', 'set', 1290, 12],
                ['Set udarnih bitova PZ2/PH2/TX20 32 kom', 'Bosch', 'Kaljeni čelik', 'set', 2490, 12],
                ['Ispitivač faze (glimerica) 150-250V', 'Unior', 'Ojačana plastika/Čelik', 'kom', 320, 12],
                ['Magnetni držač bitova 60mm 1/4"', 'Makita', 'Čelik', 'kom', 480, 12],
                ['T-ručka sa setom nasadnih bitova', 'Stanley', 'Hrom-vanadijum čelik', 'set', 1950, 12],
            ],
            13 => [ // Klešta
                ['Kombinovana klešta 180mm izolovana', 'Knipex', 'Kaljeni čelik', 'kom', 2890, 24],
                ['Sečice dijagonalne 160mm za žicu', 'Knipex', 'Kaljeni čelik', 'kom', 3150, 24],
                ['Špic klešta ravna 200mm', 'Unior', 'Hrom-vanadijum čelik', 'kom', 1750, 24],
                ['Papagaj klešta (vodoinstalaterska) 250mm', 'Knipex', 'Kaljeni čelik', 'kom', 3690, 24],
                ['Armiračka klešta 250mm', 'Unior', 'Kaljeni čelik', 'kom', 1590, 12],
                ['Klešta za skidanje izolacije automatska', 'Stanley', 'Čelik/Plastika', 'kom', 2450, 12],
                ['Grip klešta (samozatezna) 250mm', 'Stanley', 'Hrom-vanadijum čelik', 'kom', 1490, 12],
                ['Klešta za krimpovanje papučica', 'Unior', 'Čelik', 'kom', 2790, 12],
            ],
            14 => [ // Čekići, sekire i poluge
                ['Bravarski čekić 500g drvena drška', 'Unior', 'Kaljeni čelik', 'kom', 1190, 12],
                ['Tesarski čekić sa magnetom 600g fiber drška', 'Stanley', 'Kaljeni čelik', 'kom', 2290, 24],
                ['Gumeni čekić beli za keramiku 450g', 'Stanley', 'Guma/Drvo', 'kom', 890, 12],
                ['Macola (malj) 3kg fiberglas drška', 'Villager', 'Kaljeni čelik', 'kom', 2650, 12],
                ['Sekira za cepanje 1250g', 'Fiskars', 'Kaljeni čelik', 'kom', 5990, 36],
                ['Kamp sekira 600g sa futrolom', 'Fiskars', 'Kaljeni čelik', 'kom', 4290, 36],
                ['Pajser (poluga) za eksere 600mm', 'Unior', 'Kaljeni čelik', 'kom', 1790, 12],
                ['Dleto ravno za kamen 250mm sa štitnikom', 'Stanley', 'Kaljeni čelik', 'kom', 950, 12],
            ],
            15 => [ // Merni alati
                ['Metar na izvlačenje 5m x 25mm magnetni vrh', 'Stanley', 'Čelik/Guma', 'kom', 1150, 12],
                ['Metar na izvlačenje 8m x 25mm FatMax', 'Stanley', 'Čelik/Guma', 'kom', 1890, 12],
                ['Libela aluminijumska magnetna 60cm', 'Sola', 'Aluminijum', 'kom', 2490, 24],
                ['Libela aluminijumska 100cm precizna', 'Sola', 'Aluminijum', 'kom', 3290, 24],
                ['Digitalni šubler (kljunasto merilo) 150mm', 'Unior', 'Prohrom A2', 'kom', 3490, 12],
                ['Laserski daljinomer 40m GLM 40', 'Bosch', 'Ojačana plastika/Čelik', 'kom', 11490, 24],
                ['Ugaonik stolarski aluminijumski 300mm', 'Stanley', 'Aluminijum', 'kom', 980, 12],
                ['Kredni obeleživač (konac) 30m sa kredom', 'Stanley', 'Ojačana plastika', 'kom', 850, 12],
            ],
            16 => [ // Alati za sečenje i obradu
                ['Skalpel metalni 18mm sa blokadom', 'Stanley', 'Aluminijum/Čelik', 'kom', 690, 12],
                ['Rezervni nožići za skalpel 18mm 10 kom', 'Stanley', 'Kaljeni čelik', 'pakovanje', 380, 0],
                ['Ručna testera za drvo (lisičarka) 450mm', 'Stanley', 'Kaljeni čelik', 'kom', 1450, 12],
                ['Testera za metal (bonsek) 300mm', 'Unior', 'Čelik/Aluminijum', 'kom', 1390, 12],
                ['Makaze za lim ravne 250mm CrMo', 'Stanley', 'Kaljeni čelik', 'kom', 1690, 12],
                ['Set stolarskih dleta za drvo 4 kom', 'Stanley', 'Kaljeni čelik', 'set', 2890, 12],
                ['Turpija za metal polukružna 200mm', 'Unior', 'Kaljeni čelik', 'kom', 890, 12],
                ['Sekač za PVC cevi do 42mm', 'Unior', 'Aluminijum/Čelik', 'kom', 2190, 12],
            ],
            17 => [ // Zidarski i molerski alati
                ['Mistrija zidarska okrugla 180mm', 'Beorol', 'Prohrom A2', 'kom', 780, 12],
                ['Gleterica nazubljena 8x8mm nerđajuća', 'Beorol', 'Prohrom A2', 'kom', 1150, 12],
                ['Špahtla molerska 100mm ergonomska drška', 'Beorol', 'Prohrom A2', 'kom', 490, 12],
                ['Valjak za krečenje mikrofiber 25cm sa drškom', 'Beorol', 'Mikrofiber/Plastika', 'kom', 890, 0],
                ['Teleskopska drška za valjak 1.1-2.0m', 'Beorol', 'Aluminijum', 'kom', 1290, 12],
                ['Četka za boju ravna 50mm sintetička', 'Beorol', 'Drvo/Sintetika', 'kom', 320, 0],
                ['Kadica za boju plastična 32x35cm', 'Beorol', 'PVC', 'kom', 420, 0],
                ['Mešač za lepak i malter 100x600mm SDS+', 'Villager', 'Pocinkovani čelik', 'kom', 890, 12],
            ],
            18 => [ // Koferi, torbe i organizatori za alat
                ['Plastični kofer za alat 19" sa metalnim kopčama', 'Stanley', 'Ojačana plastika', 'kom', 2790, 12],
                ['Organizator za šrafove 18 pregrada providni', 'Stanley', 'Polikarbonat', 'kom', 1190, 12],
                ['Torba za alat otvorena 16" ojačano dno', 'Stanley', 'Najlon/Poliester', 'kom', 3890, 12],
                ['Pojas za alat sa 10 džepova i držačem čekića', 'Stanley', 'Najlon/Poliester', 'kom', 2490, 12],
                ['Modularni kofer na točkiće L-Boxx sistem', 'Bosch', 'Ojačana plastika', 'kom', 8990, 24],
                ['Kasetni ormarić za sitne delove 24 fioke', 'Unior', 'Ojačana plastika', 'kom', 3490, 12],
                ['Aluminijumski kofer sa penom 45x33x15cm', 'Einhell', 'Aluminijum', 'kom', 4590, 12],
                ['Magnetna posuda za šrafove i matice 150mm', 'Unior', 'Prohrom A2', 'kom', 650, 12],
            ],
            19 => [ // Bušilice i odvijači
                ['Aku bušilica-odvijač GSR 120-LI 2x2.0Ah', 'Bosch', 'Ojačana plastika/Čelik', 'kom', 13990, 36],
                ['Aku udarna bušilica DHP453 18V 2x1.5Ah', 'Makita', 'Ojačana plastika/Čelik', 'kom', 19490, 36],
                ['Električna udarna bušilica GSB 13 RE 600W', 'Bosch', 'Ojačana plastika/Čelik', 'kom', 8490, 36],
                ['Aku udarni odvijač 18V 180Nm Solo', 'Einhell', 'Ojačana plastika/Čelik', 'kom', 8990, 24],
                ['Aku bušilica VLN 3220 20V 2x2.0Ah', 'Villager', 'Ojačana plastika/Čelik', 'kom', 11290, 24],
                ['Električni odvijač za gips ploče 550W', 'Makita', 'Ojačana plastika/Čelik', 'kom', 14290, 36],
                ['Aku bušilica DCD778 18V Brushless 2x2.0Ah', 'DeWalt', 'Ojačana plastika/Čelik', 'kom', 24990, 36],
                ['Stubna bušilica stona 500W 5 brzina', 'Einhell', 'Čelik/Liveno gvožđe', 'kom', 18490, 24],
            ],
            20 => [ // Brusilice
                ['Ugaona brusilica GWS 750-115 750W', 'Bosch', 'Aluminijum/Plastika', 'kom', 7490, 36],
                ['Ugaona brusilica GA5030R 125mm 720W', 'Makita', 'Aluminijum/Plastika', 'kom', 8290, 36],
                ['Velika ugaona brusilica 230mm 2200W', 'Makita', 'Aluminijum/Plastika', 'kom', 16490, 36],
                ['Aku ugaona brusilica 125mm 18V Solo', 'DeWalt', 'Aluminijum/Plastika', 'kom', 19990, 36],
                ['Ekscentar brusilica za drvo 125mm 300W', 'Bosch', 'Ojačana plastika', 'kom', 8890, 36],
                ['Vibraciona šlajferica 200W sa posudom', 'Einhell', 'Ojačana plastika', 'kom', 4490, 24],
                ['Tračna brusilica 850W 75x533mm', 'Makita', 'Aluminijum/Plastika', 'kom', 17890, 36],
                ['Dvoručna stona brusilica 150mm 250W', 'Villager', 'Čelik/Liveno gvožđe', 'kom', 6290, 24],
            ],
            21 => [ // Testere
                ['Ubodna testera GST 90 E 650W', 'Bosch', 'Aluminijum/Plastika', 'kom', 13990, 36],
                ['Ubodna testera 450W sa podešavanjem ugla', 'Makita', 'Ojačana plastika', 'kom', 8490, 36],
                ['Ručna kružna testera (cirkular) 190mm 1400W', 'Bosch', 'Aluminijum/Čelik', 'kom', 16990, 36],
                ['Ger (preklopna) testera 210mm 1500W', 'Einhell', 'Aluminijum/Čelik', 'kom', 18990, 24],
                ['Sabljasta testera 850W za drvo i metal', 'Villager', 'Ojačana plastika/Čelik', 'kom', 7690, 24],
                ['Aku kružna testera 165mm 18V Solo', 'Makita', 'Aluminijum/Plastika', 'kom', 22490, 36],
                ['Stoni cirkular 1800W 250mm sa postoljem', 'Einhell', 'Čelik/Aluminijum', 'kom', 24990, 24],
                ['Mini višenamenski alat (multifunkcionalni) 300W', 'Bosch', 'Ojačana plastika', 'kom', 11490, 36],
            ],
            22 => [ // Hameri i štemalice
                ['Elektro-pneumatski čekić GBH 2-26 DFR 800W', 'Bosch', 'Ojačana plastika/Čelik', 'kom', 22490, 36],
                ['Kombinovani čekić HR2470 SDS+ 780W', 'Makita', 'Ojačana plastika/Čelik', 'kom', 19990, 36],
                ['Hamer bušilica SDS-Max 1100W 8.5J', 'Metabo', 'Aluminijum/Čelik', 'kom', 34990, 36],
                ['Štemalica za rušenje 1500W 25J u koferu', 'Villager', 'Čelik/Aluminijum', 'kom', 21490, 24],
                ['Aku elektro-pneumatski čekić 18V 2.0J Solo', 'Einhell', 'Ojačana plastika/Čelik', 'kom', 12990, 24],
                ['Hamer bušilica D25133K 800W 2.6J', 'DeWalt', 'Ojačana plastika/Čelik', 'kom', 21990, 36],
                ['Štemalica 1300W SDS-Hex 20J', 'Einhell', 'Čelik/Aluminijum', 'kom', 17490, 24],
                ['Kompaktni aku hamer 12V SDS+', 'Bosch', 'Ojačana plastika', 'kom', 15490, 36],
            ],
            23 => [ // Alati za zavarivanje i lemljenje
                ['Inverter aparat za zavarivanje MMA 160A', 'Villager', 'Čelik/Aluminijum', 'kom', 14990, 24],
                ['Inverter aparat za varenje 200A IGBT', 'Einhell', 'Čelik/Aluminijum', 'kom', 17490, 24],
                ['CO2 MIG/MAG aparat za zavarivanje 180A', 'Villager', 'Čelik', 'kom', 34990, 24],
                ['Automatska maska za varenje sa zatamnjenjem', 'Villager', 'Polikarbonat', 'kom', 4490, 24],
                ['Elektrode rutilne 2.5mm 2.5kg pakovanje', 'Wurth', 'Čelik', 'pakovanje', 1450, 0],
                ['Električna lemilica 60W sa keramičkim grejačem', 'Stanley', 'Čelik/Plastika', 'kom', 1650, 12],
                ['Pištolj za vrući vazduh (fen) 2000W', 'Bosch', 'Ojačana plastika', 'kom', 6890, 36],
                ['Pegla za zavarivanje PPR cevi 800W set', 'Villager', 'Aluminijum/Čelik', 'set', 4290, 24],
            ],
            24 => [ // Kompresori i pneumatski alati
                ['Klipni kompresor 24L 1.5kW 8 bar', 'Villager', 'Čelik/Aluminijum', 'kom', 14990, 24],
                ['Kompresor za vazduh 50L 2.2kW dvoklipni', 'Einhell', 'Čelik', 'kom', 24990, 24],
                ['Tihi bezuljni kompresor 24L', 'Metabo', 'Čelik/Aluminijum', 'kom', 22990, 36],
                ['Set pneumatskog alata 5 kom (pištolj, crevo)', 'Einhell', 'Aluminijum/Guma', 'set', 4490, 24],
                ['Pneumatski udarni odvrtač 1/2" 310Nm', 'Villager', 'Aluminijum/Čelik', 'kom', 5990, 24],
                ['Pištolj za farbanje HVLP sa gornjom bocom 600ml', 'Villager', 'Aluminijum', 'kom', 3490, 12],
                ['Spiralno crevo za vazduh 10m sa brzim spojkama', 'Einhell', 'Poliuretan', 'kom', 1350, 12],
                ['Pneumatski pištolj za izduvavanje i pumpanje guma', 'Stanley', 'Aluminijum', 'kom', 2290, 12],
            ],
            25 => [ // Pribor i potrošni materijal za alate
                ['Rezna ploča za metal Inox 125x1.0mm', 'Bosch', 'Abraziv', 'kom', 140, 0],
                ['Dijamantska rezna ploča 125mm za keramiku', 'Bosch', 'Čelik/Dijamant', 'kom', 1490, 0],
                ['Set burgija za metal HSS-G 1-10mm 19 kom', 'Bosch', 'Kaljeni čelik', 'set', 2890, 0],
                ['Set SDS+ burgija za beton 5-12mm 5 kom', 'Makita', 'Kaljeni čelik', 'set', 1950, 0],
                ['Testera (list) za cirkular 190x30mm 48 zuba', 'Bosch', 'Kaljeni čelik', 'kom', 2490, 0],
                ['Brusni papir čičak 125mm P120 10 kom', 'Bosch', 'Abraziv', 'pakovanje', 490, 0],
                ['Set listova za ubodnu testeru drvo/metal 10 kom', 'Bosch', 'Kaljeni čelik', 'set', 1190, 0],
                ['Lamelarni brusni disk 125mm P60 za metal', 'Wurth', 'Abraziv', 'kom', 290, 0],
            ],
            26 => [ // Vijci (šrafovi)
                ['Vijak za drvo upuštena glava 4x40mm 200 kom', 'Wurth', 'Pocinkovani čelik', 'pakovanje', 650, 0],
                ['Vijak za drvo Torx TX20 5x70mm 100 kom', 'Fischer', 'Pocinkovani čelik', 'pakovanje', 1150, 0],
                ['Vijak za gips-karton 3.5x25mm 500 kom', 'Wurth', 'Kaljeni čelik', 'pakovanje', 790, 0],
                ['Vijak za gips-karton 3.5x35mm 500 kom', 'Wurth', 'Kaljeni čelik', 'pakovanje', 950, 0],
                ['Samonarezni vijak za lim sa podloškom 4.8x35mm 100 kom', 'Wurth', 'Pocinkovani čelik', 'pakovanje', 890, 0],
                ['Mašinski vijak DIN 933 M8x40mm 50 kom', 'Wurth', 'Pocinkovani čelik', 'pakovanje', 720, 0],
                ['Mašinski vijak prohrom A2 M6x30mm 25 kom', 'Wurth', 'Prohrom A2', 'pakovanje', 640, 0],
                ['Torban vijak za drvo M8x80mm 20 kom', 'Wurth', 'Pocinkovani čelik', 'pakovanje', 590, 0],
            ],
            27 => [ // Tiplovi i ankeri
                ['Univerzalni najlonski tipl DuoPower 6x30mm 100 kom', 'Fischer', 'Najlon', 'pakovanje', 890, 0],
                ['Univerzalni tipl DuoPower 8x40mm 100 kom', 'Fischer', 'Najlon', 'pakovanje', 1290, 0],
                ['Udarni tipl sa vijkom 6x40mm 100 kom', 'Fischer', 'Najlon/Čelik', 'pakovanje', 780, 0],
                ['Tipl za gips-karton metalni samonarezni 50 kom', 'Fischer', 'Pocinkovani čelik', 'pakovanje', 950, 0],
                ['Tipl za fasadni stiropor 10x160mm 100 kom', 'Wurth', 'Najlon', 'pakovanje', 1890, 0],
                ['Čelični ekspanzioni anker za beton M10x90mm 10 kom', 'Fischer', 'Pocinkovani čelik', 'pakovanje', 840, 0],
                ['Hemijski anker dvokomponentni 300ml', 'Fischer', 'Poliuretan', 'kom', 1690, 0],
                ['Kišobran tipl sa kukom za plafon M4x50mm 10 kom', 'Wurth', 'Pocinkovani čelik', 'pakovanje', 490, 0],
            ],
            28 => [ // Navrtke (matice) i podloške
                ['Šestougaona navrtka DIN 934 M6 100 kom', 'Wurth', 'Pocinkovani čelik', 'pakovanje', 280, 0],
                ['Šestougaona navrtka DIN 934 M8 100 kom', 'Wurth', 'Pocinkovani čelik', 'pakovanje', 450, 0],
                ['Šestougaona navrtka DIN 934 M10 50 kom', 'Wurth', 'Pocinkovani čelik', 'pakovanje', 490, 0],
                ['Samokočiva navrtka sa najlonom M8 50 kom', 'Wurth', 'Pocinkovani čelik', 'pakovanje', 420, 0],
                ['Ravna podloška DIN 125 M8 100 kom', 'Wurth', 'Pocinkovani čelik', 'pakovanje', 310, 0],
                ['Široka karoserijska podloška M8 50 kom', 'Wurth', 'Pocinkovani čelik', 'pakovanje', 390, 0],
                ['Elastična (feder) podloška DIN 127 M8 100 kom', 'Wurth', 'Kaljeni čelik', 'pakovanje', 350, 0],
                ['Slepa matica (kupolasta) prohrom A2 M6 20 kom', 'Wurth', 'Prohrom A2', 'pakovanje', 480, 0],
            ],
            29 => [ // Ekseri i zakovice (pop nitne)
                ['Građevinski ekseri 3.1x70mm 1kg', 'Wurth', 'Čelik', 'kg', 340, 0],
                ['Građevinski ekseri 3.8x100mm 1kg', 'Wurth', 'Čelik', 'kg', 340, 0],
                ['Krovni ekser sa dihtungom za lim 1kg', 'Wurth', 'Pocinkovani čelik', 'kg', 590, 0],
                ['Čelični ekser za beton kaljeni 3.5x50mm 100 kom', 'Wurth', 'Kaljeni čelik', 'pakovanje', 420, 0],
                ['Aluminijumska pop nitna 4x10mm 100 kom', 'Wurth', 'Aluminijum/Čelik', 'pakovanje', 450, 0],
                ['Aluminijumska pop nitna 4.8x14mm 100 kom', 'Wurth', 'Aluminijum/Čelik', 'pakovanje', 560, 0],
                ['Klešta za pop nitne ručna sa 4 nastavka', 'Unior', 'Čelik/Aluminijum', 'kom', 2490, 12],
                ['Municija/ekseri za tapetarsku heftalicu 8mm 1000 kom', 'Stanley', 'Pocinkovani čelik', 'pakovanje', 320, 0],
            ],
            30 => [ // Šelne, obujmice i stezači
                ['Šelna za crevo W2 16-25mm 10 kom', 'Wurth', 'Prohrom A2', 'pakovanje', 490, 0],
                ['Šelna za crevo W2 25-40mm 10 kom', 'Wurth', 'Prohrom A2', 'pakovanje', 590, 0],
                ['Gumirana obujmica za cev 1/2" (20-24mm)', 'Fischer', 'Pocinkovani čelik', 'kom', 140, 0],
                ['Gumirana obujmica za cev 1" (32-35mm)', 'Fischer', 'Pocinkovani čelik', 'kom', 180, 0],
                ['Stolarska stega (F-stega) 300x80mm', 'Stanley', 'Čelik/Drvo', 'kom', 1490, 12],
                ['Brzostežuća jednoručna stega 300mm', 'Stanley', 'Ojačana plastika/Čelik', 'kom', 1890, 12],
                ['Opružna štipaljka za lepljenje 150mm', 'Stanley', 'Ojačana plastika', 'kom', 390, 0],
                ['U-obujmica za sajlu 6mm pocinkovana 5 kom', 'Wurth', 'Pocinkovani čelik', 'pakovanje', 350, 0],
            ],
            31 => [ // Lanci, sajle i prateći pribor
                ['Pocinkovani lanac DIN 5685 5mm (na metar)', 'Wurth', 'Pocinkovani čelik', 'm', 380, 0],
                ['Pocinkovani lanac DIN 5685 6mm (na metar)', 'Wurth', 'Pocinkovani čelik', 'm', 490, 0],
                ['Čelična sajla 4mm pocinkovana 6x7 (na metar)', 'Wurth', 'Pocinkovani čelik', 'm', 120, 0],
                ['Čelična sajla obložena PVC-om 5mm (na metar)', 'Wurth', 'Čelik/PVC', 'm', 160, 0],
                ['Karabiner vatrogasni sa navojem 8x80mm', 'Wurth', 'Pocinkovani čelik', 'kom', 240, 0],
                ['Zatezač (španer) sajle M8 kuka-oko', 'Wurth', 'Pocinkovani čelik', 'kom', 320, 0],
                ['Škopac (U-spojnica) 8mm pocinkovani', 'Wurth', 'Pocinkovani čelik', 'kom', 190, 0],
                ['Gurtna (traka) za vezivanje tereta sa čegrtaljkom 5m', 'Stanley', 'Najlon/Čelik', 'kom', 1490, 12],
            ],
            32 => [ // Brave i cilindri
                ['Cilindar za bravu 30/30mm mesing 3 ključa', 'Bane Sekulić', 'Mesing', 'kom', 1350, 24],
                ['Sigurnosni cilindar 35/35mm sa 5 kodiranih ključeva', 'Abus', 'Mesing/Čelik', 'kom', 3490, 36],
                ['Katanac mesingani 40mm sa 3 ključa', 'Abus', 'Mesing', 'kom', 980, 24],
                ['Katanac kaljeni čelik 60mm vodootporni', 'Abus', 'Kaljeni čelik', 'kom', 2290, 24],
                ['Usadna brava za kupatilo (WC) 65mm', 'Bane Sekulić', 'Čelik', 'kom', 1490, 24],
                ['Brava za metalna/aluminijumska vrata uska 25mm', 'Bane Sekulić', 'Čelik', 'kom', 1950, 24],
                ['Katanac sa šifrom (4 broja) mesingani 40mm', 'Abus', 'Mesing', 'kom', 1650, 24],
                ['Dodatna sigurnosna brava sa rezom', 'Bane Sekulić', 'Čelik', 'kom', 2490, 24],
            ],
            33 => [ // Kvake, ručice i kugle
                ['Kvaka za sobna vrata na rozeti inox mat', 'Hoppe', 'Prohrom A2', 'kom', 2490, 24],
                ['Kvaka za vrata na štitniku 90mm aluminijum', 'Bane Sekulić', 'Aluminijum', 'kom', 1690, 24],
                ['Crna mat kvaka na rozeti za moderna vrata', 'Hoppe', 'Aluminijum', 'kom', 2990, 24],
                ['Sigurnosna kvaka za ulazna vrata sa štitnikom', 'Hoppe', 'Aluminijum/Čelik', 'kom', 4490, 36],
                ['Kvaka za PVC prozore bela sa ključem', 'Hoppe', 'Aluminijum', 'kom', 1290, 24],
                ['Kugla za vrata fiksna inox', 'Bane Sekulić', 'Prohrom A2', 'kom', 1490, 24],
                ['Ručica za nameštaj 128mm mat crna', 'Blum', 'Aluminijum', 'kom', 420, 12],
                ['Podni stoper za vrata gumirani inox', 'Bane Sekulić', 'Prohrom A2/Guma', 'kom', 590, 12],
            ],
            34 => [ // Šarke
                ['Brodska šarka 80x50mm mesing', 'Bane Sekulić', 'Mesing', 'kom', 420, 12],
                ['Šarka za drvena vrata 16mm uvrtna par', 'Bane Sekulić', 'Čelik', 'par', 540, 12],
                ['Šarka za teška metalna vrata za varenje 20x120mm', 'Bane Sekulić', 'Čelik', 'kom', 490, 12],
                ['Klavir šarka 1000mm niklovana', 'Bane Sekulić', 'Čelik', 'kom', 650, 12],
                ['Ravna šarka za nameštaj sa usporivačem (soft-close)', 'Blum', 'Čelik', 'kom', 580, 36],
                ['Polukoleno šarka za nameštaj 110°', 'Blum', 'Čelik', 'kom', 540, 36],
                ['Opružna šarka za klatna vrata 100mm', 'Bane Sekulić', 'Čelik', 'kom', 1250, 12],
                ['Podesiva 3D šarka za teška ulazna vrata', 'Hoppe', 'Čelik/Aluminijum', 'kom', 1890, 24],
            ],
            35 => [ // Okovi za nameštaj i stolariju
                ['Teleskopski klizač za fioku 450mm sa usporivačem par', 'Blum', 'Čelik', 'par', 1490, 36],
                ['Gasni amortizer za kuhinjske elemente 80N', 'Blum', 'Čelik', 'kom', 380, 24],
                ['Magnetni zatvarač za vrata ormara', 'Bane Sekulić', 'Ojačana plastika/Čelik', 'kom', 180, 0],
                ['L-nosač (ugaonik) za police 150x200mm beli', 'Bane Sekulić', 'Čelik', 'kom', 260, 0],
                ['Ekscentar spojnica za ivericu 15mm 20 kom', 'Blum', 'Čelik', 'pakovanje', 490, 0],
                ['Noga za kuhinjski element podesiva 100mm', 'Blum', 'PVC', 'kom', 140, 0],
                ['Nosač za garderober šipku ovalni par', 'Bane Sekulić', 'Aluminijum', 'par', 220, 0],
                ['Vešalica za viseće kuhinjske elemente par', 'Blum', 'Čelik', 'par', 320, 12],
            ],
            36 => [ // Okovi za kapije i ograde
                ['Točkić za kliznu kapiju 80mm sa ležajem V-profil', 'Bane Sekulić', 'Pocinkovani čelik', 'kom', 1290, 24],
                ['Šina (profil) za kliznu kapiju 6m pocinkovana', 'Bane Sekulić', 'Pocinkovani čelik', 'kom', 7490, 24],
                ['Roler vođica za kliznu kapiju sa 2 valjka', 'Bane Sekulić', 'Pocinkovani čelik', 'kom', 1150, 24],
                ['Reza za kapiju teška sa ušicom za katanac 200mm', 'Bane Sekulić', 'Pocinkovani čelik', 'kom', 890, 12],
                ['Podni zasun (rigel) za dvokrilnu kapiju 400mm', 'Bane Sekulić', 'Pocinkovani čelik', 'kom', 1190, 12],
                ['Zatvarač (automat) za vrata i kapije 40-65kg', 'Abus', 'Aluminijum', 'kom', 4490, 24],
                ['Podesiva šarka za metalnu kapiju M20', 'Bane Sekulić', 'Pocinkovani čelik', 'kom', 790, 12],
                ['Graničnik za kliznu kapiju sa gumenim odbojnikom', 'Bane Sekulić', 'Pocinkovani čelik', 'kom', 650, 12],
            ],
            37 => [ // Poštanski sandučići, kućni brojevi i sefovi
                ['Poštansko sanduče metalno antracit A4 format', 'Abus', 'Pocinkovani čelik', 'kom', 2890, 24],
                ['Poštansko sanduče od prohroma za spoljašnju montažu', 'Abus', 'Prohrom A2', 'kom', 4490, 24],
                ['Kućni broj samolepljivi 10cm inox (0-9)', 'Bane Sekulić', 'Prohrom A2', 'kom', 450, 12],
                ['Digitalni sef za novac i dokumenta 23x17x17cm', 'Abus', 'Čelik', 'kom', 6490, 24],
                ['Vatrootporni sef za kancelariju sa ključem i šifrom', 'Abus', 'Čelik', 'kom', 14990, 36],
                ['Metalna kasa za novac sa uloškom 25cm', 'Bane Sekulić', 'Čelik', 'kom', 2190, 12],
                ['Ormarić za ključeve sa šifrom (key box)', 'Abus', 'Aluminijum', 'kom', 3290, 24],
                ['Zidni ormarić za 20 ključeva sa bravom', 'Bane Sekulić', 'Čelik', 'kom', 2590, 12],
            ],
            38 => [ // Lepkovi, silikoni i pur pene
                ['Pur pena montažna pištoljska 750ml', 'Ceresit', 'Poliuretan', 'kom', 790, 0],
                ['Pur pena ručna sa slamčicom 750ml', 'Sika', 'Poliuretan', 'kom', 720, 0],
                ['Pištolj za pur penu teflonski profesionalni', 'Beorol', 'Aluminijum/Teflon', 'kom', 1890, 12],
                ['Univerzalni lepak-zaptivač Sikaflex 11FC 300ml', 'Sika', 'Poliuretan', 'kom', 1150, 0],
                ['Akrilni git za pukotine beli 300ml', 'Ceresit', 'Akril', 'kom', 420, 0],
                ['Pištolj za silikon metalni ojačani', 'Beorol', 'Čelik', 'kom', 790, 12],
                ['Lepak za drvo D3 vodootporni 500g', 'Moment', 'PVA', 'kom', 680, 0],
                ['Super lepak gel 3g za brze popravke', 'Moment', 'Cijanoakrilat', 'kom', 240, 0],
            ],
            39 => [ // Boje, lakovi i premazi
                ['Unutrašnja disperziona boja za zidove bela 15L', 'Jub', 'Akrilna disperzija', 'kom', 3490, 0],
                ['Poludisperzija za zidove bela 25kg', 'Jub', 'Disperzija', 'kom', 2190, 0],
                ['Direktna boja za metal 3u1 crna mat 0.75L', 'Zvezda', 'Alkidna smola', 'kom', 1290, 0],
                ['Lazurni premaz za drvo sa voskom orah 0.75L', 'Belinka', 'Alkidna smola', 'kom', 1490, 0],
                ['Osnovna boja (prajmer) za metal siva 0.75L', 'Zvezda', 'Alkidna smola', 'kom', 890, 0],
                ['Akrilni lak za beton i kamen bezbojni 1L', 'Jub', 'Akril', 'kom', 1350, 0],
                ['Sprej boja brzosušeća RAL 9005 crna 400ml', 'Dupli-Color', 'Akril', 'kom', 690, 0],
                ['Podloga (impregnacija) za zidove akrilna 1L', 'Ceresit', 'Akril', 'kom', 590, 0],
            ],
            40 => [ // Hidroizolacija i termoizolacija
                ['Jednokomponentna hidroizolacija za kupatila 5kg', 'Ceresit', 'Polimer-disperzija', 'kom', 2490, 0],
                ['Dvokomponentna fleksibilna hidroizolacija 15kg', 'Sika', 'Cement/Polimer', 'kom', 4890, 0],
                ['Bandaž traka za hidroizolaciju uglova 10m', 'Ceresit', 'Poliester/Guma', 'kom', 1650, 0],
                ['Stiropor fasadni EPS AF 5cm (paket 5m2)', 'Austrotherm', 'Stiropor', 'pakovanje', 2190, 0],
                ['Stirodur XPS 3cm za podno i soklu (tabla)', 'Austrotherm', 'XPS', 'kom', 620, 0],
                ['Kamena vuna za izolaciju 10cm (rolna)', 'Knauf', 'Kamena vuna', 'pakovanje', 3890, 0],
                ['Bitumenski premaz za temelje 5kg', 'Sika', 'Bitumen', 'kom', 1790, 0],
                ['Aluminijumska termo-reflektujuća folija za radijatore', 'Jub', 'Aluminijum/Pena', 'kom', 890, 0],
            ],
            41 => [ // Gips, cement, lepkovi i mase za fugovanje
                ['Fleksibilni lepak za keramiku CM 16 25kg', 'Ceresit', 'Cement/Polimer', 'kom', 1690, 0],
                ['Standardni lepak za pločice CM 11 25kg', 'Ceresit', 'Cement', 'kom', 980, 0],
                ['Masa za fugovanje vodoodbojna CE 40 2kg', 'Ceresit', 'Cement/Polimer', 'kom', 790, 0],
                ['Masa za gletovanje unutrašnja 25kg', 'Jub', 'Gips/Polimer', 'kom', 1490, 0],
                ['Alabaster gips za brze popravke 5kg', 'Knauf', 'Gips', 'kom', 490, 0],
                ['Građevinski lepak za stiropor 25kg', 'Ceresit', 'Cement', 'kom', 1090, 0],
                ['Samonivelišuća masa za podove 25kg', 'Sika', 'Cement', 'kom', 2290, 0],
                ['Brzovezujući cement za ankerisanje 5kg', 'Ceresit', 'Cement', 'kom', 950, 0],
            ],
            42 => [ // Građevinske folije, mreže i trake
                ['Fasaderska staklena mrežica 145g/m2 50m2', 'Ceresit', 'Staklena vlakna', 'pakovanje', 4490, 0],
                ['Krep (molerska) traka 38mm x 50m', 'Beorol', 'Papir/Lepak', 'kom', 280, 0],
                ['Srebrna armirana duct tape traka 48mm x 50m', '3M', 'Polietilen/Tkanina', 'kom', 650, 0],
                ['Zaštitna najlonska folija za krečenje 4x5m', 'Beorol', 'Polietilen', 'kom', 240, 0],
                ['Paropropusna vodonepropusna krovna folija 75m2', 'Knauf', 'Polipropilen', 'pakovanje', 7990, 0],
                ['Traka za spojeve gips ploča bandaž 50mm x 90m', 'Knauf', 'Staklena vlakna', 'kom', 420, 0],
                ['Podna zaštitna folija sa kartonom 1x25m', 'Beorol', 'Papir/PVC', 'pakovanje', 1890, 0],
                ['Signalna traka crveno-bela za obeležavanje 100m', 'Beorol', 'Polietilen', 'kom', 450, 0],
            ],
            43 => [ // Cevi i fitinzi
                ['PPR vodovodna cev fi 20mm PN20 (šipka 4m)', 'Pestan', 'PPR', 'kom', 480, 0],
                ['PPR koleno 90° fi 20mm', 'Pestan', 'PPR', 'kom', 45, 0],
                ['PPR T-komad fi 20mm', 'Pestan', 'PPR', 'kom', 65, 0],
                ['PPR spojnica sa unutrašnjim navojem 20x1/2"', 'Pestan', 'PPR/Mesing', 'kom', 190, 0],
                ['PVC kanalizaciona cev fi 50mm 1m', 'Pestan', 'PVC', 'kom', 320, 0],
                ['PVC kanalizaciono koleno fi 110mm 90°', 'Pestan', 'PVC', 'kom', 260, 0],
                ['Mesingani nipl dupli 1/2"', 'Herz', 'Mesing', 'kom', 180, 0],
                ['Alupex višeslojna cev 16x2mm (na metar)', 'Herz', 'Aluminijum/PEX', 'm', 195, 0],
            ],
            44 => [ // Ventili i slavine
                ['Jednoručna stojeća slavina za sudoperu hrom', 'Grohe', 'Mesing/Hrom', 'kom', 8490, 60],
                ['Slavina za umivaonik Eurosmart hrom', 'Grohe', 'Mesing/Hrom', 'kom', 7890, 60],
                ['Baštenska slavina (česma) mesingana 1/2"', 'Herz', 'Mesing', 'kom', 890, 24],
                ['EK ugaoni ventil za vodokotlić i bojler 1/2"x3/8"', 'Herz', 'Mesing/Hrom', 'kom', 650, 24],
                ['Kuglasti ventil sa holenderom 1" mesingani', 'Herz', 'Mesing', 'kom', 1750, 24],
                ['Nepovratni ventil opružni 1" mesingani', 'Herz', 'Mesing', 'kom', 980, 24],
                ['Sigurnosni ventil za bojler 1/2" 8 bar', 'Herz', 'Mesing', 'kom', 620, 24],
                ['Termostatski radijatorski ventil ugaoni 1/2"', 'Herz', 'Mesing/Hrom', 'kom', 2290, 36],
            ],
            45 => [ // Sifoni, creva i odvodni elementi
                ['Fleksibilni sifon za sudoperu fi 40/50mm', 'Pestan', 'PVC', 'kom', 590, 12],
                ['Kromirani cevni sifon za umivaonik 5/4"', 'Grohe', 'Mesing/Hrom', 'kom', 2490, 24],
                ['Podna rešetka (slivnik) prohrom 15x15cm', 'Pestan', 'Prohrom A2/PVC', 'kom', 1490, 24],
                ['Brinoks (armirano) crevo za bojler 1/2" 50cm', 'Herz', 'Prohrom A2/Guma', 'kom', 490, 24],
                ['Odvodno crevo za veš mašinu 2m sa kolenom', 'Pestan', 'PVC', 'kom', 450, 12],
                ['Dovodno crevo za veš mašinu 2.5m sa aquastopom', 'Pestan', 'PVC/Mesing', 'kom', 1290, 24],
                ['Tuš crevo metalno dvostruko pleteno 150cm', 'Grohe', 'Prohrom A2', 'kom', 1590, 24],
                ['Tuš ručica sa 3 režima mlaza hrom', 'Grohe', 'ABS/Hrom', 'kom', 2190, 24],
            ],
            46 => [ // Pumpe za vodu i hidrofori
                ['Hidrofor sa bocom 24L i pumpom 800W', 'Villager', 'Liveno gvožđe/Čelik', 'kom', 16990, 24],
                ['Potapajuća pumpa za prljavu vodu 750W', 'Einhell', 'Ojačana plastika/Čelik', 'kom', 8490, 24],
                ['Potapajuća pumpa za čistu vodu 400W', 'Villager', 'Ojačana plastika', 'kom', 6290, 24],
                ['Cirkulaciona pumpa za centralno grejanje 25-60/180', 'Grundfos', 'Liveno gvožđe', 'kom', 14990, 36],
                ['Dubinska bunarska pumpa 1100W inox', 'Villager', 'Prohrom A2', 'kom', 22990, 24],
                ['Presostat (sklopka pritiska) za hidrofor 1-5 bar', 'Herz', 'Mesing/Plastika', 'kom', 1450, 12],
                ['Manometar glicerinski 0-6 bar donji priključak', 'Herz', 'Mesing/Staklo', 'kom', 890, 12],
                ['Usisno crevo armirano 1" 7m sa korpom', 'Villager', 'PVC/Mesing', 'kom', 2890, 12],
            ],
            47 => [ // Materijal za zaptivanje
                ['Teflon traka za vodu 12mm x 12m (profesionalna)', 'Wurth', 'PTFE Teflon', 'kom', 180, 0],
                ['Kudelja (laneno vlakno) za vodovod 100g', 'Herz', 'Prirodno vlakno', 'kom', 320, 0],
                ['Zaptivna pasta za kudelju 150g', 'Wurth', 'Pasta', 'kom', 590, 0],
                ['Konac za zaptivanje navoja Loctite 55 160m', 'Moment', 'Poliamid', 'kom', 1490, 0],
                ['Set gumenih i klingerit dihtunga za vodu 50 kom', 'Herz', 'Guma/Klingerit', 'set', 450, 0],
                ['Silikonski dihtung za holendere 3/4" 10 kom', 'Herz', 'Silikon', 'pakovanje', 220, 0],
                ['Dihtung za poklopac bojlera ovalni gumeni', 'Herz', 'Guma', 'kom', 280, 0],
                ['O-ring gumice univerzalni set 225 kom u kutiji', 'Unior', 'Nitril guma', 'set', 1290, 0],
            ],
            48 => [ // Kablovi i provodnici
                ['Instalacioni kabl PP-Y 3x1.5mm2 (na metar)', 'Zaječar', 'Bakar/PVC', 'm', 115, 0],
                ['Instalacioni kabl PP-Y 3x2.5mm2 (na metar)', 'Zaječar', 'Bakar/PVC', 'm', 185, 0],
                ['Instalacioni kabl PP-Y 5x2.5mm2 trofazni (na metar)', 'Zaječar', 'Bakar/PVC', 'm', 310, 0],
                ['Fleksibilni licnasti kabl H05VV-F 3x1.5mm2 (m)', 'Zaječar', 'Bakar/PVC', 'm', 130, 0],
                ['Žica P/F licnasta 1.5mm2 plava (kotur 100m)', 'Zaječar', 'Bakar/PVC', 'pakovanje', 3490, 0],
                ['Podzemni energetski kabl PP00 4x10mm2 (na metar)', 'Zaječar', 'Bakar/PVC', 'm', 980, 0],
                ['UTP mrežni kabl Cat6 za internet (na metar)', 'Schneider Electric', 'Bakar/PVC', 'm', 75, 0],
                ['Koaksijalni antenski kabl RG6 75 Ohm (na metar)', 'Schneider Electric', 'Bakar/PVC', 'm', 65, 0],
            ],
            49 => [ // Prekidači, utičnice i produžni kablovi
                ['Šuko utičnica jednofazna ugradna bela Asfora', 'Schneider Electric', 'Polikarbonat', 'kom', 420, 24],
                ['Dupla šuko utičnica ugradna sa uzemljenjem', 'Schneider Electric', 'Polikarbonat', 'kom', 680, 24],
                ['Prekidač obični jednopolni beli Asfora', 'Schneider Electric', 'Polikarbonat', 'kom', 380, 24],
                ['Serijski (dupli) prekidač beli', 'Schneider Electric', 'Polikarbonat', 'kom', 460, 24],
                ['Vodootporna spoljašnja utičnica IP44 nadgradna', 'Schneider Electric', 'Polikarbonat', 'kom', 790, 24],
                ['Produžni kabl 5 utičnica 3m sa prekidačem', 'Brennenstuhl', 'Bakar/PVC', 'kom', 1490, 24],
                ['Produžni kabl sa zaštitom od prenapona 6 mesta', 'Brennenstuhl', 'Bakar/Polikarbonat', 'kom', 2890, 36],
                ['Trofazni industrijski utikač 16A 5P IP44', 'Schneider Electric', 'Polikarbonat', 'kom', 650, 24],
            ],
            50 => [ // Osigurači i razvodne table
                ['Automatski osigurač B16A 1-polni 6kA', 'Schneider Electric', 'Polikarbonat/Bakar', 'kom', 420, 24],
                ['Automatski osigurač B10A 1-polni 6kA', 'Schneider Electric', 'Polikarbonat/Bakar', 'kom', 420, 24],
                ['Automatski osigurač C16A 3-polni trofazni', 'Schneider Electric', 'Polikarbonat/Bakar', 'kom', 1390, 24],
                ['FID sklopka (zaštitni uređaj) 40A 30mA 4P', 'Schneider Electric', 'Polikarbonat/Bakar', 'kom', 4290, 36],
                ['Nadgradna razvodna tabla za 12 osigurača IP40', 'Schneider Electric', 'Polikarbonat', 'kom', 1890, 24],
                ['Ugradna razvodna tabla za 24 osigurača', 'Schneider Electric', 'Polikarbonat', 'kom', 3290, 24],
                ['Topljivi uložak osigurača DII 16A (paket 5 kom)', 'Schneider Electric', 'Keramika/Bakar', 'pakovanje', 380, 0],
                ['Prenaponska zaštita (odvodnik prenapona) 3P+N', 'Schneider Electric', 'Polikarbonat', 'kom', 6490, 36],
            ],
            51 => [ // Instalacione cevi (bužiri) i kanalice
                ['Rebrasto crevo (bužir) fi 16mm za zid (50m)', 'Pestan', 'PVC', 'pakovanje', 1490, 0],
                ['Rebrasto crevo (bužir) fi 20mm za beton (50m)', 'Pestan', 'PVC', 'pakovanje', 1890, 0],
                ['Samolepljiva PVC kanalica za kablove 16x16mm 2m', 'Schneider Electric', 'PVC', 'kom', 280, 0],
                ['PVC kanalica za kablove 40x25mm 2m bela', 'Schneider Electric', 'PVC', 'kom', 490, 0],
                ['Dozna instalaciona duboka fi 60mm za zid', 'Schneider Electric', 'PVC', 'kom', 55, 0],
                ['Dozna za gips-karton (knauf) fi 68mm', 'Schneider Electric', 'PVC', 'kom', 95, 0],
                ['Razvodna kutija nadgradna IP55 100x100mm', 'Schneider Electric', 'Polikarbonat', 'kom', 320, 0],
                ['Sajla za provlačenje kablova (foršpan) 15m najlon', 'Unior', 'Najlon', 'kom', 1690, 12],
            ],
            52 => [ // Rasveta
                ['LED sijalica E27 12W (100W) 4000K neutralna', 'Philips', 'Polikarbonat/Aluminijum', 'kom', 320, 24],
                ['LED sijalica E14 5.5W sveća 3000K topla', 'Philips', 'Polikarbonat/Aluminijum', 'kom', 290, 24],
                ['LED reflektor spoljašnji 30W IP65 crni 6500K', 'Philips', 'Aluminijum/Staklo', 'kom', 1690, 24],
                ['LED reflektor sa senzorom pokreta 50W IP65', 'Osram', 'Aluminijum/Staklo', 'kom', 2890, 24],
                ['LED panel ugradni okrugli 18W 4000K', 'Philips', 'Aluminijum/Polikarbonat', 'kom', 1190, 24],
                ['Vodootporna LED armatura (neonka) 120cm 36W IP65', 'Osram', 'Polikarbonat', 'kom', 1890, 24],
                ['Punjiva LED radionička lampa sa magnetom i kukom', 'Bosch', 'Ojačana plastika', 'kom', 2990, 24],
                ['Baterijska LED lampa aluminijumska fokus 500lm', 'Osram', 'Aluminijum', 'kom', 1490, 24],
            ],
            53 => [ // Izolir trake, kleme i vezice
                ['Izolir traka PVC crna 19mm x 20m', '3M', 'PVC', 'kom', 190, 0],
                ['Izolir traka višebojni set (crna, plava, žuta, crvena)', '3M', 'PVC', 'set', 680, 0],
                ['Wago brza spojnica za 3 provodnika (paket 25 kom)', 'Wago', 'Polikarbonat/Bakar', 'pakovanje', 890, 0],
                ['Wago brza spojnica sa polugicama 5 ulaza (10 kom)', 'Wago', 'Polikarbonat/Bakar', 'pakovanje', 690, 0],
                ['Redna klema (luster klema) 10mm2 12 polova', 'Schneider Electric', 'Poliamid/Mesing', 'kom', 180, 0],
                ['Plastične vezice crne UV otporne 4.8x300mm 100 kom', 'Wurth', 'Najlon', 'pakovanje', 490, 0],
                ['Plastične vezice bele 3.6x200mm 100 kom', 'Wurth', 'Najlon', 'pakovanje', 290, 0],
                ['Set termoskupljajućih bužira raznih dimenzija 100 kom', 'Wurth', 'Poliolefin', 'set', 650, 0],
            ],
            54 => [ // Ručni baštenski alat
                ['Makaze za orezivanje voća i ruža bypass', 'Fiskars', 'Kaljeni čelik', 'kom', 2290, 24],
                ['Teleskopske makaze za debele grane do 40mm', 'Fiskars', 'Kaljeni čelik/Aluminijum', 'kom', 4890, 36],
                ['Ašov špicasti ojačani sa metalnom drškom', 'Fiskars', 'Kaljeni čelik', 'kom', 3990, 36],
                ['Lopata za sneg i rasuti materijal aluminijumska', 'Villager', 'Aluminijum/Drvo', 'kom', 1890, 12],
                ['Grabulje metalne sa 14 zuba i drškom', 'Villager', 'Čelik/Drvo', 'kom', 1190, 12],
                ['Ručna baštenska lopatica za sadnju', 'Gardena', 'Čelik/Plastika', 'kom', 890, 24],
                ['Motika kovana sa drvenom drškom 140cm', 'Villager', 'Kaljeni čelik/Drvo', 'kom', 1290, 12],
                ['Preklopna testera za grane 180mm', 'Fiskars', 'Kaljeni čelik', 'kom', 2490, 24],
            ],
            55 => [ // Motorne i električne mašine
                ['Motorna kosačica za travu samohodna 46cm 3.5KS', 'Villager', 'Čelik', 'kom', 32990, 24],
                ['Električna kosačica za travu 1400W 34cm', 'Bosch', 'Ojačana plastika/Čelik', 'kom', 16490, 24],
                ['Motorni trimer za travu 1.9KS sa uprtačem', 'Villager', 'Aluminijum/Čelik', 'kom', 18990, 24],
                ['Motorna testera za drva 2.4KS mač 40cm', 'Villager', 'Aluminijum/Plastika', 'kom', 16990, 24],
                ['Električne makaze za živu ogradu 500W 50cm', 'Bosch', 'Kaljeni čelik/Plastika', 'kom', 9890, 24],
                ['Perač pod visokim pritiskom 140 bar 1800W', 'Bosch', 'Aluminijum/Plastika', 'kom', 19490, 24],
                ['Duvač i usisivač lišća električni 3000W', 'Einhell', 'Ojačana plastika', 'kom', 6890, 24],
                ['Aku trimer za travu 18V sa baterijom i punjačem', 'Einhell', 'Ojačana plastika', 'kom', 11490, 24],
            ],
            56 => [ // Navodnjavanje
                ['Armirano baštensko crevo 1/2" 25m 3-slojno', 'Gardena', 'PVC', 'kom', 3490, 24],
                ['Armirano baštensko crevo 3/4" 50m profesionalno', 'Villager', 'PVC', 'kom', 7890, 24],
                ['Pištolj za zalivanje sa 7 funkcija mlaza', 'Gardena', 'Ojačana plastika/Mesing', 'kom', 1490, 24],
                ['Brza spojnica za crevo 1/2" sa aquastopom', 'Gardena', 'Ojačana plastika', 'kom', 590, 24],
                ['Oscilirajuća prskalica za travnjak do 250m2', 'Gardena', 'Aluminijum/Plastika', 'kom', 3290, 24],
                ['Motalica za crevo sa točkićima i crevom 20m', 'Gardena', 'PVC/Aluminijum', 'set', 7990, 24],
                ['Sistem za navodnjavanje kap po kap crevo 100m', 'Villager', 'Polietilen', 'pakovanje', 2490, 12],
                ['Programator (tajmer) za automatsko zalivanje', 'Gardena', 'Polikarbonat', 'kom', 5490, 24],
            ],
            57 => [ // Ograde i mreže
                ['Pletena žica za ogradu pocinkovana visina 1.5m (25m)', 'Villager', 'Pocinkovani čelik', 'pakovanje', 8490, 0],
                ['Plastificirana žica za ogradu zelena visina 1.2m (25m)', 'Villager', 'Čelik/PVC', 'pakovanje', 7990, 0],
                ['Panelna 3D ograda zelena 1.5x2.5m', 'Villager', 'Čelik/PVC', 'kom', 3290, 24],
                ['Bodljikava žica pocinkovana 100m', 'Wurth', 'Pocinkovani čelik', 'pakovanje', 2890, 0],
                ['Rabic (heksagonalna) mreža za živinu 1m (25m)', 'Villager', 'Pocinkovani čelik', 'pakovanje', 3690, 0],
                ['Mreža za zasenu (hladovinu) zelena 80% 2x10m', 'Villager', 'Polietilen', 'pakovanje', 2490, 0],
                ['Metalni stub za ogradu 2m plastificirani zeleni', 'Villager', 'Čelik/PVC', 'kom', 980, 0],
                ['Zatezna žica zelena 2.8mm 50m za ogradu', 'Villager', 'Čelik/PVC', 'pakovanje', 1190, 0],
            ],
            58 => [ // Baštenska kolica i oprema
                ['Građevinska-baštenska kolica 85L pocinkovano korito', 'Villager', 'Pocinkovani čelik', 'kom', 7490, 12],
                ['Teška kolica sa punim gumenim točkom 100L', 'Villager', 'Čelik/Guma', 'kom', 9890, 12],
                ['Rezervni točak za kolica sa unutrašnjom gumom 4.00-8', 'Tigar', 'Guma/Čelik', 'kom', 1890, 12],
                ['Rezervni puni poliuretanski točak za kolica (nebušivi)', 'Villager', 'Poliuretan', 'kom', 2490, 12],
                ['Kanta za zalivanje cveća 10L sa ružom', 'Beorol', 'PVC', 'kom', 650, 0],
                ['Leđna prskalica za voće 16L ručna', 'Villager', 'Polietilen', 'kom', 3490, 24],
                ['Aku leđna prskalica 16L 12V 8Ah', 'Villager', 'Polietilen', 'kom', 9490, 24],
                ['Komposter baštenski plastični 400L crni', 'Villager', 'Polietilen', 'kom', 5990, 12],
            ],
            59 => [ // Zaštitne rukavice
                ['Radne rukavice kožne kombinovane za teške radove', '3M', 'Koža/Pamuk', 'par', 420, 0],
                ['Rukavice premazane lateksom hrapave protiv klizanja', '3M', 'Lateks/Poliester', 'par', 220, 0],
                ['Mehaničarske rukavice tanke nitrilne crne vel. 10', 'Wurth', 'Nitril', 'par', 340, 0],
                ['Zavarivačke rukavice dugačke od špalt kože crvene', 'Villager', 'Koža', 'par', 790, 0],
                ['Zimske termo radne rukavice postavljene', '3M', 'Lateks/Akril', 'par', 540, 0],
                ['Elektroizolacione rukavice 1000V atestirane', '3M', 'Lateks', 'par', 3290, 0],
                ['Jednokratne crne nitrilne rukavice bez pudera 100 kom', 'Wurth', 'Nitril', 'pakovanje', 1190, 0],
                ['Protivrezne rukavice nivo zaštite 5', '3M', 'HPPE/Nitril', 'par', 890, 0],
            ],
            60 => [ // Zaštita glave, očiju i sluha
                ['Građevinski zaštitni šlem žuti sa podešavanjem', '3M', 'Polietilen', 'kom', 790, 12],
                ['Zaštitne naočare providne protiv magljenja', '3M', 'Polikarbonat', 'kom', 590, 0],
                ['Zaštitne naočare zatamnjene za spoljašnje radove', '3M', 'Polikarbonat', 'kom', 650, 0],
                ['Zatvorene zaštitne naočare (brizgaljke) za brušenje', '3M', 'Polikarbonat/PVC', 'kom', 980, 0],
                ['Zaštitni vizir za celo lice sa mrežicom za trimer', 'Villager', 'Polikarbonat/Čelik', 'kom', 1490, 12],
                ['Antifoni (zaštita sluha) profesionalni 30dB', '3M', 'ABS/Pena', 'kom', 1990, 12],
                ['Čepići za uši sa trakom višekratni', '3M', 'Silikon', 'par', 290, 0],
                ['Štitnici za kolena za keramičare sa gel uloškom', 'Stanley', 'Najlon/Gel', 'par', 2290, 12],
            ],
            61 => [ // Zaštita disajnih organa
                ['Respirator maska FFP2 sa ventilom (5 kom)', '3M', 'Polipropilen', 'pakovanje', 950, 0],
                ['Respirator maska FFP3 protiv fine prašine (3 kom)', '3M', 'Polipropilen', 'pakovanje', 1290, 0],
                ['Polumaska zaštitna dvostruki filter (bez filtera)', '3M', 'Silikon/Guma', 'kom', 2890, 12],
                ['Filteri A2 za organske pare i lakiranje (par)', '3M', 'Aktivni ugalj', 'par', 1650, 0],
                ['Filteri P3 za čestice i azbestnu prašinu (par)', '3M', 'Polipropilen', 'par', 1390, 0],
                ['Kompletna maska za celo lice sa vizirom', '3M', 'Silikon/Polikarbonat', 'kom', 14990, 24],
                ['Jednokratna maska za brušenje bez ventila 10 kom', 'Beorol', 'Polipropilen', 'pakovanje', 490, 0],
                ['Predfilter za prašinu 5925 P2 (par)', '3M', 'Polipropilen', 'par', 420, 0],
            ],
            62 => [ // Radna odeća i obuća
                ['Duboke zaštitne cipele S3 sa čeličnom kapom br. 43', 'Panda', 'Koža/Čelik', 'par', 4990, 12],
                ['Plitke radne patike S1P sa kompozitnom kapom br. 44', 'Wurth', 'Tekstil/Kompozit', 'par', 6490, 12],
                ['Gumene radne čizme duboke vodootporne br. 42', 'Tigar', 'Guma', 'par', 2490, 12],
                ['Radne pantalone sa tregerima teget-crne vel. L', 'Cerva', 'Pamuk/Poliester', 'kom', 3290, 0],
                ['Radne pantalone do struka sa džepovima vel. XL', 'Cerva', 'Pamuk/Poliester', 'kom', 2990, 0],
                ['Radna jakna zimska postavljena vodoodbojna vel. L', 'Cerva', 'Poliester', 'kom', 4890, 0],
                ['Fluorescentni (high-vis) prsluk žuti sa trakama', '3M', 'Poliester', 'kom', 450, 0],
                ['Kišno odelo dvodelno vodootporno (jakna+pantalone)', 'Cerva', 'PVC/Poliester', 'set', 1690, 0],
            ],
            63 => [ // Merdevine i skele
                ['Aluminijumske kućne merdevine A-tip 5 gazišta', 'Krause', 'Aluminijum', 'kom', 5990, 36],
                ['Aluminijumske kućne merdevine A-tip 7 gazišta', 'Krause', 'Aluminijum', 'kom', 7890, 36],
                ['Teleskopske aluminijumske merdevine 3.8m', 'Krause', 'Aluminijum', 'kom', 14990, 24],
                ['Trodelne kombinovane merdevine 3x9 gazišta (do 6m)', 'Krause', 'Aluminijum', 'kom', 18490, 36],
                ['Zglobne višenamenske merdevine 4x3 sa platformom', 'Krause', 'Aluminijum', 'kom', 13490, 36],
                ['Sklopiva radna platforma (hoker) aluminijumska', 'Krause', 'Aluminijum', 'kom', 4890, 24],
                ['Sobna aluminijumska skela radna visina 3m', 'Krause', 'Aluminijum', 'kom', 26990, 36],
                ['Neklizajuća stopica za merdevine rezervna par', 'Krause', 'Guma', 'par', 590, 0],
            ],
            64 => [ // Auto kozmetika i oprema
                ['Motorno ulje 5W-40 sintetičko 4L', 'Motul', 'Sintetičko ulje', 'kom', 4290, 0],
                ['Antifriz G12+ crveni koncentrat 1L', 'Motul', 'Glikol', 'kom', 650, 0],
                ['Tečnost za pranje vetrobrana zimska -20°C 5L', 'Motul', 'Hemija', 'kom', 790, 0],
                ['Kablovi za paljenje (start kablovi) 600A 3m', 'Villager', 'Bakar/Guma', 'set', 2290, 12],
                ['Digitalni kompresor za auto gume 12V sa lampom', 'Einhell', 'Ojačana plastika', 'kom', 3890, 24],
                ['Hidraulična krokodil dizalica 2T u koferu', 'Villager', 'Čelik', 'kom', 4990, 24],
                ['Podmetači (klocne) za auto 3T par', 'Villager', 'Čelik', 'par', 3290, 24],
                ['Sajla za vuču vozila 3.5T 4m sa kukama', 'Stanley', 'Najlon/Čelik', 'kom', 1490, 12],
            ],
            65 => [ // Točkići za nameštaj i transportna kolica
                ['Okretni točkić sa kočnicom fi 75mm guma (nosivost 70kg)', 'Bane Sekulić', 'Čelik/Guma', 'kom', 690, 12],
                ['Fiksni točkić fi 100mm guma (nosivost 100kg)', 'Bane Sekulić', 'Čelik/Guma', 'kom', 750, 12],
                ['Silikonski točkić za nameštaj fi 50mm tihi', 'Blum', 'Silikon/Čelik', 'kom', 380, 12],
                ['Točkić za kancelarijsku stolicu fi 50mm set 5 kom', 'Blum', 'Poliuretan', 'set', 1490, 12],
                ['Ručna magacinska kolica (rudle) nosivost 200kg', 'Villager', 'Čelik/Guma', 'kom', 7490, 24],
                ['Sklopiva platformska kolica na 4 točka 150kg', 'Villager', 'Čelik/Plastika', 'kom', 5990, 24],
                ['Nameštaj klizači od filca samolepljivi set 32 kom', 'Beorol', 'Filc', 'set', 290, 0],
                ['Teški industrijski točak poliamid fi 125mm (250kg)', 'Bane Sekulić', 'Poliamid/Čelik', 'kom', 1490, 12],
            ],
            66 => [ // Sredstva za čišćenje i odmašćivanje
                ['WD-40 univerzalni sprej za podmazivanje i odvijanje 400ml', 'WD-40', 'Ulje/Hemija', 'kom', 890, 0],
                ['Odmašćivač za kočnice i delove Brake Cleaner 500ml', 'Wurth', 'Rastvarač', 'kom', 540, 0],
                ['Sredstvo za uklanjanje silikona i lepka 200ml', 'Ceresit', 'Hemija', 'kom', 720, 0],
                ['Čistač pene za pur penu 500ml (aceton)', 'Ceresit', 'Aceton', 'kom', 650, 0],
                ['Sredstvo za uklanjanje cementnog vela sa pločica 1L', 'Ceresit', 'Kiselina/Hemija', 'kom', 890, 0],
                ['Medicinski benzin za odmašćivanje 1L', 'Zvezda', 'Rastvarač', 'kom', 490, 0],
                ['Tehnička mast u spreju bela litijumska 400ml', 'Wurth', 'Mast', 'kom', 780, 0],
                ['Industrijski ubrus u rolni dvoslojni 1000 listića', 'Beorol', 'Celuloza', 'kom', 1190, 0],
            ],
        ];

        $rowsToInsert = [];
        $counter = 1;

        foreach ($catalog as $catId => $items) {
            $subcat = $subcategories[$catId] ?? null;
            if (!$subcat) {
                continue;
            }
            $imageUrl = $subcat->image_url ?? '';
            $catPrefix = strtoupper(substr(preg_replace('/[^a-zA-Z]/', '', $subcat->slug), 0, 3));

            foreach ($items as $item) {
                [$name, $brand, $material, $unit, $price, $warranty] = $item;

                $sku = sprintf('%s-%02d-%03d', $catPrefix, $catId, $counter);
                $dimensions = $this->extractDimensions($name);
                $isSet = ($unit === 'set') || str_contains(mb_strtolower($name), 'set ') || str_contains(mb_strtolower($name), 'komplet');
                $stock = ($counter % 15 === 0) ? 0 : rand(4, 150);

                $description = sprintf(
                    '%s (%s). Materijal: %s.%s',
                    $name,
                    $brand,
                    $material,
                    $dimensions ? " Dimenzije: {$dimensions}." : ''
                );

                $rowsToInsert[] = [
                    'category_id' => $catId,
                    'sku' => $sku,
                    'name' => $name,
                    'brand' => $brand,
                    'material' => $material,
                    'dimensions' => $dimensions,
                    'is_set' => $isSet,
                    'description' => $description,
                    'price' => $price,
                    'stock_quantity' => $stock,
                    'unit' => $unit,
                    'warranty_months' => $warranty,
                    'image_url' => $imageUrl,
                    'is_active' => true,
                ];

                $counter++;
            }
        }

        foreach (array_chunk($rowsToInsert, 100) as $chunk) {
            DB::table('proizvodi')->insert($chunk);
        }

        if (Schema::hasTable('jedinica_mere')) {
            $this->call(PosSyncSeeder::class);
        }
    }
}
