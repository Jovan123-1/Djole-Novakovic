<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PodesavanjaObavestenja extends Model
{
    protected $table = 'podesavanja_obavestenja';
    protected $primaryKey = 'user_id';
    public $incrementing = false;
    public $timestamps = false;

    protected $fillable = [
        'user_id',
        'order_updates',
        'promotions',
        'newsletter',
        'b2b_invoices',
        'wishlist_alerts',
    ];

    protected $attributes = [
        'order_updates' => true,
        'promotions' => true,
        'newsletter' => false,
        'b2b_invoices' => true,
        'wishlist_alerts' => true,
    ];

    protected $casts = [
        'user_id' => 'integer',
        'order_updates' => 'boolean',
        'promotions' => 'boolean',
        'newsletter' => 'boolean',
        'b2b_invoices' => 'boolean',
        'wishlist_alerts' => 'boolean',
    ];

    public function korisnik(): BelongsTo
    {
        return $this->belongsTo(Korisnici::class, 'user_id');
    }
}
