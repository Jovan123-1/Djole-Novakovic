<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ArtikalCenaIstorija extends Model
{
    protected $table = 'artikal_cena_istorija';
    public $timestamps = false;

    protected $fillable = [
        'artikal_id',
        'nabavna_cena',
        'vpc',
        'mpc',
        'vazi_od',
        'vazi_do',
    ];

    protected $casts = [
        'artikal_id' => 'integer',
        'nabavna_cena' => 'float',
        'vpc' => 'float',
        'mpc' => 'float',
        'vazi_od' => 'datetime',
        'vazi_do' => 'datetime',
    ];

    public function artikal(): BelongsTo
    {
        return $this->belongsTo(Proizvod::class, 'artikal_id');
    }
}
