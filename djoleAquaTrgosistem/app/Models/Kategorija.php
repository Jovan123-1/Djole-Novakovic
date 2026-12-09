<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\Atributi;
class Kategorija extends Model
{
    protected $table = "kategorije";
    public $timestamps = false;

    public function atributi()
    {
        return $this->hasMany(Atributi::class, 'category_id');
    }
}
