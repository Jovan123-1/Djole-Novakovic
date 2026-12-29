<?php

use App\Http\Controllers\HomeController;
use App\Http\Controllers\FirmaController;
use App\Http\Controllers\Auth\NewPasswordController;
use App\Http\Controllers\Auth\PasswordResetLinkController;
use App\Http\Controllers\Admin\AdminAuthController;
use App\Http\Controllers\Admin\AdminController;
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
    Route::get('/firma/cekanje-verifikacije', [FirmaController::class, 'waiting'])->name('firm.verification.waiting');
});

Route::middleware(['auth', 'verified', 'firma.verified'])
    ->prefix('b2b')
    ->name('b2b.')
    ->group(function () {
        Route::get('/', [FirmaController::class, 'B2BMain'])->name('main');
        Route::get('/proizvodi/{slug}', [FirmaController::class, 'Products'])->name('products.byCategory');
    });

Route::prefix('admin')->name('admin.')->group(function () {
    Route::get('/login', [AdminAuthController::class, 'showLogin'])->name('login');
    Route::post('/login', [AdminAuthController::class, 'login'])->middleware('throttle:5,1')->name('login.store');

    Route::middleware(['admin'])->group(function () {
        Route::post('/logout', [AdminAuthController::class, 'logout'])->name('logout');
        Route::get('/', [AdminController::class, 'dashboard'])->name('dashboard');

        Route::get('/porudzbine', [AdminController::class, 'orders'])->name('orders');
        Route::put('/porudzbine/{id}/status', [AdminController::class, 'updateOrderStatus'])->name('orders.status');

        Route::get('/proizvodi', [AdminController::class, 'products'])->name('products');
        Route::post('/proizvodi', [AdminController::class, 'storeProduct'])->name('products.store');
        Route::put('/proizvodi/{id}', [AdminController::class, 'updateProduct'])->name('products.update');

        Route::get('/kategorije', [AdminController::class, 'categories'])->name('categories');
        Route::post('/kategorije', [AdminController::class, 'storeCategory'])->name('categories.store');
        Route::put('/kategorije/{id}', [AdminController::class, 'updateCategory'])->name('categories.update');

        Route::get('/b2b', [AdminController::class, 'b2b'])->name('b2b');
        Route::put('/b2b/{id}', [AdminController::class, 'updateB2b'])->name('b2b.update');

        Route::middleware(['admin.only'])->group(function () {
            Route::delete('/proizvodi/{id}', [AdminController::class, 'deleteProduct'])->name('products.delete');
            Route::delete('/kategorije/{id}', [AdminController::class, 'deleteCategory'])->name('categories.delete');

            Route::get('/korisnici', [AdminController::class, 'users'])->name('users');
            Route::post('/korisnici', [AdminController::class, 'storeUser'])->name('users.store');
            Route::put('/korisnici/{id}', [AdminController::class, 'updateUser'])->name('users.update');
        });
    });
});

require __DIR__ . '/auth.php';

Route::get('/{slug?}', [HomeController::class, 'index'])->name('home');