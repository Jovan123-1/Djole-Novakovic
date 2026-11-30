<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Proizvod extends Model
{
    protected $table = "proizvodi";
    public $timestamps = false;

    protected $fillable = [
        'category_id',
        'sku',
        'name',
        'brand',
        'material',
        'dimensions',
        'is_set',
        'description',
        'price',
        'stock_quantity',
        'unit',
        'warranty_months',
        'image_url',
        'is_active',
    ];

    protected $casts = [
        'category_id' => 'integer',
        'is_set' => 'boolean',
        'price' => 'float',
        'stock_quantity' => 'integer',
        'warranty_months' => 'integer',
        'is_active' => 'boolean',
    ];

    public function kategorija(): BelongsTo
    {
        return $this->belongsTo(Kategorija::class, 'category_id');
    }
}
