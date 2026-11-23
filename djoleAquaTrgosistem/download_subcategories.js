const https = require('https');
const fs = require('fs');
const path = require('path');

const subcategories = [
    { id: 11, slug: "kljucevi-i-gedore", photo: "photo-1581085271555-d32ebe05933a" },
    { id: 12, slug: "odvijaci-i-bitovi", photo: "photo-1524224313114-ebd9c49dde82" },
    { id: 13, slug: "klesta", photo: "photo-1588311082740-88c1b480d72d" },
    { id: 14, slug: "cekici-sekire-i-poluge", photo: "photo-1528918029941-0e3a62e408e3" },
    { id: 15, slug: "merni-alati", photo: "photo-1589153954867-750a783cce22" },
    { id: 16, slug: "alati-za-secenje-i-obradu", photo: "photo-1502068713670-5acaa8128a4f" },
    { id: 17, slug: "zidarski-i-molerski-alati", photo: "photo-1589939705384-5185137a7f0f" },
    { id: 18, slug: "koferi-torbe-i-organizatori-za-alat", photo: "photo-1585569695919-db237e7cc455" },
    { id: 19, slug: "busilice-i-odvijaci", photo: "photo-1504148455328-c376907d081c" },
    { id: 20, slug: "brusilice", photo: "photo-1530939027401-cca9976c77f7" },
    { id: 21, slug: "testere", photo: "photo-1572981779307-38b8cabb2407" },
    { id: 22, slug: "hameri-i-stemalice", photo: "photo-1581092160607-ee22621dd758" },
    { id: 23, slug: "alati-za-zavarivanje-i-lemljenje", photo: "photo-1526634140919-468dc3ae3870" },
    { id: 24, slug: "kompresori-i-pneumatski-alati", photo: "photo-1655165312002-9d781ad4046e" },
    { id: 25, slug: "pribor-i-potrosni-materijal-za-alate", photo: "photo-1529255848089-c4e456d166e0" },
    { id: 26, slug: "vijci-srafovi", photo: "photo-1586864387967-d02ef85d93e8" },
    { id: 27, slug: "tiplovi-i-ankeri", photo: "photo-1710129084868-9ff5127b7e6e" },
    { id: 28, slug: "navrtke-i-podloske", photo: "photo-1581244277943-fe4a9c777189" },
    { id: 29, slug: "ekseri-i-zakovice", photo: "photo-1438703025185-2954c4c6baee" },
    { id: 30, slug: "selne-obujmice-i-stezaci", photo: "photo-1513467535987-fd81bc7d62f8" },
    { id: 31, slug: "lanci-sajle-i-prateci-pribor", photo: "photo-1533090161767-e6ffed986c88" },
    { id: 32, slug: "brave-i-cilindri", photo: "photo-1582139329536-e7284fece509" },
    { id: 33, slug: "kvake-rucice-i-kugle", photo: "photo-1632298095711-d546888879ee" },
    { id: 34, slug: "sarke", photo: "photo-1485379091202-c6642edfaaba" },
    { id: 35, slug: "okovi-za-namestaj-i-stolariju", photo: "photo-1538688525198-9b88f6f53126" },
    { id: 36, slug: "okovi-za-kapije-i-ograde", photo: "photo-1573494768808-e9c626c221fc" },
    { id: 37, slug: "postanski-sanducici-kucni-brojevi-i-sefovi", photo: "photo-1584438784894-089d6a62b8fa" },
    { id: 38, slug: "lepkovi-silikoni-i-pur-pene", photo: "photo-1589939705384-5185137a7f0f" },
    { id: 39, slug: "boje-lakovi-i-premazi", photo: "photo-1599619585752-c3edb42a414c" },
    { id: 40, slug: "hidroizolacija-i-termoizolacija", photo: "photo-1504307651254-35680f356dfd" },
    { id: 41, slug: "gips-cement-lepkovi-i-mase-za-fugovanje", photo: "photo-1590381105924-c72589b9ef3f" },
    { id: 42, slug: "gradjevinske-folije-mreze-i-trake", photo: "photo-1513467535987-fd81bc7d62f8" },
    { id: 43, slug: "cevi-i-fitinzi", photo: "photo-1542013936693-884638332954" },
    { id: 44, slug: "ventili-i-slavine", photo: "photo-1521207418485-99c705420785" },
    { id: 45, slug: "sifoni-creva-i-odvodni-elementi", photo: "photo-1584622650111-993a426fbf0a" },
    { id: 46, slug: "pumpe-za-vodu-i-hidrofori", photo: "photo-1517646287270-a5a9ca602e5c" },
    { id: 47, slug: "materijal-za-zaptivanje", photo: "photo-1607604276583-eef5d076aa5f" },
    { id: 48, slug: "kablovi-i-provodnici", photo: "photo-1558346490-a72e53ae2d4f" },
    { id: 49, slug: "prekidaci-uticnice-i-produzni-kablovi", photo: "photo-1550985543-f47f38aeee65" },
    { id: 50, slug: "osiguraci-i-razvodne-table", photo: "photo-1544724569-5f546fd6f2b5" },
    { id: 51, slug: "instalacione-cevi-i-kanalice", photo: "photo-1541888946425-d0fbb186c5f7" },
    { id: 52, slug: "rasveta", photo: "photo-1557199076-1fdfb2e5583c" },
    { id: 53, slug: "izolir-trake-kleme-i-vezice", photo: "photo-1563245372-f21724e3856d" },
    { id: 54, slug: "rucni-bastenski-alat", photo: "photo-1416879595882-3373a0480b5b" },
    { id: 55, slug: "motorne-i-elektricne-masine", photo: "photo-1592417817098-8f3d6ef22d86" },
    { id: 56, slug: "navodnjavanje", photo: "photo-1563514227147-6d2ff665a6a0" },
    { id: 57, slug: "ograde-i-mreze", photo: "photo-1519641471654-76ce0107ad1b" },
    { id: 58, slug: "bastenska-kolica-i-oprema", photo: "photo-1589923188900-85dae523342b" },
    { id: 59, slug: "zastitne-rukavice", photo: "photo-1584634731339-252c581abfc5" },
    { id: 60, slug: "zastita-glave-ociju-i-sluha", photo: "photo-1581094480465-4e6c25fb4a52" },
    { id: 61, slug: "zastita-disajnih-organa", photo: "photo-1584634731339-252c581abfc5" },
    { id: 62, slug: "radna-odeca-i-obuca", photo: "photo-1542291026-7eec264c27ff" },
    { id: 63, slug: "merdevine-i-skele", photo: "photo-1635082627989-dcd12a107364" },
    { id: 64, slug: "auto-kozmetika-i-oprema", photo: "photo-1520340356584-f9917d1eea6f" },
    { id: 65, slug: "tockici-za-namestaj-i-transportna-kolica", photo: "photo-1567725925717-c97179625db9" },
    { id: 66, slug: "sredstva-za-ciscenje-i-odmascivanje", photo: "photo-1585421514738-01798e348b17" }
];

const targetDir1 = path.join(__dirname, 'public', 'images', 'podkategorije');
const targetDir2 = path.join(__dirname, 'public', 'images', 'pod kategorije');

if (!fs.existsSync(targetDir1)) fs.mkdirSync(targetDir1, { recursive: true });
if (!fs.existsSync(targetDir2)) fs.mkdirSync(targetDir2, { recursive: true });

const fallbackPhoto = "photo-1581244277943-fe4a9c777189";

function downloadImage(photoId, destPath) {
    return new Promise((resolve, reject) => {
        const url = `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=400&h=300&q=80&fm=png`;
        https.get(url, (res) => {
            if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
                https.get(res.headers.location, (redirectRes) => {
                    if (redirectRes.statusCode === 200) {
                        const stream = fs.createWriteStream(destPath);
                        redirectRes.pipe(stream);
                        stream.on('finish', () => resolve(true));
                    } else {
                        reject(new Error(`Redirect status ${redirectRes.statusCode}`));
                    }
                }).on('error', reject);
            } else if (res.statusCode === 200) {
                const stream = fs.createWriteStream(destPath);
                res.pipe(stream);
                stream.on('finish', () => resolve(true));
            } else {
                reject(new Error(`Status ${res.statusCode}`));
            }
        }).on('error', reject);
    });
}

async function processSubcategories() {
    console.log(`Starting download of ${subcategories.length} subcategory images...`);
    let count = 0;
    for (const item of subcategories) {
        const filename = `${item.slug}.png`;
        const dest1 = path.join(targetDir1, filename);
        const dest2 = path.join(targetDir2, filename);

        try {
            await downloadImage(item.photo, dest1);
        } catch (err) {
            console.log(`Fallback for ${item.slug}: ${err.message}`);
            try {
                await downloadImage(fallbackPhoto, dest1);
            } catch (err2) {
                console.error(`Fatal for ${item.slug}: ${err2.message}`);
            }
        }

        if (fs.existsSync(dest1)) {
            fs.copyFileSync(dest1, dest2);
            count++;
            console.log(`[${count}/${subcategories.length}] Saved: ${filename}`);
        }
    }
    console.log(`DONE: Downloaded and saved ${count} images into both folders!`);
}

processSubcategories();
