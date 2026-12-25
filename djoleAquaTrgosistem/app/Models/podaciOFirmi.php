<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PodaciOFirmi extends Model
{
    protected $table = 'podaci_o_firmi';
    protected $primaryKey = 'user_id';
    public $incrementing = false;
    public $timestamps = false;

    protected $fillable = [
        'user_id',
        'company_name',
        'pib',
        'mb',
        'legal_address',
        'city',
        'postal_code',
    ];

    protected $casts = [
        'user_id' => 'integer',
    ];

    public function korisnik(): BelongsTo
    {
        return $this->belongsTo(Korisnici::class, 'user_id');
    }
}
