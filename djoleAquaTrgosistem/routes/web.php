<?php

use App\Http\Controllers\HomeController;
use Illuminate\Support\Facades\Route;

Route::get('/', [HomeController::class, 'index'])->name('home');
Route::get('/proizvodi/{slug}', [HomeController::class, 'Products'])->name('products.byCategory');

require __DIR__ . '/auth.php';
