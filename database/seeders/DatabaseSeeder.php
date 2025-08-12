<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Product;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Buat admin user
        User::create([
            'name' => 'Admin Dashboard',
            'email' => 'admin@dashboard.com',
            'password' => Hash::make('password'),
            'email_verified_at' => now(), // Langsung verified
        ]);

        // Buat sample products
        Product::create([
            'name' => 'Laptop Gaming',
            'description' => 'High performance gaming laptop',
            'unit_price' => 15000000
        ]);

        Product::create([
            'name' => 'Mouse Gaming',
            'description' => 'RGB Gaming mouse',
            'unit_price' => 250000
        ]);

        Product::create([
            'name' => 'Keyboard Mechanical',
            'description' => 'Cherry MX Blue switches',
            'unit_price' => 800000
        ]);

        echo "✅ User dan Products berhasil dibuat!\n";
        echo "Login dengan:\n";
        echo "Email: admin@dashboard.com\n";
        echo "Password: password\n";
    }
}