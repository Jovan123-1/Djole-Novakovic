<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Fakture extends Model
{
    protected $table = 'fakture';
    public $timestamps = false;

    protected $fillable = [
        'order_id',
        'invoice_number',
        'issued_at',
        'due_date',
        'pdf_path',
    ];

    protected $casts = [
        'id' => 'integer',
        'order_id' => 'integer',
        'issued_at' => 'datetime',
        'due_date' => 'datetime',
    ];

    public function porudzbina(): BelongsTo
    {
        return $this->belongsTo(Porudzbine::class, 'order_id');
    }
}
