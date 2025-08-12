<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     * 
     * CREATE TABLE purchases (
     * id INT PRIMARY KEY AUTO_INCREMENT,
     * product_id INT,
     * quantity INT NOT NULL,
     * unit_cost DECIMAL(10,2) NOT NULL,
     * total_cost DECIMAL(10,2) NOT NULL,
     * purchase_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
     * supplier_name VARCHAR(255),
     * FOREIGN KEY (product_id) REFERENCES products(id)
     */
    public function up(): void
    {
        Schema::create('purchases', function (Blueprint $table) {
            $table->id();
            $table->foreignId('product_id')->constrained();
            $table->integer('quantity');
            $table->decimal('unit_cost', 10, 2);
            $table->decimal('total_cost', 10, 2);
            $table->string('supplier_name')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('purchases');
    }
};
