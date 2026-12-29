<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;

class Proizvod extends Model
{
    protected $table = 'proizvodi';
    public $timestamps = true;

    protected $fillable = [
        'category_id',
        'sku',
        'kataloski_broj',
        'name',
        'kratak_naziv',
        'brand',
        'proizvodjac_id',
        'dobavljac_id',
        'material',
        'dimensions',
        'is_set',
        'description',
        'price',
        'nabavna_cena',
        'marza_procenat',
        'vpc',
        'valuta',
        'stock_quantity',
        'min_zaliha',
        'max_zaliha',
        'lokacija',
        'tezina_kg',
        'na_vagu',
        'usluga',
        'unit',
        'jm_id',
        'pakovanje_kol',
        'pakovanje_jm_id',
        'poreska_stopa_id',
        'warranty_months',
        'image_url',
        'is_active',
    ];

    protected $casts = [
        'category_id' => 'integer',
        'proizvodjac_id' => 'integer',
        'dobavljac_id' => 'integer',
        'jm_id' => 'integer',
        'pakovanje_jm_id' => 'integer',
        'poreska_stopa_id' => 'integer',
        'is_set' => 'boolean',
        'price' => 'float',
        'nabavna_cena' => 'float',
        'marza_procenat' => 'float',
        'vpc' => 'float',
        'pakovanje_kol' => 'float',
        'stock_quantity' => 'float',
        'min_zaliha' => 'float',
        'max_zaliha' => 'float',
        'tezina_kg' => 'float',
        'na_vagu' => 'boolean',
        'usluga' => 'boolean',
        'warranty_months' => 'integer',
        'is_active' => 'boolean',
    ];

    public function kategorija(): BelongsTo
    {
        return $this->belongsTo(Kategorija::class, 'category_id');
    }

    public function proizvodjac(): BelongsTo
    {
        return $this->belongsTo(Proizvodjac::class, 'proizvodjac_id');
    }

    public function dobavljac(): BelongsTo
    {
        return $this->belongsTo(Dobavljac::class, 'dobavljac_id');
    }

    public function jedinicaMere(): BelongsTo
    {
        return $this->belongsTo(JedinicaMere::class, 'jm_id');
    }

    public function pakovanjeJedinicaMere(): BelongsTo
    {
        return $this->belongsTo(JedinicaMere::class, 'pakovanje_jm_id');
    }

    public function poreskaStopa(): BelongsTo
    {
        return $this->belongsTo(PoreskaStopa::class, 'poreska_stopa_id');
    }

    public function barkodovi(): HasMany
    {
        return $this->hasMany(ArtikalBarkod::class, 'artikal_id');
    }

    public function glavniBarkod(): HasOne
    {
        return $this->hasOne(ArtikalBarkod::class, 'artikal_id')->where('glavni', true);
    }

    public function zalihe(): HasMany
    {
        return $this->hasMany(Zaliha::class, 'artikal_id');
    }

    public function cenaIstorija(): HasMany
    {
        return $this->hasMany(ArtikalCenaIstorija::class, 'artikal_id');
    }

}
