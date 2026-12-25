<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Kategorija extends Model
{
    protected $table = 'kategorije';
    public $timestamps = false;

    protected $fillable = [
        'parent_id',
        'name',
        'slug',
        'image_url',
        'is_active',
        'redosled',
    ];

    protected $casts = [
        'parent_id' => 'integer',
        'is_active' => 'boolean',
        'redosled' => 'integer',
    ];

    public function parent(): BelongsTo
    {
        return $this->belongsTo(Kategorija::class, 'parent_id');
    }

    public function children(): HasMany
    {
        return $this->hasMany(Kategorija::class, 'parent_id')->orderBy('redosled');
    }

    public function proizvodi(): HasMany
    {
        return $this->hasMany(Proizvod::class, 'category_id');
    }

    public function atributi(): HasMany
    {
        return $this->hasMany(Atributi::class, 'category_id');
    }
}
