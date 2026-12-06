<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Gosti extends Model
{
    protected $table = 'gosti';

    public $timestamps = false;

    protected $fillable = [
        'guest_token',
        'first_name',
        'last_name',
        'email',
        'phone',
        'street_and_num',
        'city',
        'postal_code',
        'country',
    ];
}