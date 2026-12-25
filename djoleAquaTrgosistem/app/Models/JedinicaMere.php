<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class JedinicaMere extends Model
{
    protected $table = 'jedinica_mere';
    public $timestamps = false;

    protected $fillable = [
        'oznaka',
        'naziv',
        'decimalna',
    ];

    protected $casts = [
        'decimalna' => 'boolean',
    ];

    public function proizvodi(): HasMany
    {
        return $this->hasMany(Proizvod::class, 'jm_id');
    }
}
