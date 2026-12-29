<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Adrese extends Model
{
    protected $table = 'adrese_korisnika';

    public $timestamps = false;

    protected $fillable = [
        'user_id',
        'gost_id',
        'address_type',
        'recipient_name',
        'street',
        'number',
        'city',
        'postal_code',
        'country',
        'is_default',
    ];

    public function korisnik()
    {
        return $this->belongsTo(Korisnici::class, 'user_id');
    }
}
