<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Dobavljac extends Model
{
    protected $table = 'dobavljac';
    public $timestamps = false;

    protected $fillable = [
        'naziv',
        'pib',
        'maticni_br',
        'adresa',
        'mesto',
        'telefon',
        'email',
        'aktivan',
    ];

    protected $casts = [
        'aktivan' => 'boolean',
    ];

    public function proizvodi(): HasMany
    {
        return $this->hasMany(Proizvod::class, 'dobavljac_id');
    }
}
