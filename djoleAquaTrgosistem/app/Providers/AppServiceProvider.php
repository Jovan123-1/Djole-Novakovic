<?php

namespace App\Providers;

use Illuminate\Auth\Notifications\ResetPassword;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Support\Facades\URL;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        //
    }

    public function boot(): void
    {
        if (!in_array(request()->getHost(), ['127.0.0.1', 'localhost'])) {
            URL::forceScheme('https');
        }

        ResetPassword::toMailUsing(function (object $notifiable, string $token) {
            $url = url(route('password.reset', [
                'token' => $token,
                'email' => $notifiable->getEmailForPasswordReset(),
            ], false));

            return (new MailMessage)
                ->subject('Resetovanje lozinke - Aqua Trgosistem')
                ->greeting('Zdravo ' . ($notifiable->first_name ?? '') . '!')
                ->line('Primili smo zahtev za resetovanje lozinke za vaš Aqua Trgosistem nalog.')
                ->action('Postavi novu lozinku', $url)
                ->line('Ovaj link za resetovanje lozinke ističe za 60 minuta.')
                ->line('Ako niste zatražili promenu lozinke, slobodno ignorišite ovu poruku.')
                ->salutation("Srdačan pozdrav,\nAqua Trgosistem tim");
        });
    }
}