<?php

namespace App\Http\Controllers;

use App\Models\Sale;
use App\Models\Purchase;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    public function index()
    {
        $analytics = $this->getDashboardAnalytics();
        
        return Inertia::render('Components/Analytics', [
            'analytics' => $analytics
        ]);
    }

    private function getDashboardAnalytics()
    {
        $today = Carbon::today();
        $thisMonth = Carbon::now()->startOfMonth();
        $lastMonth = Carbon::now()->subMonth()->startOfMonth();
        
        return [
            // KPI Cards
            'totalSales' => Sale::sum('total_amount'),
            'totalPurchases' => Purchase::sum('total_cost'),
            'todaySales' => Sale::whereDate('created_at', $today)->sum('total_amount'),
            'monthSales' => Sale::where('created_at', '>=', $thisMonth)->sum('total_amount'),
            'lastMonthSales' => Sale::whereBetween('created_at', [$lastMonth, $thisMonth])->sum('total_amount'),
            
            // Cash Flow & Profit
            'cashFlow' => Sale::sum('total_amount') - Purchase::sum('total_cost'),
            'grossProfit' => $this->calculateGrossProfit(),
            
            // Product Stats
            'totalProducts' => Product::count(),
            'lowStockProducts' => $this->getLowStockProducts(),
            
            // Recent Transactions
            'recentSales' => Sale::with('product')
                ->latest()
                ->take(5)
                ->get(),
            'recentPurchases' => Purchase::with('product')
                ->latest()
                ->take(5)
                ->get(),
                
            // Charts Data
            'monthlySalesChart' => $this->getMonthlySalesData(),
            'topProducts' => $this->getTopProducts(),
            'salesGrowth' => $this->getSalesGrowth(),
        ];
    }

    private function calculateGrossProfit()
    {
        $salesWithCost = Sale::join('products', 'sales.product_id', '=', 'products.id')
            ->join('purchases', 'products.id', '=', 'purchases.product_id')
            ->select(
                DB::raw('SUM(sales.total_amount) as total_sales'),
                DB::raw('SUM(purchases.unit_cost * sales.quantity) as total_cost')
            )
            ->first();
            
        return ($salesWithCost->total_sales ?? 0) - ($salesWithCost->total_cost ?? 0);
    }

    private function getLowStockProducts()
    {
        return Product::select('products.*')
            ->selectRaw('
                COALESCE(SUM(purchases.quantity), 0) - COALESCE(SUM(sales.quantity), 0) as stock
            ')
            ->leftJoin('purchases', 'products.id', '=', 'purchases.product_id')
            ->leftJoin('sales', 'products.id', '=', 'sales.product_id')
            ->groupBy('products.id', 'products.name', 'products.description', 'products.unit_price', 'products.created_at', 'products.updated_at')
            ->havingRaw('stock < 10')
            ->get();
    }

    private function getMonthlySalesData()
    {
        return Sale::selectRaw('MONTH(created_at) as month, MONTHNAME(created_at) as month_name, SUM(total_amount) as total')
            ->whereYear('created_at', date('Y'))
            ->groupBy('month', 'month_name')
            ->orderBy('month')
            ->get();
    }

    private function getTopProducts()
    {
        return Product::select('products.name')
            ->selectRaw('SUM(sales.total_amount) as total_sales, SUM(sales.quantity) as total_quantity')
            ->join('sales', 'products.id', '=', 'sales.product_id')
            ->groupBy('products.id', 'products.name')
            ->orderByDesc('total_sales')
            ->take(5)
            ->get();
    }

    private function getSalesGrowth()
    {
        $thisMonth = Sale::whereMonth('created_at', Carbon::now()->month)->sum('total_amount');
        $lastMonth = Sale::whereMonth('created_at', Carbon::now()->subMonth()->month)->sum('total_amount');
        
        if ($lastMonth == 0) return 0;
        
        return round((($thisMonth - $lastMonth) / $lastMonth) * 100, 2);
    }
}