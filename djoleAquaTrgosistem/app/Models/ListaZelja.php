<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use App\Models\Proizvod;
use App\Models\Korisnici;

class ListaZelja extends Model
{
    protected $table = 'lista_zelja';
    public $timestamps = false;
    protected $fillable = [
        'user_id',
        'gost_id',
        'product_id',
    ];
    protected $casts = [
        'user_id' => 'integer',
        'gost_id' => 'integer',
        'product_id' => 'integer'
    ];

    public function product(): BelongsTo
    {
        return $this->belongsTo(Proizvod::class, 'product_id');
    }

    public function korisnik(): BelongsTo
    {
        return $this->belongsTo(Korisnici::class, 'user_id');
    }

    public function gost(): BelongsTo
    {
        return $this->belongsTo(Gosti::class, 'gost_id');
    }
}
