<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
class Porudzbine extends Model
{
    protected $table = 'porudzbine';
    public $timestamps = false;
    protected $fillable = [
        'user_id',
        'gost_id',
        'shipping_address_id',
        'status',
        'payment_method',
        'total_amount',
        'notes',
        'created_at',
    ];

    protected $casts = [
        'id' => 'integer',
        'user_id' => 'integer',
        'gost_id' => 'integer',
        'shipping_address_id' => 'integer',
        'status' => 'string',
        'payment_method' => 'string',
        'total_amount' => 'float',
        'notes' => 'string',
        'created_at' => 'datetime',
    ];

    public function korisnik(): BelongsTo
    {
        return $this->belongsTo(Korisnici::class, 'user_id');
    }
    public function gost(): BelongsTo
    {
        return $this->belongsTo(Gosti::class, 'gost_id');
    }
    public function adresa(): BelongsTo
    {
        return $this->belongsTo(Adrese::class, 'shipping_address_id');
    }
    public function stavke(): HasMany
    {
        return $this->hasMany(StavkePorudzbine::class, 'order_id');
    }

    public function faktura(): HasOne
    {
        return $this->hasOne(Fakture::class, 'order_id');
    }

}
