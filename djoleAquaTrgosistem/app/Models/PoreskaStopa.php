<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class PoreskaStopa extends Model
{
    protected $table = 'poreska_stopa';
    public $timestamps = false;

    protected $fillable = [
        'oznaka',
        'stopa',
        'naziv',
    ];

    protected $casts = [
        'stopa' => 'float',
    ];

    public function proizvodi(): HasMany
    {
        return $this->hasMany(Proizvod::class, 'poreska_stopa_id');
    }
}
