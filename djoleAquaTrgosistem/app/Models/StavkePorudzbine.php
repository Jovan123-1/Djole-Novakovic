<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class StavkePorudzbine extends Model
{
    protected $table = 'stavke_porudzbine';
    public $timestamps = false;

    protected $fillable = [
        'order_id',
        'product_id',
        'quantity',
        'unit_price',
        'discount_applied',
        'total_price',
    ];

    protected $casts = [
        'order_id' => 'integer',
        'product_id' => 'integer',
        'quantity' => 'float',
        'unit_price' => 'float',
        'discount_applied' => 'float',
        'total_price' => 'float',
    ];

    public function porudzbina(): BelongsTo
    {
        return $this->belongsTo(Porudzbine::class, 'order_id');
    }

    public function proizvod(): BelongsTo
    {
        return $this->belongsTo(Proizvod::class, 'product_id');
    }
}