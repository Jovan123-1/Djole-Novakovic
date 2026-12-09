<?php

use App\Http\Controllers\HomeController;
use App\Http\Controllers\FirmaController;
use App\Http\Controllers\Auth\NewPasswordController;
use App\Http\Controllers\Auth\PasswordResetLinkController;
use Illuminate\Support\Facades\Route;


Route::get('/proizvodi/{slug}', [HomeController::class, 'Products'])->name('products.byCategory');

Route::post('/korpa/dodaj', [HomeController::class, 'Cart']);
Route::put('/korpa/update', [HomeController::class, 'updateCart']);
Route::delete('/korpa/brisanje', [HomeController::class, 'deleteCartItem']);

Route::post('/lista-zelja/dodaj', [HomeController::class, 'listaZelja']);
Route::delete('/lista-zelja/brisanje', [HomeController::class, 'deleteWishItem']);

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/firma/podaci', [FirmaController::class, 'create'])->name('firma.create');
    Route::post('/firma/dodaj', [FirmaController::class, 'store'])->name('firma.store');
});

require __DIR__ . '/auth.php';

Route::get('/{slug?}', [HomeController::class, 'index'])->name('home');