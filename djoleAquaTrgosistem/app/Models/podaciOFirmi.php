<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PodaciOFirmi extends Model
{
    protected $table = 'podaci_o_firmi';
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
}