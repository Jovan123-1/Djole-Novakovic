<?php

namespace App\Http\Middleware;

use App\Models\Gosti;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Cookie;
use Illuminate\Support\Str;
use Symfony\Component\HttpFoundation\Response;
use Illuminate\Validation\ValidationException;

class PostojiliGost
{
    /**
     * Handle an incoming request.
     *
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        if (Auth::check()) {
            $user = $request->user();

            if (!$user->is_active) {
                Auth::guard('web')->logout();
                $request->session()->invalidate();
                $request->session()->regenerateToken();

                return redirect('/login')->withErrors([
                    'email' => 'Nalog nije aktivan.',
                ]);
            }

            return $next($request);
        }

        $token = $request->cookie('guest_token');
        $gost = $token ? Gosti::where('guest_token', $token)->first() : null;

        if (!$gost) {
            $token = Str::uuid()->toString();
            $gost = Gosti::create([
                'guest_token' => $token,
            ]);

            Cookie::queue('guest_token', $token, 60 * 24 * 365);
        }

        $request->attributes->set('current_gost', $gost);

        return $next($request);
    }
}