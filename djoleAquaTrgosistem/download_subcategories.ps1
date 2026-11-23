Add-Type -AssemblyName System.Drawing

$subcategories = @(
    @{ id = 11; slug = "kljucevi-i-gedore"; url = "https://images.unsplash.com/photo-1581085271555-d32ebe05933a" },
    @{ id = 12; slug = "odvijaci-i-bitovi"; url = "https://images.unsplash.com/photo-1524224313114-ebd9c49dde82" },
    @{ id = 13; slug = "klesta"; url = "https://images.unsplash.com/photo-1588311082740-88c1b480d72d" },
    @{ id = 14; slug = "cekici-sekire-i-poluge"; url = "https://images.unsplash.com/photo-1528918029941-0e3a62e408e3" },
    @{ id = 15; slug = "merni-alati"; url = "https://images.unsplash.com/photo-1589153954867-750a783cce22" },
    @{ id = 16; slug = "alati-za-secenje-i-obradu"; url = "https://images.unsplash.com/photo-1502068713670-5acaa8128a4f" },
    @{ id = 17; slug = "zidarski-i-molerski-alati"; url = "https://images.unsplash.com/photo-1589939705384-5185137a7f0f" },
    @{ id = 18; slug = "koferi-torbe-i-organizatori-za-alat"; url = "https://images.unsplash.com/photo-1585569695919-db237e7cc455" },
    @{ id = 19; slug = "busilice-i-odvijaci"; url = "https://images.unsplash.com/photo-1504148455328-c376907d081c" },
    @{ id = 20; slug = "brusilice"; url = "https://images.unsplash.com/photo-1530939027401-cca9976c77f7" },
    @{ id = 21; slug = "testere"; url = "https://images.unsplash.com/photo-1572981779307-38b8cabb2407" },
    @{ id = 22; slug = "hameri-i-stemalice"; url = "https://images.unsplash.com/photo-1581092160607-ee22621dd758" },
    @{ id = 23; slug = "alati-za-zavarivanje-i-lemljenje"; url = "https://images.unsplash.com/photo-1526634140919-468dc3ae3870" },
    @{ id = 24; slug = "kompresori-i-pneumatski-alati"; url = "https://images.unsplash.com/photo-1655165312002-9d781ad4046e" },
    @{ id = 25; slug = "pribor-i-potrosni-materijal-za-alate"; url = "https://images.unsplash.com/photo-1529255848089-c4e456d166e0" },
    @{ id = 26; slug = "vijci-srafovi"; url = "https://images.unsplash.com/photo-1586864387967-d02ef85d93e8" },
    @{ id = 27; slug = "tiplovi-i-ankeri"; url = "https://images.unsplash.com/photo-1710129084868-9ff5127b7e6e" },
    @{ id = 28; slug = "navrtke-i-podloske"; url = "https://images.unsplash.com/photo-1581244277943-fe4a9c777189" },
    @{ id = 29; slug = "ekseri-i-zakovice"; url = "https://images.unsplash.com/photo-1438703025185-2954c4c6baee" },
    @{ id = 30; slug = "selne-obujmice-i-stezaci"; url = "https://images.unsplash.com/photo-1513467535987-fd81bc7d62f8" },
    @{ id = 31; slug = "lanci-sajle-i-prateci-pribor"; url = "https://images.unsplash.com/photo-1533090161767-e6ffed986c88" },
    @{ id = 32; slug = "brave-i-cilindri"; url = "https://images.unsplash.com/photo-1582139329536-e7284fece509" },
    @{ id = 33; slug = "kvake-rucice-i-kugle"; url = "https://images.unsplash.com/photo-1632298095711-d546888879ee" },
    @{ id = 34; slug = "sarke"; url = "https://images.unsplash.com/photo-1485379091202-c6642edfaaba" },
    @{ id = 35; slug = "okovi-za-namestaj-i-stolariju"; url = "https://images.unsplash.com/photo-1538688525198-9b88f6f53126" },
    @{ id = 36; slug = "okovi-za-kapije-i-ograde"; url = "https://images.unsplash.com/photo-1573494768808-e9c626c221fc" },
    @{ id = 37; slug = "postanski-sanducici-kucni-brojevi-i-sefovi"; url = "https://images.unsplash.com/photo-1584438784894-089d6a62b8fa" },
    @{ id = 38; slug = "lepkovi-silikoni-i-pur-pene"; url = "https://images.unsplash.com/photo-1589939705384-5185137a7f0f" },
    @{ id = 39; slug = "boje-lakovi-i-premazi"; url = "https://images.unsplash.com/photo-1599619585752-c3edb42a414c" },
    @{ id = 40; slug = "hidroizolacija-i-termoizolacija"; url = "https://images.unsplash.com/photo-1504307651254-35680f356dfd" },
    @{ id = 41; slug = "gips-cement-lepkovi-i-mase-za-fugovanje"; url = "https://images.unsplash.com/photo-1590381105924-c72589b9ef3f" },
    @{ id = 42; slug = "gradjevinske-folije-mreze-i-trake"; url = "https://images.unsplash.com/photo-1513467535987-fd81bc7d62f8" },
    @{ id = 43; slug = "cevi-i-fitinzi"; url = "https://images.unsplash.com/photo-1542013936693-884638332954" },
    @{ id = 44; slug = "ventili-i-slavine"; url = "https://images.unsplash.com/photo-1521207418485-99c705420785" },
    @{ id = 45; slug = "sifoni-creva-i-odvodni-elementi"; url = "https://images.unsplash.com/photo-1584622650111-993a426fbf0a" },
    @{ id = 46; slug = "pumpe-za-vodu-i-hidrofori"; url = "https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c" },
    @{ id = 47; slug = "materijal-za-zaptivanje"; url = "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f" },
    @{ id = 48; slug = "kablovi-i-provodnici"; url = "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f" },
    @{ id = 49; slug = "prekidaci-uticnice-i-produzni-kablovi"; url = "https://images.unsplash.com/photo-1550985543-f47f38aeee65" },
    @{ id = 50; slug = "osiguraci-i-razvodne-table"; url = "https://images.unsplash.com/photo-1544724569-5f546fd6f2b5" },
    @{ id = 51; slug = "instalacione-cevi-i-kanalice"; url = "https://images.unsplash.com/photo-1541888946425-d0fbb186c5f7" },
    @{ id = 52; slug = "rasveta"; url = "https://images.unsplash.com/photo-1557199076-1fdfb2e5583c" },
    @{ id = 53; slug = "izolir-trake-kleme-i-vezice"; url = "https://images.unsplash.com/photo-1563245372-f21724e3856d" },
    @{ id = 54; slug = "rucni-bastenski-alat"; url = "https://images.unsplash.com/photo-1416879595882-3373a0480b5b" },
    @{ id = 55; slug = "motorne-i-elektricne-masine"; url = "https://images.unsplash.com/photo-1592417817098-8f3d6ef22d86" },
    @{ id = 56; slug = "navodnjavanje"; url = "https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0" },
    @{ id = 57; slug = "ograde-i-mreze"; url = "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b" },
    @{ id = 58; slug = "bastenska-kolica-i-oprema"; url = "https://images.unsplash.com/photo-1589923188900-85dae523342b" },
    @{ id = 59; slug = "zastitne-rukavice"; url = "https://images.unsplash.com/photo-1584634731339-252c581abfc5" },
    @{ id = 60; slug = "zastita-glave-ociju-i-sluha"; url = "https://images.unsplash.com/photo-1581094480465-4e6c25fb4a52" },
    @{ id = 61; slug = "zastita-disajnih-organa"; url = "https://images.unsplash.com/photo-1584634731339-252c581abfc5" },
    @{ id = 62; slug = "radna-odeca-i-obuca"; url = "https://images.unsplash.com/photo-1542291026-7eec264c27ff" },
    @{ id = 63; slug = "merdevine-i-skele"; url = "https://images.unsplash.com/photo-1635082627989-dcd12a107364" },
    @{ id = 64; slug = "auto-kozmetika-i-oprema"; url = "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f" },
    @{ id = 65; slug = "tockici-za-namestaj-i-transportna-kolica"; url = "https://images.unsplash.com/photo-1567725925717-c97179625db9" },
    @{ id = 66; slug = "sredstva-za-ciscenje-i-odmascivanje"; url = "https://images.unsplash.com/photo-1585421514738-01798e348b17" }
)

$targetDir1 = "C:\xampp\htdocs\Djole Aqua\djoleAquaTrgosistem\public\images\podkategorije"
$targetDir2 = "C:\xampp\htdocs\Djole Aqua\djoleAquaTrgosistem\public\images\pod kategorije"

if (!(Test-Path $targetDir1)) { New-Item -ItemType Directory -Force -Path $targetDir1 | Out-Null }
if (!(Test-Path $targetDir2)) { New-Item -ItemType Directory -Force -Path $targetDir2 | Out-Null }

$fallbackUrl = "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&w=400&h=300&q=80"

$results = @()

foreach ($item in $subcategories) {
    $fileName = "$($item.slug).png"
    $pngPath1 = Join-Path $targetDir1 $fileName
    $pngPath2 = Join-Path $targetDir2 $fileName
    $tempJpg = Join-Path $targetDir1 ("temp_" + $fileName + ".jpg")
    
    $fetchUrl = "$($item.url)?auto=format&fit=crop&w=400&h=300&q=80"
    
    $downloaded = $false
    try {
        Invoke-WebRequest -Uri $fetchUrl -OutFile $tempJpg -TimeoutSec 10 -ErrorAction Stop
        $downloaded = $true
    } catch {
        try {
            Invoke-WebRequest -Uri $fallbackUrl -OutFile $tempJpg -TimeoutSec 10 -ErrorAction Stop
            $downloaded = $true
        } catch {
            Write-Host "Failed to download $fileName"
        }
    }
    
    if ($downloaded -and (Test-Path $tempJpg)) {
        try {
            $img = [System.Drawing.Image]::FromFile($tempJpg)
            $img.Save($pngPath1, [System.Drawing.Imaging.ImageFormat]::Png)
            $img.Dispose()
            Copy-Item $pngPath1 $pngPath2 -Force
            Remove-Item $tempJpg -Force
            $results += [PSCustomObject]@{
                ID = $item.id
                Slug = $item.slug
                File = $fileName
                Status = "OK"
            }
            Write-Host "Processed: $($item.id) - $fileName"
        } catch {
            Write-Host "Error converting ${fileName}: $_"
        }
    }
}

Write-Host "Total processed: $($results.Count)"
