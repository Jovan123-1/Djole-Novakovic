<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Magacin extends Model
{
    protected $table = 'magacin';
    public $timestamps = false;

    protected $fillable = [
        'naziv',
        'tip',
    ];

    public function zalihe(): HasMany
    {
        return $this->hasMany(Zaliha::class, 'magacin_id');
    }
}
