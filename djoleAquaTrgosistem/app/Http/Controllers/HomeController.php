<?php

namespace App\Http\Controllers;

use App\Models\Korisnici;
use App\Models\Kategorija;
use App\Models\Proizvod;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;


class HomeController extends Controller
{
    public function index(): Response
    {
        $categories = Kategorija::take(10)->get();
        $subcategories = Kategorija::skip(10)->take(100)->get();

        return Inertia::render('Welcome', [
            'categories' => $categories,
            'subcategories' => $subcategories,
        ]);
    }

    public function Products(string $slug): Response
    {
        $subcategory = Kategorija::query()
            ->where('slug', $slug)
            ->firstOrFail();

        $proizvodi = Proizvod::query()
            ->where('category_id', $subcategory->id)
            ->where('is_active', true)
            ->get();

        return Inertia::render('Products', [
            'subcategory' => $subcategory,
            'products' => $proizvodi
        ]);
    }

}