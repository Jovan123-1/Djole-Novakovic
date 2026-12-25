<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('podesavanja_obavestenja', function (Blueprint $table) {
            $table->unsignedBigInteger('user_id')->primary();
            $table->boolean('order_updates')->default(true);
            $table->boolean('promotions')->default(true);
            $table->boolean('newsletter')->default(false);
            $table->boolean('b2b_invoices')->default(true);
            $table->boolean('wishlist_alerts')->default(true);
            $table->timestamp('updated_at')->useCurrent()->useCurrentOnUpdate();

            $table->foreign('user_id', 'fk_obavestenja_korisnik')
                ->references('id')
                ->on('korisnici')
                ->onDelete('cascade');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('podesavanja_obavestenja');
    }
};
