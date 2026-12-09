<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class ObavezniPodaciOFirmi
{
    /**
     * Handle an incoming request.
     *
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();

        if (
            $user &&
            $user->hasVerifiedEmail() &&
            $user->user_type === 'pravno_lice' &&
            !$user->podaciOFirmi()->exists() &&
            !$request->routeIs('firma.*', 'logout')
        ) {
            return redirect()->route('firma.create');
        }

        return $next($request);
    }
}
