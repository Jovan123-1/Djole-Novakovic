<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('atributi', function (Blueprint $table) {
            if (!Schema::hasColumn('atributi', 'category_id')) {
                $table->unsignedBigInteger('category_id')->nullable()->after('id');
                $table->foreign('category_id', 'fk_atributi_category')
                    ->references('id')
                    ->on('kategorije')
                    ->onDelete('cascade');
            }

            if (!Schema::hasColumn('atributi', 'unit')) {
                $table->string('unit', 30)->nullable()->after('slug');
            }

            if (!Schema::hasColumn('atributi', 'is_filterable')) {
                $table->boolean('is_filterable')->default(true)->after('unit');
            }
        });

        Schema::table('atributi', function (Blueprint $table) {
            if (!Schema::hasIndex('atributi', ['category_id'])) {
                $table->index('category_id', 'idx_atributi_category_id');
            }

            if (!Schema::hasIndex('atributi', ['is_filterable'])) {
                $table->index('is_filterable', 'idx_atributi_is_filterable');
            }
        });

        Schema::table('proizvod_atributi', function (Blueprint $table) {
            if (!Schema::hasIndex('proizvod_atributi', ['product_id'])) {
                $table->index('product_id', 'idx_proizvod_atributi_product_id');
            }

            if (!Schema::hasIndex('proizvod_atributi', ['attribute_id', 'value'])) {
                $table->index(['attribute_id', 'value'], 'idx_proizvod_atributi_attr_val');
            }
        });
    }

    public function down(): void
    {
        Schema::table('proizvod_atributi', function (Blueprint $table) {
            if (Schema::hasIndex('proizvod_atributi', 'idx_proizvod_atributi_attr_val')) {
                $table->dropIndex('idx_proizvod_atributi_attr_val');
            }

            if (Schema::hasIndex('proizvod_atributi', 'idx_proizvod_atributi_product_id')) {
                $table->dropIndex('idx_proizvod_atributi_product_id');
            }
        });

        Schema::table('atributi', function (Blueprint $table) {
            if (Schema::hasIndex('atributi', 'idx_atributi_is_filterable')) {
                $table->dropIndex('idx_atributi_is_filterable');
            }

            if (Schema::hasIndex('atributi', 'idx_atributi_category_id')) {
                $table->dropIndex('idx_atributi_category_id');
            }

            if (Schema::hasColumn('atributi', 'is_filterable')) {
                $table->dropColumn('is_filterable');
            }

            if (Schema::hasColumn('atributi', 'unit')) {
                $table->dropColumn('unit');
            }
        });
    }
};
