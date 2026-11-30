<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::table('proizvodi', function (Blueprint $table) {
            $table->string('brand', 100)->nullable()->after('name')->index();
            $table->string('material', 100)->nullable()->after('brand')->index();
            $table->string('dimensions', 100)->nullable()->after('material')->index();
            $table->boolean('is_set')->default(false)->after('dimensions')->index();
            $table->string('unit', 30)->default('kom')->after('stock_quantity');
            $table->integer('warranty_months')->default(0)->after('unit');

            $table->index('price');
            $table->index('stock_quantity');
            $table->index('is_active');
        });
    }

    public function down(): void
    {
        Schema::table('proizvodi', function (Blueprint $table) {
            $table->dropIndex(['brand']);
            $table->dropIndex(['material']);
            $table->dropIndex(['dimensions']);
            $table->dropIndex(['is_set']);
            $table->dropIndex(['price']);
            $table->dropIndex(['stock_quantity']);
            $table->dropIndex(['is_active']);

            $table->dropColumn([
                'brand',
                'material',
                'dimensions',
                'is_set',
                'unit',
                'warranty_months',
            ]);
        });
    }
};
