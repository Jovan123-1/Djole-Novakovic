export type TipAdrese = 'dostava' | 'gradiliste';
export type TipKorisnika = 'fizicko_lice' | 'pravno_lice';
export type UlogaKorisnika = 'kupac' | 'radnik' | 'admin';
export type StatusPorudzbine = 'na_cekanju' | 'u_obradi' | 'poslato' | 'isporuceno' | 'otkazano';
export type NacinPlacanja = 'pouzece' | 'kartica' | 'virman';
export type OrderStatus = StatusPorudzbine;
export type PaymentMethod = NacinPlacanja;

export interface Korisnik {
    id: number;
    email: string;
    email_verified_at: string | null;
    user_type: TipKorisnika;
    role: UlogaKorisnika;
    first_name: string | null;
    last_name: string | null;
    phone: string | null;
    discount_percentage: number | string;
    is_approved_b2b: boolean;
    is_active: boolean;
    created_at: string | null;
    updated_at: string | null;
    adrese?: AdresaKorisnika[];
    podaci_o_firmi?: PodaciOFirmi | null;
}

export interface PodaciOFirmi {
    user_id: number;
    company_name: string;
    pib: string;
    mb: string;
    legal_address: string;
    city: string;
    postal_code: string;
}

export interface AdresaKorisnika {
    id: number;
    user_id: number;
    address_type: TipAdrese;
    recipient_name: string;
    street: string;
    number: number;
    city: string;
    postal_code: string;
    country: string;
    is_default: number;
    created_at: string | null;
}

export interface IstorijaLozinki {
    id: number;
    korisnik_id: number;
    lozinka: string;
    created_at: string | null;
}

export interface Gost {
    id: number;
    guest_token: string;
    first_name: string | null;
    last_name: string | null;
    email: string | null;
    phone: string | null;
    street_and_num: string | null;
    city: string | null;
    postal_code: string | null;
    country: string | null;
    created_at: string | null;
}

export interface Kategorija {
    id: number;
    parent_id: number | null;
    name: string;
    slug: string;
    image_url: string | null;
    is_active: boolean;
    redosled: number;
    parent?: Kategorija | null;
    children?: Kategorija[];
}

export interface JedinicaMere {
    id: number;
    oznaka: string;
    naziv: string;
    decimalna: boolean;
}

export interface PoreskaStopa {
    id: number;
    oznaka: string;
    stopa: number | string;
    naziv: string;
}

export interface Proizvodjac {
    id: number;
    naziv: string;
    zemlja: string | null;
}

export interface Dobavljac {
    id: number;
    naziv: string;
    pib: string | null;
    maticni_br: string | null;
    adresa: string | null;
    mesto: string | null;
    telefon: string | null;
    email: string | null;
    aktivan: boolean;
}

export interface Magacin {
    id: number;
    naziv: string;
    tip: string;
}

export interface Proizvod {
    id: number;
    category_id: number | null;
    sku: string;
    kataloski_broj: string | null;
    name: string;
    kratak_naziv: string | null;
    brand: string | null;
    proizvodjac_id: number | null;
    dobavljac_id: number | null;
    material: string | null;
    dimensions: string | null;
    is_set: boolean;
    description: string | null;
    price: number | string;
    nabavna_cena: number | string | null;
    marza_procenat: number | string | null;
    vpc: number | string | null;
    valuta: string;
    stock_quantity: number | string;
    min_zaliha: number | string | null;
    max_zaliha: number | string | null;
    lokacija: string | null;
    tezina_kg: number | string | null;
    na_vagu: boolean;
    usluga: boolean;
    unit: string | null;
    jm_id: number | null;
    pakovanje_kol: number | string | null;
    pakovanje_jm_id: number | null;
    poreska_stopa_id: number | null;
    warranty_months: number | null;
    image_url: string | null;
    is_active: boolean;
    created_at: string | null;
    updated_at: string | null;
    kategorija?: Kategorija | null;
    proizvodjac?: Proizvodjac | null;
    dobavljac?: Dobavljac | null;
    jedinica_mere?: JedinicaMere | null;
    pakovanje_jm?: JedinicaMere | null;
    poreska_stopa?: PoreskaStopa | null;
    slike?: SlikaProizvoda[];
    barkodovi?: ArtikalBarkod[];
    atributi?: ProizvodAtribut[];
    atributi_proizvoda?: AtributProizvoda[];
    zalihe?: Zaliha[];
    istorija_cena?: ArtikalCenaIstorija[];
}

export interface FilterOptions {
    proizvodjaci: Proizvodjac[];
    minCena: number;
    maxCena: number;
}

export interface ActiveFilters {
    q?: string;
    proizvodjac?: string[];
    cena_od?: string;
    cena_do?: string;
    na_stanju?: boolean | string | number;
    sort?: string;
}

export interface ProductFiltersProps {
    slug: string;
    isb2b: boolean
    options: FilterOptions;
    initialFilters: ActiveFilters;
}

export interface SlikaProizvoda {
    id: number;
    product_id: number;
    image_path: string;
    is_primary: boolean;
    sort_order: number;
}

export interface ArtikalBarkod {
    id: number;
    artikal_id: number;
    barkod: string;
    glavni: boolean;
    kolicina: number | string;
}

export interface ArtikalCenaIstorija {
    id: number;
    artikal_id: number;
    nabavna_cena: number | string | null;
    vpc: number | string | null;
    mpc: number | string | null;
    vazi_od: string;
    vazi_do: string | null;
}

export interface Zaliha {
    artikal_id: number;
    magacin_id: number;
    kolicina: number | string;
    rezervisano: number | string;
    magacin?: Magacin;
}

export interface Atribut {
    id: number;
    category_id: number;
    name: string;
    slug: string;
}

export interface ProizvodAtribut {
    id: number;
    product_id: number;
    attribute_id: number;
    value: string;
    atribut?: Atribut;
}

export interface AtributProizvoda {
    id: number;
    product_id: number;
    attribute_name: string;
    attribute_value: string;
}

export interface StavkaKorpe {
    id: number;
    user_id: number | null;
    gost_id: number | null;
    product_id: number;
    quantity: number | string;
    created_at: string | null;
    proizvod?: Proizvod;
}

export interface ListaZelja {
    id: number;
    user_id: number | null;
    gost_id: number | null;
    product_id: number;
    created_at: string | null;
    proizvod?: Proizvod;
}

export interface Porudzbina {
    id: number;
    user_id: number | null;
    gost_id: number | null;
    shipping_address_id: number | null;
    status: StatusPorudzbine;
    payment_method: NacinPlacanja;
    total_amount: number | string;
    notes: string | null;
    created_at: string | null;
    korisnik?: Korisnik | null;
    gost?: Gost | null;
    adresa?: AdresaKorisnika | null;
    adresa_dostave?: AdresaKorisnika | null;
    stavke?: StavkaPorudzbine[];
    faktura?: Faktura | null;
}

export interface StavkaPorudzbine {
    id: number;
    order_id: number;
    product_id: number;
    quantity: number | string;
    unit_price: number | string;
    discount_applied: number | string;
    total_price: number | string;
    proizvod?: Proizvod;
}

export interface Faktura {
    id: number;
    order_id: number;
    invoice_number: string;
    issued_at: string | null;
    due_date: string | null;
    pdf_path: string | null;
}

export interface Product {
    id: number;
    category_id: number;
    sku: string;
    kataloski_broj?: string | null;
    name: string;
    kratak_naziv?: string | null;
    brand: string | null;
    proizvodjac_id?: number | null;
    dobavljac_id?: number | null;
    material: string | null;
    dimensions: string | null;
    is_set: boolean;
    description: string | null;
    price: number;
    nabavna_cena?: number;
    marza_procenat?: number | null;
    vpc?: number;
    valuta?: string;
    unit: string;
    jm_id?: number;
    pakovanje_kol?: number;
    pakovanje_jm_id?: number | null;
    poreska_stopa_id?: number;
    warranty_months: number;
    image_url: string;
    stock_quantity: number;
    min_zaliha?: number;
    max_zaliha?: number | null;
    lokacija?: string | null;
    tezina_kg?: number | null;
    na_vagu?: boolean;
    usluga?: boolean;
    is_active: boolean;
    jedinica_mere?: JedinicaMere | null;
    poreska_stopa?: PoreskaStopa | null;
    proizvodjac?: Proizvodjac | null;
    glavni_barkod?: ArtikalBarkod | null;
}

export interface ProductProps {
    subcategory?: Kategorija;
    products: Product[];
}

export interface ICartItem {
    id: number;
    user_id?: number;
    gost_id?: number;
    quantity: number;
    product: Product;
}

export interface IWishItem {
    id: number;
    user_id?: number;
    gost_id?: number;
    product: Product;
}

export interface PodesavanjaObavestenja {
    user_id: number;
    order_updates: boolean;
    promotions: boolean;
    newsletter: boolean;
    b2b_invoices: boolean;
    wishlist_alerts: boolean;
    updated_at?: string | null;
}