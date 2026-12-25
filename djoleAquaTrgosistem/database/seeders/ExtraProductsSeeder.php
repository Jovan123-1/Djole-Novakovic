<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

class ExtraProductsSeeder extends Seeder
{
    public function run(): void
    {
        $subcategories = DB::table('kategorije')
            ->whereNotNull('parent_id')
            ->get()
            ->keyBy('id');

        // 6 additional realistic products per subcategory (56 * 6 = 336 products)
        $extraCatalog = [
            11 => [ // Ključevi i gedore
                ['Viljuškasto-okasti ključ 8mm CrV', 'Gedore', 'Hrom-vanadijum čelik', '8mm', false, 'kom', 440, 24],
                ['Viljuškasto-okasti ključ 19mm CrV', 'Unior', 'Hrom-vanadijum čelik', '19mm', false, 'kom', 890, 24],
                ['Viljuškasto-okasti ključ 22mm CrV', 'Gedore', 'Hrom-vanadijum čelik', '22mm', false, 'kom', 1120, 24],
                ['Nasadni ključ (gedora) 1/2" 17mm 6-ugaoni', 'Unior', 'Hrom-vanadijum čelik', '1/2" 17mm', false, 'kom', 520, 24],
                ['Nasadni ključ (gedora) 1/2" 19mm duboki', 'Gedore', 'Hrom-vanadijum čelik', '1/2" 19mm', false, 'kom', 780, 24],
                ['Komplet viljuškastih ključeva 6-22mm 8 kom', 'Stanley', 'Hrom-vanadijum čelik', '6-22mm', true, 'set', 3990, 24],
            ],
            12 => [ // Odvijači (šrafcigeri) i bitovi
                ['Krstasti odvijač PZ2 x 100mm', 'Wera', 'Kaljeni čelik', 'PZ2x100mm', false, 'kom', 680, 12],
                ['Krstasti odvijač PH1 x 80mm', 'Unior', 'Hrom-vanadijum čelik', 'PH1x80mm', false, 'kom', 490, 12],
                ['Ravni odvijač 4.0 x 100mm VDE izolovani', 'Knipex', 'Kaljeni čelik', '4x100mm', false, 'kom', 850, 24],
                ['Kratki (karburatorski) odvijač PH2 x 25mm', 'Unior', 'Hrom-vanadijum čelik', 'PH2x25mm', false, 'kom', 460, 12],
                ['Set bitova Torx T10-T40 10 kom', 'Bosch', 'Kaljeni čelik', '25mm', true, 'set', 990, 12],
                ['Udarni šrafciger sa izmenjivim bitovima', 'Stanley', 'Kaljeni čelik', '1/2"', true, 'set', 2890, 24],
            ],
            13 => [ // Klešta
                ['Klešta za seger osigurače spoljašnja 180mm', 'Unior', 'Hrom-vanadijum čelik', '180mm', false, 'kom', 1690, 24],
                ['Klešta za seger osigurače unutrašnja 180mm', 'Knipex', 'Kaljeni čelik', '180mm', false, 'kom', 2490, 24],
                ['Kragna klešta savijena 45° špic 200mm', 'Knipex', 'Kaljeni čelik', '200mm', false, 'kom', 3290, 24],
                ['Klešta za armaturu (ruska klešta) 280mm', 'Stanley', 'Kaljeni čelik', '280mm', false, 'kom', 1850, 12],
                ['Set klešta 3 kom (kombinovana, špic, sečice)', 'Unior', 'Hrom-vanadijum čelik', '160-200mm', true, 'set', 4990, 24],
                ['Klešta za nitovanje navojnih matica M3-M8', 'Unior', 'Aluminijum/Čelik', '250mm', false, 'kom', 4290, 24],
            ],
            14 => [ // Čekići, sekire i poluge
                ['Bravarski čekić 300g fiberglas drška', 'Stanley', 'Kaljeni čelik', '300g', false, 'kom', 980, 12],
                ['Bravarski čekić 1000g drvena drška', 'Unior', 'Kaljeni čelik', '1000g', false, 'kom', 1650, 12],
                ['Gumeni čekić crni 680g za ivičnjake', 'Villager', 'Guma/Drvo', '680g', false, 'kom', 950, 12],
                ['Stolarski čekić sa zakrivljenim čupanjem 450g', 'Stanley', 'Kaljeni čelik', '450g', false, 'kom', 1890, 24],
                ['Sekira za cepanje drva 2000g sa dugom drškom', 'Fiskars', 'Kaljeni čelik', '2000g', false, 'kom', 7490, 36],
                ['Klin za cepanje drva čelični 1.5kg', 'Villager', 'Kaljeni čelik', '1500g', false, 'kom', 1490, 12],
            ],
            15 => [ // Merni alati
                ['Metar na izvlačenje 3m x 16mm džepni', 'Stanley', 'Čelik/Guma', '3mx16mm', false, 'kom', 690, 12],
                ['Merna traka geodetska fiberglas 30m', 'Sola', 'Fiberglas/Plastika', '30m', false, 'kom', 2490, 12],
                ['Libela aluminijumska 40cm sa 2 oka', 'Sola', 'Aluminijum', '40cm', false, 'kom', 1790, 24],
                ['Ugaona libela za stubove i cevi magnetna', 'Sola', 'Ojačana plastika', '135mm', false, 'kom', 1290, 12],
                ['Križni linijski laser samonivelišući GLL 2-10', 'Bosch', 'Ojačana plastika', '10m', false, 'kom', 16990, 24],
                ['Mikrometar spoljašnji 0-25mm 0.01mm', 'Unior', 'Kaljeni čelik', '0-25mm', false, 'kom', 3890, 24],
            ],
            16 => [ // Alati za sečenje i obradu
                ['Skalpel za teške radove sa metalnim telom', 'Stanley', 'Aluminijum', '18mm', false, 'kom', 950, 12],
                ['Rezervni listovi za bonsek 300mm HSS 2 kom', 'Bosch', 'Kaljeni čelik', '300mm', true, 'pakovanje', 420, 0],
                ['Testera za gips-karton (knauf) 150mm', 'Stanley', 'Kaljeni čelik', '150mm', false, 'kom', 890, 12],
                ['Makaze za lim desne 250mm CrMo', 'Unior', 'Kaljeni čelik', '250mm', false, 'kom', 1890, 12],
                ['Rende stolarsko ručno metalno 240mm', 'Stanley', 'Liveno gvožđe', '240mm', false, 'kom', 4490, 24],
                ['Rezač stakla uljni sa dijamantskim točkićem', 'Stanley', 'Mesing/Čelik', '175mm', false, 'kom', 980, 12],
            ],
            17 => [ // Zidarski i molerski alati
                ['Mistrija špicasta zidarska 160mm', 'Beorol', 'Prohrom A2', '160mm', false, 'kom', 720, 12],
                ['Gleterica za gletovanje široka 280x130mm', 'Beorol', 'Prohrom A2', '280x130mm', false, 'kom', 1190, 12],
                ['Leptir špahtla za gips-karton 350mm', 'Beorol', 'Prohrom A2', '350mm', false, 'kom', 2490, 12],
                ['Valjak za fasadu dugodlaki 25cm', 'Beorol', 'Poliamid', '25cm', false, 'kom', 950, 0],
                ['Radijatorska četka kriva 50mm', 'Beorol', 'Drvo/Sintetika', '50mm', false, 'kom', 360, 0],
                ['Kofa zidarska plastična 16L ojačana', 'Beorol', 'PVC', '16L', false, 'kom', 450, 0],
            ],
            18 => [ // Koferi, torbe i organizatori za alat
                ['Plastični kofer za alat 16" sa fiokom', 'Stanley', 'Ojačana plastika', '40x20x19cm', false, 'kom', 2190, 12],
                ['Metalna kutija za alat harmonika 5 pregrada', 'Unior', 'Čelik', '470x220x235mm', false, 'kom', 6490, 24],
                ['Ranac za alat profesionalni sa ojačanim dnom', 'Bosch', 'Najlon/Poliester', '35x48x22cm', false, 'kom', 7890, 24],
                ['Organizator za šrafove duboki 12 posuda', 'Stanley', 'Polikarbonat', '42x33x10cm', false, 'kom', 2490, 12],
                ['Zidni perforirani panel za alat 95x54cm set', 'Unior', 'Čelik', '95x54cm', true, 'set', 4890, 12],
                ['Futrola za aku bušilicu za kaiš', 'Stanley', 'Najlon/Poliester', '18x28cm', false, 'kom', 1390, 12],
            ],
            19 => [ // Bušilice i odvijači
                ['Aku bušilica GSR 18V-50 Brushless 2x2.0Ah', 'Bosch', 'Ojačana plastika/Čelik', '18V 2.0Ah', true, 'set', 23990, 36],
                ['Aku bušilica DF333DSAE 12V 2x2.0Ah', 'Makita', 'Ojačana plastika/Čelik', '12V 2.0Ah', true, 'set', 16490, 36],
                ['Električna bušilica bez udarca 450W 10mm', 'Makita', 'Ojačana plastika', '450W', false, 'kom', 7290, 36],
                ['Aku udarna bušilica TE-CD 18/40 2x2.0Ah', 'Einhell', 'Ojačana plastika/Čelik', '18V 2.0Ah', true, 'set', 12490, 24],
                ['Aku ugaona bušilica 18V kompaktna Solo', 'Makita', 'Ojačana plastika', '18V', false, 'kom', 15990, 36],
                ['Mešač za boju i malter električni 1400W', 'Villager', 'Aluminijum/Plastika', '1400W', false, 'kom', 9890, 24],
            ],
            20 => [ // Brusilice
                ['Ugaona brusilica GWS 9-125 S 900W sa potenciometrom', 'Bosch', 'Aluminijum/Plastika', '125mm 900W', false, 'kom', 11490, 36],
                ['Ugaona brusilica 125mm 750W', 'Einhell', 'Aluminijum/Plastika', '125mm 750W', false, 'kom', 4990, 24],
                ['Velika ugaona brusilica GWS 22-230 H 2200W', 'Bosch', 'Aluminijum/Čelik', '230mm 2200W', false, 'kom', 17990, 36],
                ['Čeona (bijačna) brusilica 500W 6mm', 'Makita', 'Aluminijum/Plastika', '500W', false, 'kom', 14490, 36],
                ['Delta brusilica za uglove 250W', 'Einhell', 'Ojačana plastika', '250W', false, 'kom', 3890, 24],
                ['Žirafa brusilica za zidove i gips 710W', 'Villager', 'Aluminijum/Plastika', '225mm 710W', false, 'kom', 16490, 24],
            ],
            21 => [ // Testere
                ['Ubodna testera 4329 450W sa regulacijom broja obrtaja', 'Makita', 'Ojačana plastika', '450W', false, 'kom', 9290, 36],
                ['Aku ubodna testera 18V Brushless Solo', 'Bosch', 'Ojačana plastika', '18V', false, 'kom', 18990, 36],
                ['Ručna kružna testera 165mm 1200W', 'Makita', 'Aluminijum/Čelik', '165mm 1200W', false, 'kom', 14990, 36],
                ['Potezno-preklopni ger 254mm 2000W sa laserom', 'Einhell', 'Aluminijum/Čelik', '254mm 2000W', false, 'kom', 28990, 24],
                ['Aku sabljasta testera 18V Solo', 'DeWalt', 'Ojačana plastika/Čelik', '18V', false, 'kom', 21490, 36],
                ['Dekupir (modelarska) testera stona 120W', 'Einhell', 'Liveno gvožđe', '120W', false, 'kom', 12990, 24],
            ],
            22 => [ // Hameri i štemalice
                ['Elektro-pneumatski čekić GBH 2-28 880W', 'Bosch', 'Ojačana plastika/Čelik', '880W 3.2J', false, 'kom', 26490, 36],
                ['Kombinovani čekić SDS+ 800W 2.8J', 'Villager', 'Ojačana plastika/Čelik', '800W 2.8J', false, 'kom', 9490, 24],
                ['Hamer bušilica SDS-Max 1500W 12J', 'Makita', 'Aluminijum/Čelik', '1500W 12J', false, 'kom', 49990, 36],
                ['Štemalica 1600W 45J HEX sa kolicima', 'Villager', 'Čelik/Aluminijum', '1600W 45J', false, 'kom', 29990, 24],
                ['Aku kombinovani čekić DHR202 18V Solo', 'Makita', 'Ojačana plastika/Čelik', '18V 2.0J', false, 'kom', 21990, 36],
                ['Set špica i dleta SDS+ 4 kom', 'Bosch', 'Kaljeni čelik', '250mm', true, 'set', 2490, 0],
            ],
            23 => [ // Alati za zavarivanje i lemljenje
                ['Inverter aparat za zavarivanje 140A sa kablovima', 'Villager', 'Čelik/Aluminijum', '140A', true, 'set', 12490, 24],
                ['TIG/MMA aparat za zavarivanje 200A', 'Villager', 'Čelik/Aluminijum', '200A', false, 'kom', 26990, 24],
                ['Bazične elektrode E7018 3.2mm 4kg', 'Wurth', 'Čelik', '3.2mm 4kg', false, 'pakovanje', 2190, 0],
                ['Klešta za masu 300A mesingana', 'Villager', 'Mesing/Čelik', '300A', false, 'kom', 890, 12],
                ['Magnetni držač (ugao) za zavarivanje 45°/90° 25kg', 'Unior', 'Čelik/Magnet', '25kg', false, 'kom', 950, 12],
                ['Tinola žica za lemljenje sa kalofonijumom 1mm 100g', 'Wurth', 'Kalaj', '1mm 100g', false, 'kom', 650, 0],
            ],
            24 => [ // Kompresori i pneumatski alati
                ['Kompresor za vazduh 100L 2.2kW remenski pogon', 'Villager', 'Čelik', '100L 2.2kW', false, 'kom', 44990, 24],
                ['Kompaktni prenosni kompresor 6L 1.1kW bezuljni', 'Einhell', 'Ojačana plastika/Čelik', '6L 8 bar', false, 'kom', 11990, 24],
                ['Pneumatska heftalica za eksere i klamerice 2u1', 'Einhell', 'Aluminijum', '50mm', false, 'kom', 4890, 24],
                ['Pneumatska račna 1/2" 61 Nm', 'Villager', 'Aluminijum/Čelik', '1/2"', false, 'kom', 4690, 24],
                ['Manometar sa pištoljem za pumpanje guma', 'Villager', 'Aluminijum/Guma', '0-12 bar', false, 'kom', 1790, 12],
                ['Regulator pritiska sa separatorom vlage 1/4"', 'Einhell', 'Aluminijum/Polikarbonat', '1/4"', false, 'kom', 2390, 12],
            ],
            25 => [ // Pribor i potrošni materijal za alate
                ['Rezna ploča za metal 230x2.0mm', 'Bosch', 'Abraziv', '230x2.0mm', false, 'kom', 260, 0],
                ['Dijamantska brusna čaša za beton 125mm', 'Bosch', 'Čelik/Dijamant', '125mm', false, 'kom', 3490, 0],
                ['Kruna za beton SDS+ fi 68mm sa adapterom', 'Bosch', 'Kaljeni čelik', '68mm', true, 'set', 3890, 0],
                ['Set burgija za drvo 3-10mm 8 kom', 'Bosch', 'Kaljeni čelik', '3-10mm', true, 'set', 1190, 0],
                ['Stepenasta burgija za lim HSS 4-20mm', 'Wurth', 'Kaljeni čelik', '4-20mm', false, 'kom', 2290, 0],
                ['Čelična lončasta četka za brusilicu M14 75mm', 'Bosch', 'Čelik', '75mm M14', false, 'kom', 790, 0],
            ],
            26 => [ // Vijci (šrafovi)
                ['Vijak za drvo upuštena glava 3.5x30mm 200 kom', 'Wurth', 'Pocinkovani čelik', '3.5x30mm', false, 'pakovanje', 490, 0],
                ['Vijak za drvo 6x100mm tanjirasta glava 50 kom', 'Fischer', 'Pocinkovani čelik', '6x100mm', false, 'pakovanje', 1490, 0],
                ['Vijak za metal sa cilindričnom glavom M5x20mm 100 kom', 'Wurth', 'Pocinkovani čelik', 'M5x20mm', false, 'pakovanje', 450, 0],
                ['Samonarezni vijak za PVC stolariju 3.9x19mm 200 kom', 'Wurth', 'Pocinkovani čelik', '3.9x19mm', false, 'pakovanje', 590, 0],
                ['Navojna šipka DIN 975 M10 1m pocinkovana', 'Wurth', 'Pocinkovani čelik', 'M10 1m', false, 'kom', 240, 0],
                ['Navojna šipka DIN 975 M12 1m pocinkovana', 'Wurth', 'Pocinkovani čelik', 'M12 1m', false, 'kom', 340, 0],
            ],
            27 => [ // Tiplovi i ankeri
                ['Univerzalni tipl DuoPower 10x50mm 50 kom', 'Fischer', 'Najlon', '10x50mm', false, 'pakovanje', 1190, 0],
                ['Tipl za šuplju ciglu duži SX 8x65mm 50 kom', 'Fischer', 'Najlon', '8x65mm', false, 'pakovanje', 980, 0],
                ['Metalni anker za gips-karton (Molly) M5x52mm 25 kom', 'Fischer', 'Pocinkovani čelik', 'M5x52mm', false, 'pakovanje', 890, 0],
                ['Probojni anker za teška opterećenja M12x110mm 10 kom', 'Fischer', 'Pocinkovani čelik', 'M12x110mm', false, 'pakovanje', 1190, 0],
                ['Tipl za stiropor spiralni (puž) 50 kom', 'Fischer', 'Najlon', '50mm', false, 'pakovanje', 1090, 0],
                ['Mrežasta čaura za hemijski anker 16x85mm 10 kom', 'Fischer', 'Najlon', '16x85mm', false, 'pakovanje', 650, 0],
            ],
            28 => [ // Navrtke (matice) i podloške
                ['Šestougaona navrtka DIN 934 M12 50 kom', 'Wurth', 'Pocinkovani čelik', 'M12', false, 'pakovanje', 690, 0],
                ['Produžena spojna matica za navojnu šipku M10 10 kom', 'Wurth', 'Pocinkovani čelik', 'M10x30mm', false, 'pakovanje', 490, 0],
                ['Leptir navrtka DIN 315 M6 25 kom', 'Wurth', 'Pocinkovani čelik', 'M6', false, 'pakovanje', 420, 0],
                ['Kandžasta navrtka za drvo M8 25 kom', 'Wurth', 'Pocinkovani čelik', 'M8', false, 'pakovanje', 380, 0],
                ['Ravna podloška DIN 125 M10 100 kom', 'Wurth', 'Pocinkovani čelik', 'M10', false, 'pakovanje', 450, 0],
                ['Široka karoserijska podloška prohrom A2 M6 50 kom', 'Wurth', 'Prohrom A2', 'M6', false, 'pakovanje', 620, 0],
            ],
            29 => [ // Ekseri i zakovice (pop nitne)
                ['Građevinski ekseri 2.5x50mm 1kg', 'Wurth', 'Čelik', '2.5x50mm 1kg', false, 'kg', 340, 0],
                ['Građevinski ekseri 4.2x120mm 1kg', 'Wurth', 'Čelik', '4.2x120mm 1kg', false, 'kg', 340, 0],
                ['Šindra ekser pocinkovani široke glave 1kg', 'Wurth', 'Pocinkovani čelik', '25mm 1kg', false, 'kg', 480, 0],
                ['Aluminijumska pop nitna 3.2x8mm 100 kom', 'Wurth', 'Aluminijum/Čelik', '3.2x8mm', false, 'pakovanje', 360, 0],
                ['Vodonepropusna (zatvorena) pop nitna 4x10mm 50 kom', 'Wurth', 'Aluminijum', '4x10mm', false, 'pakovanje', 490, 0],
                ['Municija za heftalicu 14mm 1000 kom', 'Stanley', 'Pocinkovani čelik', '14mm', false, 'pakovanje', 380, 0],
            ],
            30 => [ // Šelne, obujmice i stezači
                ['Šelna za crevo W2 10-16mm 10 kom', 'Wurth', 'Prohrom A2', '10-16mm', false, 'pakovanje', 420, 0],
                ['Šelna za crevo W2 40-60mm 10 kom', 'Wurth', 'Prohrom A2', '40-60mm', false, 'pakovanje', 690, 0],
                ['Dvostruka obujmica za cevi 2x20mm 10 kom', 'Pestan', 'PVC', '20mm', false, 'pakovanje', 280, 0],
                ['Teška stega za zavarivanje (C-stega) 150mm', 'Unior', 'Liveno gvožđe', '150mm', false, 'kom', 1890, 12],
                ['Ugaona stega 90° za ramove i nameštaj', 'Stanley', 'Aluminijum', '90°', false, 'kom', 1390, 12],
                ['Krokodil stega za uzemljenje i kleme', 'Wurth', 'Bakar/Čelik', '100mm', false, 'kom', 320, 0],
            ],
            31 => [ // Lanci, sajle i prateći pribor
                ['Pocinkovani lanac DIN 5685 8mm (na metar)', 'Wurth', 'Pocinkovani čelik', '8mm', false, 'm', 790, 0],
                ['Prohromski lanac A4 4mm za bunare (na metar)', 'Wurth', 'Prohrom A2', '4mm', false, 'm', 890, 0],
                ['Čelična sajla 6mm pocinkovana 6x19 (na metar)', 'Wurth', 'Pocinkovani čelik', '6mm', false, 'm', 190, 0],
                ['Žabica (stezaljka) za sajlu DIN 741 6mm 5 kom', 'Wurth', 'Pocinkovani čelik', '6mm', false, 'pakovanje', 290, 0],
                ['Aluminijumska piksna za presovanje sajle 4mm 10 kom', 'Wurth', 'Aluminijum', '4mm', false, 'pakovanje', 240, 0],
                ['Okovratnik sa navojem (oko matica) M10 pocinkovana', 'Wurth', 'Pocinkovani čelik', 'M10', false, 'kom', 260, 0],
            ],
            32 => [ // Brave i cilindri
                ['Cilindar za bravu 35/45mm niklovani 3 ključa', 'Bane Sekulić', 'Mesing', '35/45mm', false, 'kom', 1650, 24],
                ['Cilindar sa leptirom (dugmetom iznutra) 30/30mm', 'Abus', 'Mesing', '30/30mm', false, 'kom', 2490, 24],
                ['Katanac mesingani 50mm produženi luk', 'Abus', 'Mesing/Čelik', '50mm', false, 'kom', 1490, 24],
                ['Katanac diskus od prohroma 70mm za kapije', 'Abus', 'Prohrom A2', '70mm', false, 'kom', 2790, 36],
                ['Usadna brava za sobna vrata ključ 90mm', 'Bane Sekulić', 'Čelik', '90mm', false, 'kom', 1290, 24],
                ['Električni prihvatnik (elektro-brava) 12V za interfon', 'Abus', 'Čelik', '12V', false, 'kom', 3290, 24],
            ],
            33 => [ // Kvake, ručice i kugle
                ['Kvaka za sobna vrata na rozeti mesing polirani', 'Hoppe', 'Mesing', '130mm', false, 'kom', 2890, 24],
                ['Kvaka na štitniku 90mm crna mat za sobna vrata', 'Bane Sekulić', 'Aluminijum', '90mm', false, 'kom', 1890, 24],
                ['Rozeta za cilindar okrugla inox par', 'Hoppe', 'Prohrom A2', '52mm', false, 'par', 590, 12],
                ['Rozeta za ključ okrugla mat crna par', 'Hoppe', 'Aluminijum', '52mm', false, 'par', 650, 12],
                ['Rukohvat (šipka) za ulazna vrata inox 600mm', 'Hoppe', 'Prohrom A2', '600mm', false, 'kom', 6490, 36],
                ['Kvaka za balkonska vrata bela sa maskom', 'Hoppe', 'Aluminijum', '120mm', false, 'kom', 980, 24],
            ],
            34 => [ // Šarke
                ['Brodska šarka 100x60mm inox', 'Bane Sekulić', 'Prohrom A2', '100x60mm', false, 'kom', 690, 24],
                ['Šarka za falcovana vrata 14mm uvrtna par', 'Bane Sekulić', 'Čelik', '14mm', false, 'par', 490, 12],
                ['Ukrasna šarka za drvene kapke i sanduke crna', 'Bane Sekulić', 'Čelik', '150mm', false, 'kom', 580, 12],
                ['Šarka za nameštaj slepa (za ugao 90°)', 'Blum', 'Čelik', '90°', false, 'kom', 490, 36],
                ['Šarka za staklena vrata sa bušenjem hrom', 'Blum', 'Mesing/Hrom', '4-6mm', false, 'kom', 950, 24],
                ['Skrivena (nevidljiva) šarka za sobna vrata 3D', 'Hoppe', 'Aluminijum/Čelik', '110x24mm', false, 'kom', 3290, 36],
            ],
            35 => [ // Okovi za nameštaj i stolariju
                ['Teleskopski klizač za fioku 350mm par', 'Blum', 'Čelik', '350mm', false, 'par', 980, 24],
                ['Teleskopski klizač za fioku 500mm sa usporivačem par', 'Blum', 'Čelik', '500mm', false, 'par', 1650, 36],
                ['Push-to-open mehanizam za otvaranje bez ručice', 'Blum', 'PVC/Čelik', '80mm', false, 'kom', 420, 24],
                ['Držač za policu staklenu sa gumicom hrom 4 kom', 'Bane Sekulić', 'Cink/Guma', '6-8mm', false, 'pakovanje', 490, 12],
                ['Nosač za zidnu policu skriveni šipka 12x140mm par', 'Bane Sekulić', 'Čelik', '12x140mm', false, 'par', 540, 12],
                ['Metalni L-nosač ojačani sa rebrom 100x100mm', 'Bane Sekulić', 'Pocinkovani čelik', '100x100mm', false, 'kom', 240, 0],
            ],
            36 => [ // Okovi za kapije i ograde
                ['Točkić za kliznu kapiju 100mm U-profil', 'Bane Sekulić', 'Pocinkovani čelik', '100mm', false, 'kom', 1690, 24],
                ['Prihvatnik (hvatač) za kliznu kapiju gornji', 'Bane Sekulić', 'Pocinkovani čelik', '80mm', false, 'kom', 980, 12],
                ['Donji prihvatnik za kliznu kapiju sa valjkom', 'Bane Sekulić', 'Pocinkovani čelik', '100mm', false, 'kom', 1190, 12],
                ['Zupčasta letva za motor za kapiju 1m čelična', 'Bane Sekulić', 'Pocinkovani čelik', '1m', false, 'kom', 1490, 24],
                ['Braveća kutija za metalnu kapiju sa prihvatom', 'Bane Sekulić', 'Čelik', '40x40mm', false, 'kom', 1890, 12],
                ['Ukrasni šiljak za kovanu ogradu 120mm', 'Bane Sekulić', 'Čelik', '120mm', false, 'kom', 190, 0],
            ],
            37 => [ // Poštanski sandučići, kućni brojevi i sefovi
                ['Poštansko sanduče klasično pocinkovano belo', 'Bane Sekulić', 'Pocinkovani čelik', '30x22x7cm', false, 'kom', 1890, 12],
                ['Poštansko sanduče sa mestom za novine antracit', 'Abus', 'Pocinkovani čelik', '37x37x10cm', false, 'kom', 4890, 24],
                ['Kućni broj liveni mesingani 12cm', 'Bane Sekulić', 'Mesing', '12cm', false, 'kom', 790, 24],
                ['Ugradni zidni sef sa sigurnosnim ključem', 'Abus', 'Čelik', '35x25x20cm', false, 'kom', 11990, 36],
                ['Kutija za prvu pomoć metalna zidna sa bravicom', 'Bane Sekulić', 'Čelik', '32x22x12cm', false, 'kom', 2490, 12],
                ['Zidni čitač kartica/šifarnik za kontrolu pristupa', 'Abus', 'Aluminijum', '12V', false, 'kom', 5490, 24],
            ],
            38 => [ // Lepkovi, silikoni i pur pene
                ['Neutralni silikon za ogledala i PVC 300ml', 'Ceresit', 'Silikon', '300ml', false, 'kom', 680, 0],
                ['Visokotemperaturni crveni silikon do 300°C 300ml', 'Sika', 'Silikon', '300ml', false, 'kom', 950, 0],
                ['Niskoekspandirajuća pur pena za prozore 750ml', 'Ceresit', 'Poliuretan', '750ml', false, 'kom', 840, 0],
                ['Lepak za stiropor u peni (poliuretanski) 750ml', 'Ceresit', 'Poliuretan', '750ml', false, 'kom', 890, 0],
                ['Montažni lepak (tečni ekseri) super jak 300ml', 'Moment', 'Polimer', '300ml', false, 'kom', 750, 0],
                ['Dvokomponentni epoksidni lepak za metal 24ml', 'Moment', 'Epoksid', '24ml', false, 'kom', 890, 0],
            ],
            39 => [ // Boje, lakovi i premazi
                ['Periva boja za zidove Jupol Gold bela 5L', 'Jub', 'Akrilna disperzija', '5L', false, 'kom', 2690, 0],
                ['Fasadna akrilna boja bela 15L', 'Jub', 'Akrilna disperzija', '15L', false, 'kom', 5490, 0],
                ['Emajl lak za drvo i metal beli sjajni 0.75L', 'Zvezda', 'Alkidna smola', '0.75L', false, 'kom', 980, 0],
                ['Bezbojni lak za parket poliuretanski 1L', 'Zvezda', 'Poliuretan', '1L', false, 'kom', 1650, 0],
                ['Boja za beton siva otporna na habanje 1L', 'Jub', 'Akril', '1L', false, 'kom', 1290, 0],
                ['Uljani razređivač za boje i lakove 1L', 'Zvezda', 'Rastvarač', '1L', false, 'kom', 490, 0],
            ],
            40 => [ // Hidroizolacija i termoizolacija
                ['Tečna guma za terase i ravne krovove siva 5kg', 'Sika', 'Polimer-disperzija', '5kg', false, 'kom', 3890, 0],
                ['Stiropor fasadni EPS AF 10cm (paket 2.5m2)', 'Austrotherm', 'Stiropor', '10cm', false, 'pakovanje', 2190, 0],
                ['Grafitni stiropor EPS F-Plus 10cm (paket 2.5m2)', 'Austrotherm', 'Stiropor', '10cm', false, 'pakovanje', 2490, 0],
                ['Kamena vuna tvrda za podove 3cm (paket)', 'Knauf', 'Kamena vuna', '3cm', false, 'pakovanje', 3490, 0],
                ['Mineralna staklena vuna u rolni 5cm (18m2)', 'Knauf', 'Staklena vuna', '5cm', false, 'pakovanje', 4290, 0],
                ['Dihtung traka za prozore i vrata E-profil 6m', '3M', 'EPDM guma', '6m', false, 'pakovanje', 490, 0],
            ],
            41 => [ // Gips, cement, lepkovi i mase za fugovanje
                ['Fleksibilni lepak za velike pločice CM 17 25kg', 'Ceresit', 'Cement/Polimer', '25kg', false, 'kom', 2490, 0],
                ['Beli lepak za kamen i mozaik CM 15 25kg', 'Ceresit', 'Beli cement', '25kg', false, 'kom', 2190, 0],
                ['Masa za fugovanje antracit CE 40 2kg', 'Ceresit', 'Cement/Polimer', '2kg', false, 'kom', 790, 0],
                ['Rigips ploča standardna A12.5mm 120x200cm', 'Knauf', 'Gips/Karton', '120x200cm', false, 'kom', 980, 0],
                ['Vodootporna zelena gips ploča H2 12.5mm 120x200cm', 'Knauf', 'Gips/Karton', '120x200cm', false, 'kom', 1350, 0],
                ['Fugenfiler masa za spojeve gips ploča 5kg', 'Knauf', 'Gips', '5kg', false, 'kom', 690, 0],
            ],
            42 => [ // Građevinske folije, mreže i trake
                ['Ugaona PVC lajsna sa mrežicom 2.5m za fasadu', 'Ceresit', 'PVC/Staklena vlakna', '2.5m', false, 'kom', 260, 0],
                ['Aluminijumska ugaona lajsna za gips 2.5m', 'Knauf', 'Aluminijum', '2.5m', false, 'kom', 290, 0],
                ['Krep traka plava UV otporna za spolja 38mm x 50m', '3M', 'Papir/Lepak', '38mmx50m', false, 'kom', 620, 0],
                ['Aluminijumska samolepljiva traka za ventilaciju 50mm x 50m', '3M', 'Aluminijum', '50mmx50m', false, 'kom', 790, 0],
                ['Građevinska PE folija za podove (čistač) 4x25m', 'Beorol', 'Polietilen', '4x25m', false, 'pakovanje', 2890, 0],
                ['Čepasta (drenažna) membrana za temelje visina 1m (na metar)', 'Knauf', 'HDPE', '1m', false, 'm', 240, 0],
            ],
            43 => [ // Cevi i fitinzi
                ['PPR vodovodna cev fi 25mm PN20 (šipka 4m)', 'Pestan', 'PPR', '25mm 4m', false, 'kom', 720, 0],
                ['PPR kuglasti ventil fi 20mm sa ručicom', 'Pestan', 'PPR/Mesing', '20mm', false, 'kom', 490, 24],
                ['PPR muf (spojnica) fi 25mm', 'Pestan', 'PPR', '25mm', false, 'kom', 55, 0],
                ['PVC kanalizaciona cev fi 110mm 2m', 'Pestan', 'PVC', '110mm 2m', false, 'kom', 1190, 0],
                ['PVC kanalizaciona račva fi 110/50mm 45°', 'Pestan', 'PVC', '110/50mm', false, 'kom', 380, 0],
                ['Alupex koleno press 16x1/2" sa ženskim navojem', 'Herz', 'Mesing', '16x1/2"', false, 'kom', 420, 24],
            ],
            44 => [ // Ventili i slavine
                ['Baterija za kadu sa tuš setom Eurosmart hrom', 'Grohe', 'Mesing/Hrom', '150mm', false, 'set', 14990, 60],
                ['Zidna slavina za sudoperu sa dugim izlivom', 'Rosan', 'Mesing/Hrom', '220mm', false, 'kom', 5990, 60],
                ['Kuglasti ventil 1/2" mesingani leptir ručica', 'Herz', 'Mesing', '1/2"', false, 'kom', 720, 24],
                ['Kuglasti ventil 1" mesingani duga ručica', 'Herz', 'Mesing', '1"', false, 'kom', 1490, 24],
                ['Reduktor pritiska vode 3/4" sa mestom za manometar', 'Herz', 'Mesing', '3/4"', false, 'kom', 4890, 24],
                ['Automatsko odzračno lonče za grejanje 1/2"', 'Herz', 'Mesing', '1/2"', false, 'kom', 1150, 24],
            ],
            45 => [ // Sifoni, creva i odvodni elementi
                ['Sifon za sudoperu jednodelni sa prelivom', 'Pestan', 'PVC', '40mm', false, 'kom', 780, 12],
                ['Sifon za sudoperu dvodelni sa priključkom za mašinu', 'Pestan', 'PVC', '40mm', false, 'kom', 1190, 12],
                ['Klik-klak ventil (pop-up) za umivaonik hrom', 'Grohe', 'Mesing/Hrom', '5/4"', false, 'kom', 2890, 24],
                ['Brinoks fleksibilno crevo 3/8" x 3/8" 40cm', 'Herz', 'Prohrom A2/Guma', '40cm', false, 'kom', 420, 24],
                ['Tuš kanalica prohromska 60cm sa suvim sifonom', 'Pestan', 'Prohrom A2/PVC', '60cm', false, 'kom', 7490, 36],
                ['WC manžetna fleksibilna ekscentrična fi 110mm', 'Pestan', 'PVC/Guma', '110mm', false, 'kom', 650, 12],
            ],
            46 => [ // Pumpe za vodu i hidrofori
                ['Površinska centrifugalna pumpa 1100W za navodnjavanje', 'Villager', 'Liveno gvožđe', '1100W', false, 'kom', 11990, 24],
                ['Muljna potapajuća pumpa sa seckalicom 1300W', 'Villager', 'Liveno gvožđe', '1300W', false, 'kom', 18490, 24],
                ['Ekspanziona posuda za hidrofor 24L sa membranom', 'Herz', 'Čelik', '24L', false, 'kom', 4890, 24],
                ['Ekspanziona posuda za grejanje 18L crvena', 'Herz', 'Čelik', '18L', false, 'kom', 3690, 24],
                ['Elektronski kontroler protoka (automatski) za pumpu', 'Villager', 'Ojačana plastika', '10 bar', false, 'kom', 4490, 24],
                ['Usisno-nepovratna korpa mesingana 1"', 'Herz', 'Mesing/Prohrom', '1"', false, 'kom', 790, 12],
            ],
            47 => [ // Materijal za zaptivanje
                ['Teflon traka debela za gas i grejanje 12mm x 12m', 'Wurth', 'PTFE Teflon', '12mmx12m', false, 'kom', 260, 0],
                ['Klingerit dihtung 1/2" (paket 10 kom)', 'Herz', 'Klingerit', '1/2"', false, 'pakovanje', 180, 0],
                ['Klingerit dihtung 3/4" (paket 10 kom)', 'Herz', 'Klingerit', '3/4"', false, 'pakovanje', 220, 0],
                ['Gumeni dihtung za tuš crevo 1/2" 10 kom', 'Herz', 'Guma', '1/2"', false, 'pakovanje', 140, 0],
                ['Tečni teflon (anaerobni zaptivač navoja) 50ml', 'Moment', 'Polimer', '50ml', false, 'kom', 1390, 0],
                ['Grafitna pletenica za zaptivanje ventila 6mm (m)', 'Herz', 'Grafit', '6mm', false, 'm', 350, 0],
            ],
            48 => [ // Kablovi i provodnici
                ['Instalacioni kabl PP-Y 3x1.5mm2 (kotur 100m)', 'Zaječar', 'Bakar/PVC', '3x1.5mm2 100m', false, 'pakovanje', 10990, 0],
                ['Instalacioni kabl PP-Y 3x2.5mm2 (kotur 100m)', 'Zaječar', 'Bakar/PVC', '3x2.5mm2 100m', false, 'pakovanje', 17490, 0],
                ['Fleksibilni licnasti kabl H05VV-F 3x2.5mm2 (m)', 'Zaječar', 'Bakar/PVC', '3x2.5mm2', false, 'm', 210, 0],
                ['Gumeni radionički kabl H07RN-F 3x2.5mm2 (m)', 'Zaječar', 'Bakar/Guma', '3x2.5mm2', false, 'm', 290, 0],
                ['Žica P/F licnasta 2.5mm2 žuto-zelena (uzemljenje) 1m', 'Zaječar', 'Bakar/PVC', '2.5mm2', false, 'm', 65, 0],
                ['Kabl za zvučnike providni 2x1.5mm2 (na metar)', 'Schneider Electric', 'Bakar/PVC', '2x1.5mm2', false, 'm', 95, 0],
            ],
            49 => [ // Prekidači, utičnice i produžni kablovi
                ['Naizmenični prekidač za hodnik beli Asfora', 'Schneider Electric', 'Polikarbonat', '10A', false, 'kom', 440, 24],
                ['Prekidač sa indikatorom za bojler/kupatilo beli', 'Schneider Electric', 'Polikarbonat', '16A', false, 'kom', 650, 24],
                ['Trostruka ugradna šuko utičnica (u jednoj kutiji)', 'Schneider Electric', 'Polikarbonat', '16A', false, 'kom', 980, 24],
                ['Dimmer (potenciometar) za regulaciju svetla beli', 'Schneider Electric', 'Polikarbonat', '400W', false, 'kom', 2490, 24],
                ['Produžni kabl 3 utičnice 1.5m bez prekidača', 'Brennenstuhl', 'Bakar/PVC', '1.5m', false, 'kom', 790, 24],
                ['Tajmer utičnica mehanička 24h', 'Brennenstuhl', 'Polikarbonat', '3500W', false, 'kom', 990, 24],
            ],
            50 => [ // Osigurači i razvodne table
                ['Automatski osigurač C16A 1-polni za motore', 'Schneider Electric', 'Polikarbonat/Bakar', '16A', false, 'kom', 480, 24],
                ['Automatski osigurač B20A 1-polni 6kA', 'Schneider Electric', 'Polikarbonat/Bakar', '20A', false, 'kom', 440, 24],
                ['Automatski osigurač C25A 3-polni trofazni', 'Schneider Electric', 'Polikarbonat/Bakar', '25A', false, 'kom', 1490, 24],
                ['FID sklopka 40A 300mA protivpožarna 4P', 'Schneider Electric', 'Polikarbonat/Bakar', '40A', false, 'kom', 4190, 36],
                ['Sabirnica (češalj) za osigurače 1-polna 12 modula', 'Schneider Electric', 'Bakar/PVC', '12 modula', false, 'kom', 590, 12],
                ['Vodootporna razvodna kutija za 8 osigurača IP65', 'Schneider Electric', 'Polikarbonat', '8 modula', false, 'kom', 2690, 24],
            ],
            51 => [ // Instalacione cevi (bužiri) i kanalice
                ['Rebrasto crevo (bužir) fi 25mm za zid (25m)', 'Pestan', 'PVC', '25mm 25m', false, 'pakovanje', 1290, 0],
                ['Čvrsta PVC instalaciona cev fi 20mm 3m siva', 'Pestan', 'PVC', '20mm 3m', false, 'kom', 220, 0],
                ['Podna PVC kanalica za kablove polukružna 50x12mm 2m', 'Schneider Electric', 'PVC', '50x12mm 2m', false, 'kom', 890, 0],
                ['PVC kanalica sa pregradom 60x40mm 2m', 'Schneider Electric', 'PVC', '60x40mm 2m', false, 'kom', 790, 0],
                ['Razvodna kutija za gips (knauf) fi 100mm', 'Schneider Electric', 'PVC', '100mm', false, 'kom', 240, 0],
                ['Uvodnica kablovska PG16 IP68 sa maticom 5 kom', 'Schneider Electric', 'Najlon', 'PG16', false, 'pakovanje', 390, 0],
            ],
            52 => [ // Rasveta
                ['LED sijalica GU10 5W 4000K za spot lampe', 'Philips', 'Polikarbonat/Aluminijum', '5W GU10', false, 'kom', 290, 24],
                ['LED sijalica E27 15W 6500K hladno bela', 'Osram', 'Polikarbonat/Aluminijum', '15W E27', false, 'kom', 420, 24],
                ['LED traka 12V 5m topla bela sa napajanjem set', 'Philips', 'Silikon/Bakar', '5m 12V', true, 'set', 2490, 24],
                ['Ugradni LED panel kvadratni 24W 4000K', 'Philips', 'Aluminijum/Polikarbonat', '30x30cm', false, 'kom', 1590, 24],
                ['Spoljna zidna lampa (plafonjera) ovalna IP54 crna', 'Osram', 'Polikarbonat', '15W', false, 'kom', 1490, 24],
                ['Radionički LED reflektor na stalku 2x30W', 'Villager', 'Aluminijum/Čelik', '60W', true, 'set', 6490, 24],
            ],
            53 => [ // Izolir trake, kleme i vezice
                ['Samovulkanizirajuća gumena traka za kablove 19mm x 10m', '3M', 'Guma', '19mmx10m', false, 'kom', 790, 0],
                ['Tekstilna izolir traka za auto instalacije 19mm x 25m', '3M', 'Tkanina', '19mmx25m', false, 'kom', 480, 0],
                ['Wago brza spojnica za 2 provodnika (paket 25 kom)', 'Wago', 'Polikarbonat/Bakar', '2x4mm2', false, 'pakovanje', 790, 0],
                ['Redna klema 4mm2 12 polova bela', 'Schneider Electric', 'Poliamid/Mesing', '4mm2', false, 'kom', 120, 0],
                ['Plastične vezice crne UV otporne 7.6x370mm 50 kom', 'Wurth', 'Najlon', '7.6x370mm', false, 'pakovanje', 650, 0],
                ['Izolovane papučice i viljuške set sa kutijom 120 kom', 'Unior', 'Bakar/PVC', '0.5-6mm2', true, 'set', 1490, 0],
            ],
            54 => [ // Ručni baštenski alat
                ['Makaze za živu ogradu ručne sa drvenom drškom', 'Fiskars', 'Kaljeni čelik/Drvo', '540mm', false, 'kom', 3490, 24],
                ['Vile za kopanje baštenske 4 zuba sa metalnom drškom', 'Fiskars', 'Kaljeni čelik', '120cm', false, 'kom', 4290, 36],
                ['Kultivator ručni sa 3 zuba za cveće', 'Gardena', 'Čelik/Plastika', '30cm', false, 'kom', 950, 24],
                ['Lepezaste grabulje za lišće plastične široke', 'Gardena', 'Polikarbonat', '43cm', false, 'kom', 1290, 24],
                ['Kosa za travu kovana sa drškom (kosištem)', 'Villager', 'Kaljeni čelik/Drvo', '70cm', true, 'set', 3690, 12],
                ['Set za presađivanje cveća (lopatica, grabuljice, rukavice)', 'Gardena', 'Čelik/Plastika', '3 kom', true, 'set', 1990, 24],
            ],
            55 => [ // Motorne i električne mašine
                ['Motorna kosačica za travu samohodna 51cm 4.5KS', 'Villager', 'Čelik', '51cm 4.5KS', false, 'kom', 39990, 24],
                ['Električni trimer za travu 550W sa glavom na strunu', 'Bosch', 'Ojačana plastika', '550W 30cm', false, 'kom', 6890, 24],
                ['Električna lančana testera za drva 2000W 40cm', 'Bosch', 'Ojačana plastika/Čelik', '2000W 40cm', false, 'kom', 16490, 24],
                ['Motorni kultivator (freza) 5.5KS za baštu', 'Villager', 'Čelik/Liveno gvožđe', '5.5KS', false, 'kom', 46990, 24],
                ['Drobilica za granje električna 2500W', 'Einhell', 'Ojačana plastika/Čelik', '2500W 40mm', false, 'kom', 22990, 24],
                ['Struna za trimer četvrtasta ojačana 2.4mm 15m', 'Villager', 'Najlon', '2.4mm 15m', false, 'kom', 490, 0],
            ],
            56 => [ // Navodnjavanje
                ['Armirano baštensko crevo 1/2" 50m 3-slojno', 'Gardena', 'PVC', '1/2" 50m', false, 'kom', 6490, 24],
                ['Rastegljivo (fleksibilno) crevo za zalivanje do 22m sa pištoljem', 'Gardena', 'Lateks/Najlon', '22m', true, 'set', 3290, 12],
                ['Prskalica za travnjak rotirajuća sa 3 kraka', 'Gardena', 'Ojačana plastika', '3 kraka', false, 'kom', 1690, 24],
                ['Razdelnik (Y-račva) za slavinu 3/4" sa dva ventila', 'Gardena', 'Ojačana plastika', '3/4"', false, 'kom', 1390, 24],
                ['Priključak za slavinu 1/2" - 3/4" sa navojem', 'Gardena', 'Ojačana plastika', '1/2"-3/4"', false, 'kom', 390, 24],
                ['Kapaljke podesive za sistem kap po kap 20 kom', 'Villager', 'Polietilen', '0-40 l/h', false, 'pakovanje', 490, 0],
            ],
            57 => [ // Ograde i mreže
                ['Pletena žica za ogradu pocinkovana visina 1.2m (25m)', 'Villager', 'Pocinkovani čelik', '1.2x25m', false, 'pakovanje', 6990, 0],
                ['Plastificirana žica za ogradu zelena visina 1.5m (25m)', 'Villager', 'Čelik/PVC', '1.5x25m', false, 'pakovanje', 9490, 0],
                ['Panelna 3D ograda antracit siva 1.5x2.5m', 'Villager', 'Čelik/PVC', '1.5x2.5m', false, 'kom', 3490, 24],
                ['Spojnica (šelna) za panelnu ogradu sa šrafom antracit', 'Villager', 'Čelik/PVC', '60x40mm', false, 'kom', 180, 0],
                ['Zelena mreža za zaštitu od pogleda 95% 1.5x10m', 'Villager', 'Polietilen', '1.5x10m', false, 'pakovanje', 2890, 0],
                ['Baštenski ivičnjak plastični fleksibilni 10m sa klinovima', 'Gardena', 'Polietilen', '10m', true, 'set', 1990, 12],
            ],
            58 => [ // Baštenska kolica i oprema
                ['Baštenska kolica plastična 65L laka za travu i lišće', 'Gardena', 'Polipropilen', '65L', false, 'kom', 5990, 12],
                ['Kofa za branje voća plastična 12L sa ručkom', 'Beorol', 'PVC', '12L', false, 'kom', 390, 0],
                ['Ručna prskalica pod pritiskom 5L sa kaišem', 'Villager', 'Polietilen', '5L', false, 'kom', 2290, 12],
                ['Ručna prskalica za cveće 1.5L sa mesinganom diznom', 'Gardena', 'Polietilen', '1.5L', false, 'kom', 1190, 24],
                ['Vreća za baštenski otpad samostojeća 170L', 'Gardena', 'Polipropilen', '170L', false, 'kom', 980, 12],
                ['Cerada zaštitna vodootporna sa ringlicama 4x6m', 'Beorol', 'Polietilen', '4x6m', false, 'kom', 1690, 0],
            ],
            59 => [ // Zaštitne rukavice
                ['Radne rukavice pamučne sa tačkicama (guma na dlanu)', '3M', 'Pamuk/PVC', 'Vel. 9', false, 'par', 140, 0],
                ['Rukavice premazane nitrilom žute otporne na ulja', 'Wurth', 'Nitril/Pamuk', 'Vel. 10', false, 'par', 320, 0],
                ['Fine montažne rukavice PU premaz sive vel. 9', 'Wurth', 'Poliester/PU', 'Vel. 9', false, 'par', 260, 0],
                ['Baštenske rukavice sa ojačanjem za trnje', 'Gardena', 'Koža/Pamuk', 'Vel. 9', false, 'par', 980, 0],
                ['Gumene hemijske rukavice duge crne', 'Tigar', 'Lateks', 'Vel. 10', false, 'par', 490, 0],
                ['Rukavice za zavarivanje TIG od meke jareće kože', 'Villager', 'Koža', 'Vel. 10', false, 'par', 1190, 0],
            ],
            60 => [ // Zaštita glave, očiju i sluha
                ['Građevinski zaštitni šlem beli za inženjere', '3M', 'Polietilen', '54-62cm', false, 'kom', 980, 12],
                ['Zaštitni kačket sa plastičnim ojačanjem (bump cap)', 'Cerva', 'Pamuk/ABS', 'Univerzalna', false, 'kom', 1390, 12],
                ['Zaštitne naočare sa dioptrijom +1.5 providne', '3M', 'Polikarbonat', '+1.5', false, 'kom', 1290, 0],
                ['Zaštitni vizir providni od polikarbonata za brušenje', '3M', 'Polikarbonat', '200x300mm', false, 'kom', 1890, 12],
                ['Antifoni za montažu na zaštitni šlem 28dB', '3M', 'ABS/Pena', '28dB', false, 'par', 2490, 12],
                ['Čepići za uši jednokratni od pene 10 pari', '3M', 'Poliuretan', '37dB', false, 'pakovanje', 490, 0],
            ],
            61 => [ // Zaštita disajnih organa
                ['Respirator maska FFP1 protiv krupne prašine (5 kom)', '3M', 'Polipropilen', 'FFP1', false, 'pakovanje', 650, 0],
                ['Respirator maska FFP2 sa aktivnim ugljem (3 kom)', '3M', 'Polipropilen', 'FFP2', false, 'pakovanje', 1190, 0],
                ['Polumaska zaštitna serija 6200 komplet sa filterima A2P3', '3M', 'Silikon/Guma', 'Veličina M', true, 'set', 5890, 12],
                ['Filteri ABEK1 za kiseline i amonijak (par)', '3M', 'Aktivni ugalj', 'ABEK1', false, 'par', 2290, 0],
                ['Poklopac za predfilter 501 (par)', '3M', 'Polipropilen', 'Par', false, 'par', 450, 0],
                ['Hirurška zaštitna troslojna maska 50 kom', 'Beorol', 'Polipropilen', '50 kom', false, 'pakovanje', 490, 0],
            ],
            62 => [ // Radna odeća i obuća
                ['Duboke zaštitne cipele S3 sa kompozitnom kapom br. 42', 'Wurth', 'Koža/Kompozit', 'Br. 42', false, 'par', 7490, 12],
                ['Plitke zaštitne cipele S1P sa čeličnom kapom br. 44', 'Panda', 'Koža/Čelik', 'Br. 44', false, 'par', 4490, 12],
                ['Radni prsluk vatirani sa puno džepova teget XL', 'Cerva', 'Poliester/Pamuk', 'Vel. XL', false, 'kom', 3190, 0],
                ['Radni kombinezon jednodelni mehaničarski L', 'Cerva', 'Pamuk/Poliester', 'Vel. L', false, 'kom', 4290, 0],
                ['Vodootporna kabanica pončo žuta', 'Cerva', 'PVC', 'Univerzalna', false, 'kom', 790, 0],
                ['Radna majica polo pamučna teget L', 'Cerva', 'Pamuk', 'Vel. L', false, 'kom', 1290, 0],
            ],
            63 => [ // Merdevine i skele
                ['Aluminijumske kućne merdevine A-tip 4 gazišta', 'Krause', 'Aluminijum', '4 gazišta', false, 'kom', 4990, 36],
                ['Aluminijumske kućne merdevine A-tip 6 gazišta', 'Krause', 'Aluminijum', '6 gazišta', false, 'kom', 6890, 36],
                ['Dvostrane aluminijumske merdevine 2x6 gazišta', 'Krause', 'Aluminijum', '2x6 gazišta', false, 'kom', 9890, 36],
                ['Prislone aluminijumske merdevine 12 gazišta (3.5m)', 'Krause', 'Aluminijum', '3.5m', false, 'kom', 8490, 36],
                ['Trodelne merdevine 3x11 gazišta (do 7.5m)', 'Krause', 'Aluminijum', '3x11 gazišta', false, 'kom', 24990, 36],
                ['Pokretna aluminijumska skela radna visina 5m', 'Krause', 'Aluminijum', '5m', false, 'kom', 49990, 36],
            ],
            64 => [ // Auto kozmetika i oprema
                ['Motorno ulje 10W-40 polusintetičko 4L', 'Motul', 'Polusintetičko ulje', '4L', false, 'kom', 3490, 0],
                ['Šampon za pranje automobila sa voskom 1L', 'Motul', 'Hemija', '1L', false, 'kom', 790, 0],
                ['Sprej za kokpit tablu mat 400ml', 'Motul', 'Silikon/Hemija', '400ml', false, 'kom', 650, 0],
                ['Pametni punjač akumulatora 12V 4A digitalni', 'Einhell', 'Ojačana plastika', '12V 4A', false, 'kom', 4490, 24],
                ['Krstasti ključ za točkove 17/19/21/22mm', 'Unior', 'Hrom-vanadijum čelik', '17-22mm', false, 'kom', 1690, 24],
                ['Set obavezne auto opreme (trougao, prsluk, prva pomoć, uže)', 'Stanley', 'Razno', 'Set', true, 'set', 2890, 12],
            ],
            65 => [ // Točkići za nameštaj i transportna kolica
                ['Okretni točkić bez kočnice fi 50mm guma (nosivost 40kg)', 'Bane Sekulić', 'Čelik/Guma', '50mm', false, 'kom', 380, 12],
                ['Okretni točkić sa kočnicom fi 100mm plava guma (150kg)', 'Bane Sekulić', 'Čelik/Guma', '100mm', false, 'kom', 1190, 12],
                ['Dupli točkić za težak nameštaj fi 40mm sa pločicom', 'Blum', 'Najlon/Čelik', '40mm', false, 'kom', 240, 12],
                ['Sklopiva aluminijumska ručna kolica 90kg', 'Villager', 'Aluminijum', '90kg', false, 'kom', 5490, 24],
                ['Kolica za prevoz tereta uz stepenice (trokraki točak) 150kg', 'Villager', 'Čelik/Guma', '150kg', false, 'kom', 9890, 24],
                ['Gumeni odbojnik za vrata/zid samolepljivi 4 kom', 'Beorol', 'Guma', '40mm', false, 'pakovanje', 280, 0],
            ],
            66 => [ // Sredstva za čišćenje i odmašćivanje
                ['WD-40 Smart Straw sprej 250ml', 'WD-40', 'Ulje/Hemija', '250ml', false, 'kom', 650, 0],
                ['Kontakt sprej za elektroniku i prekidače 200ml', 'WD-40', 'Hemija', '200ml', false, 'kom', 790, 0],
                ['Odvrtač rđe (rost off) sa MoS2 400ml', 'Wurth', 'Ulje/Hemija', '400ml', false, 'kom', 690, 0],
                ['Silikonski sprej za gume i kedere 400ml', 'Wurth', 'Silikon', '400ml', false, 'kom', 650, 0],
                ['Sredstvo za pranje ruku za mehaničare pasta 500ml', 'Wurth', 'Pasta/Abraziv', '500ml', false, 'kom', 590, 0],
                ['Razređivač nitro za odmašćivanje i čišćenje 1L', 'Zvezda', 'Rastvarač', '1L', false, 'kom', 540, 0],
            ],
        ];

        $rowsToInsert = [];
        $counter = 1;

        foreach ($extraCatalog as $catId => $items) {
            $subcat = $subcategories[$catId] ?? null;
            if (!$subcat) {
                continue;
            }
            $imageUrl = $subcat->image_url ?? '';
            $catPrefix = strtoupper(substr(preg_replace('/[^a-zA-Z]/', '', $subcat->slug), 0, 3));

            foreach ($items as $item) {
                [$name, $brand, $material, $dimensions, $isSet, $unit, $price, $warranty] = $item;

                $sku = sprintf('EXT-%s-%02d-%03d', $catPrefix, $catId, $counter);
                $stock = ($counter % 14 === 0) ? 0 : rand(5, 160);

                $description = sprintf(
                    '%s (%s). Materijal: %s. Dimenzije: %s.',
                    $name,
                    $brand,
                    $material,
                    $dimensions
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

        // Remove any previous EXT- records if re-run, then insert fresh
        DB::table('proizvodi')->where('sku', 'like', 'EXT-%')->delete();

        foreach (array_chunk($rowsToInsert, 100) as $chunk) {
            DB::table('proizvodi')->insert($chunk);
        }

        if (Schema::hasTable('jedinica_mere')) {
            $this->call(PosSyncSeeder::class);
        }
    }
}
