<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class IstorijaLozinki extends Model
{
    protected $table = 'istorija_lozinki';

    public $timestamps = false;

    protected $fillable = [
        'korisnik_id',
        'lozinka',
        'created_at',
    ];
}