<?php

namespace App\Models;

use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
class Korisnici extends Authenticatable implements MustVerifyEmail
{
    use Notifiable;
    protected $table = 'korisnici';

    protected static function booted(): void
    {
        static::created(function (Korisnici $korisnik) {
            if ($korisnik->password_hash) {
                $korisnik->istorijaLozinki()->create([
                    'lozinka' => $korisnik->password_hash,
                ]);
            }
        });

        static::updated(function (Korisnici $korisnik) {
            if ($korisnik->wasChanged('password_hash')) {
                $korisnik->istorijaLozinki()->create([
                    'lozinka' => $korisnik->password_hash,
                ]);
            }
        });
    }

    public $timestamps = false;

    protected $fillable = [
        'email',
        'email_verified_at',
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

    public function istorijaLozinki()
    {
        return $this->hasMany(IstorijaLozinki::class, 'korisnik_id');
    }

    public function podesavanjaObavestenja()
    {
        return $this->hasOne(PodesavanjaObavestenja::class, 'user_id');
    }

}