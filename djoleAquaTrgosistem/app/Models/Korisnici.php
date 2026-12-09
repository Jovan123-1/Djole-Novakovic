<?php

namespace App\Models;

use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
class Korisnici extends Authenticatable implements MustVerifyEmail
{
    use Notifiable;
    protected $table = 'korisnici';

    public $timestamps = false;

    protected $fillable = [
        'email',
        'password_hash',
        'user_type',
        'role',
        'first_name',
        'last_name',
        'phone',
        'discount_percentage',
        'is_approved_b2b',
        'is_active',
    ];

    protected $hidden = [
        'password_hash',
    ];

    public function getAuthPasswordName(): string
    {
        return 'password_hash';
    }

    public function getRememberTokenName()
    {
        return null;
    }

    public function getAuthPassword(): string
    {
        return $this->password_hash;
    }

    public function podaciOFirmi()
    {
        return $this->hasOne(PodaciOFirmi::class, 'user_id');
    }

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
        ];
    }

}