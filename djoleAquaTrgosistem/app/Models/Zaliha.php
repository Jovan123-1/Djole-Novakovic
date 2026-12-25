<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Zaliha extends Model
{
    protected $table = 'zaliha';
    public $timestamps = false;
    public $incrementing = false;
    protected $primaryKey = ['artikal_id', 'magacin_id'];

    protected $fillable = [
        'artikal_id',
        'magacin_id',
        'kolicina',
        'rezervisano',
    ];

    protected $casts = [
        'artikal_id' => 'integer',
        'magacin_id' => 'integer',
        'kolicina' => 'float',
        'rezervisano' => 'float',
    ];

    public function artikal(): BelongsTo
    {
        return $this->belongsTo(Proizvod::class, 'artikal_id');
    }

    public function magacin(): BelongsTo
    {
        return $this->belongsTo(Magacin::class, 'magacin_id');
    }
}
