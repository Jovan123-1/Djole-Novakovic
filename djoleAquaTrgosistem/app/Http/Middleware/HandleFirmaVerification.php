<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class HandleFirmaVerification
{
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();

        if ($user && $user->user_type === 'pravno_lice') {
            if (
                $request->routeIs(
                    'logout',
                    'firma.create',
                    'firma.store',
                    'verification.notice',
                    'verification.verify',
                    'verification.send',
                    'cart.store',
                    'korpa',
                    'porudzbina.store',
                    'wishlist.store',
                    'settings',
                    'settings.*'
                ) || $request->is(
                        'korpa/update',
                        'korpa/brisanje',
                        'lista-zelja/brisanje'
                    )
            ) {
                return $next($request);
            }

            $firma = $user->podaciOFirmi;

            if (!$firma) {
                return $next($request);
            }

            if ($request->routeIs('firm.verification.waiting')) {
                return $firma->verificated
                    ? redirect()->route('b2b.main')
                    : $next($request);
            }

            if (!$firma->verificated) {
                return redirect()->route('firm.verification.waiting');
            }

            if (!$request->routeIs('b2b.*', 'settings*')) {
                return redirect()->route('b2b.main');
            }
        }

        return $next($request);
    }
}