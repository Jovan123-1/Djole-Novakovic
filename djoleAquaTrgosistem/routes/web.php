<?php

use App\Http\Controllers\HomeController;
use App\Http\Controllers\FirmaController;
use App\Http\Controllers\Auth\NewPasswordController;
use App\Http\Controllers\Auth\PasswordResetLinkController;
use App\Http\Controllers\SettingsController;
use Illuminate\Support\Facades\Route;


Route::get('/proizvodi/{slug}', [HomeController::class, 'Products'])->name('products.byCategory');
Route::get('/proizvod/{id}', [HomeController::class, 'showProduct'])->name('proizvod.show');

Route::post('/korpa/dodaj', [HomeController::class, 'Cart'])->name('cart.store');
Route::put('/korpa/update', [HomeController::class, 'updateCart']);
Route::delete('/korpa/brisanje', [HomeController::class, 'deleteCartItem']);
Route::get('/korpa', [HomeController::class, 'Korpa'])->name('korpa');
Route::post('/porudzbina/kreiraj', [HomeController::class, 'Order'])->name('porudzbina.store');

Route::post('/lista-zelja/dodaj', [HomeController::class, 'listaZelja'])->name("wishlist.store");
Route::delete('/lista-zelja/brisanje', [HomeController::class, 'deleteWishItem']);

Route::middleware(['auth'])->group(function () {
    Route::get('/settings', [SettingsController::class, 'Podesavanja'])->name('settings');
    Route::put('/settings/update', [SettingsController::class, 'UpdateDefaultData'])->name('settings.update');
    Route::put('/settings/firma/update', [SettingsController::class, 'UpdateFirmaData'])->name('settings.firma.update');
    Route::post('/settings/porudzbine/{id}/otkazi', [SettingsController::class, 'CancelOrder'])->name('settings.orders.cancel');
    Route::put('/settings/password', [SettingsController::class, 'UpdatePassword'])->name('settings.password.update');
    Route::put('/settings/notifications', [SettingsController::class, 'UpdateNotifications'])->name('settings.notifications.update');
    Route::post('/settings/adress/update', [SettingsController::class, 'UpdateAdress'])->name('settings.update.adress');
    Route::post('/settings/adress/store', [SettingsController::class, 'MakeAdress'])->name('settings.store.adress');
    Route::delete('/settings/adress/delete/{id}', [SettingsController::class, 'DeleteAdress'])->name('settings.delete.adress');
    Route::delete('/settings/acc/delete', [SettingsController::class, 'DeleteAcc'])->name('settings.delete.account');
});

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/firma/podaci', [FirmaController::class, 'create'])->name('firma.create');
    Route::post('/firma/dodaj', [FirmaController::class, 'store'])->name('firma.store');
});

require __DIR__ . '/auth.php';

Route::get('/{slug?}', [HomeController::class, 'index'])->name('home');