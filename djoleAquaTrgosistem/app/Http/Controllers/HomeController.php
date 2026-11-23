<?php

namespace App\Http\Controllers;

use App\Models\Kategorija;
use App\Models\Proizvod;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function index(): Response
    {
        $categories = Kategorija::take(10)->get();
        $subcategories = Kategorija::skip(10)->take(100)->get();
        $proizvodi = Proizvod::get();
        return Inertia::render('Welcome', [
            'categories' => $categories,
            'subcategories' => $subcategories,
            'proizvodi' => $proizvodi
        ]);
    }
}