<?php

namespace App\Http\Middleware;

use App\Models\Kategorija;
use App\Models\Korpa;
use App\Models\Adrese;
use App\Models\ListaZelja;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that is loaded on the first page visit.
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determine the current asset version.
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        $userId = $request->user()?->id;
        $gost = $request->attributes->get('current_gost');
        $gostId = $gost?->id;

        return [
            ...parent::share($request),
            'auth' => [
                'user' => $request->user(),
                'guest' => $userId ? null : $gost?->makeHidden('guest_token'),
            ],
            'cart' => fn() => ($userId || $gostId)
                ? Korpa::with(['product.jedinicaMere', 'product.proizvodjac'])
                    ->when($userId, fn($q) => $q->where('user_id', $userId))
                    ->when(!$userId && $gostId, fn($q) => $q->where('gost_id', $gostId))
                    ->get()
                    ->filter(fn($item) => $item->product !== null)
                    ->map(fn($item) => $item->makeHidden('product_id')->toArray())
                    ->values()
                    ->toArray()
                : [],
            'wish' => fn() => ($userId || $gostId)
                ? ListaZelja::with(['product.jedinicaMere', 'product.proizvodjac'])
                    ->when($userId, fn($q) => $q->where('user_id', $userId))
                    ->when(!$userId && $gostId, fn($q) => $q->where('gost_id', $gostId))
                    ->get()
                    ->filter(fn($item) => $item->product !== null)
                    ->map(fn($item) => $item->makeHidden('product_id')->toArray())
                    ->values()
                    ->toArray()
                : [],
            'cate' => fn() => ($userId || $gostId) ?
                Kategorija::take(10)->get() : [],
            'subcate' => fn() => ($userId || $gostId) ?
                Kategorija::skip(10)->take(100)->get() : [],
            'adresa' => fn() => ($userId || $gostId)
                ? Adrese::when($userId, fn($q) => $q->where('user_id', $userId))
                    ->when(!$userId && $gostId, fn($q) => $q->where('gost_id', $gostId))
                    ->get()
                : [],
        ];
    }
}