<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Proizvodjac extends Model
{
    protected $table = 'proizvodjac';
    public $timestamps = false;

    protected $fillable = [
        'naziv',
        'zemlja',
    ];

    public function proizvodi(): HasMany
    {
        return $this->hasMany(Proizvod::class, 'proizvodjac_id');
    }
}
