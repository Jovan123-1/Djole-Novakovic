<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ArtikalBarkod extends Model
{
    protected $table = 'artikal_barkod';
    public $timestamps = false;

    protected $fillable = [
        'artikal_id',
        'barkod',
        'glavni',
        'kolicina',
    ];

    protected $casts = [
        'artikal_id' => 'integer',
        'glavni' => 'boolean',
        'kolicina' => 'float',
    ];

    public function artikal(): BelongsTo
    {
        return $this->belongsTo(Proizvod::class, 'artikal_id');
    }
}
