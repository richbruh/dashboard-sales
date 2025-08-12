import React from 'react';
import { Head } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function Analytics({ analytics }) {
    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR'
        }).format(amount);
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('id-ID');
    };

    return (
        <AuthenticatedLayout
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Sales Analytics Dashboard</h2>}
        >
            <Head title="Sales Analytics" />
            
            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-6">
                    
                    {/* KPI Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                            <div className="flex items-center">
                                <div className="p-3 rounded-full bg-blue-100 text-blue-600">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                                    </svg>
                                </div>
                                <div className="ml-4">
                                    <h3 className="text-lg font-semibold text-gray-800">Total Sales</h3>
                                    <p className="text-2xl font-bold text-blue-600">
                                        {formatCurrency(analytics.totalSales)}
                                    </p>
                                </div>
                            </div>
                        </div>
                        
                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                            <div className="flex items-center">
                                <div className="p-3 rounded-full bg-green-100 text-green-600">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                                    </svg>
                                </div>
                                <div className="ml-4">
                                    <h3 className="text-lg font-semibold text-gray-800">This Month</h3>
                                    <p className="text-2xl font-bold text-green-600">
                                        {formatCurrency(analytics.monthSales)}
                                    </p>
                                    <p className={`text-sm ${analytics.salesGrowth >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                                        {analytics.salesGrowth >= 0 ? '+' : ''}{analytics.salesGrowth}% vs last month
                                    </p>
                                </div>
                            </div>
                        </div>
                        
                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                            <div className="flex items-center">
                                <div className="p-3 rounded-full bg-purple-100 text-purple-600">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                    </svg>
                                </div>
                                <div className="ml-4">
                                    <h3 className="text-lg font-semibold text-gray-800">Cash Flow</h3>
                                    <p className={`text-2xl font-bold ${analytics.cashFlow >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                        {formatCurrency(analytics.cashFlow)}
                                    </p>
                                </div>
                            </div>
                        </div>
                        
                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                            <div className="flex items-center">
                                <div className="p-3 rounded-full bg-orange-100 text-orange-600">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                                    </svg>
                                </div>
                                <div className="ml-4">
                                    <h3 className="text-lg font-semibold text-gray-800">Products</h3>
                                    <p className="text-2xl font-bold text-orange-600">
                                        {analytics.totalProducts}
                                    </p>
                                    {analytics.lowStockProducts && analytics.lowStockProducts.length > 0 && (
                                        <p className="text-sm text-red-500">
                                            {analytics.lowStockProducts.length} low stock
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Charts & Top Products */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* Monthly Sales Chart */}
                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                            <h3 className="text-lg font-semibold text-gray-800 mb-4">Monthly Sales</h3>
                            <div className="space-y-2">
                                {analytics.monthlySalesChart && analytics.monthlySalesChart.map((item) => (
                                    <div key={item.month} className="flex justify-between items-center">
                                        <span className="text-sm text-gray-600">{item.month_name}</span>
                                        <span className="font-semibold">{formatCurrency(item.total)}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Top Products */}
                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                            <h3 className="text-lg font-semibold text-gray-800 mb-4">Top Products</h3>
                            <div className="space-y-3">
                                {analytics.topProducts && analytics.topProducts.map((product, index) => (
                                    <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                                        <div>
                                            <p className="font-medium">{product.name}</p>
                                            <p className="text-sm text-gray-600">{product.total_quantity} sold</p>
                                        </div>
                                        <span className="font-semibold text-green-600">
                                            {formatCurrency(product.total_sales)}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Recent Transactions */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* Recent Sales */}
                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                            <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Sales</h3>
                            <div className="space-y-3">
                                {analytics.recentSales && analytics.recentSales.map((sale) => (
                                    <div key={sale.id} className="flex justify-between items-center p-3 border-l-4 border-green-400 bg-green-50">
                                        <div>
                                            <p className="font-medium">{sale.product.name}</p>
                                            <p className="text-sm text-gray-600">
                                                {sale.customer_name || 'Walk-in'} • {formatDate(sale.created_at)}
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-semibold text-green-600">
                                                {formatCurrency(sale.total_amount)}
                                            </p>
                                            <p className="text-sm text-gray-600">Qty: {sale.quantity}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Recent Purchases */}
                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                            <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Purchases</h3>
                            <div className="space-y-3">
                                {analytics.recentPurchases && analytics.recentPurchases.map((purchase) => (
                                    <div key={purchase.id} className="flex justify-between items-center p-3 border-l-4 border-blue-400 bg-blue-50">
                                        <div>
                                            <p className="font-medium">{purchase.product.name}</p>
                                            <p className="text-sm text-gray-600">
                                                {purchase.supplier_name || 'Unknown'} • {formatDate(purchase.created_at)}
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-semibold text-blue-600">
                                                {formatCurrency(purchase.total_cost)}
                                            </p>
                                            <p className="text-sm text-gray-600">Qty: {purchase.quantity}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                        <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <a href="/products" className="bg-blue-500 hover:bg-blue-600 text-white p-4 rounded-lg text-center transition">
                                <svg className="w-8 h-8 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                                </svg>
                                Manage Products
                            </a>
                            <a href="/sales" className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-lg text-center transition">
                                <svg className="w-8 h-8 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2" />
                                </svg>
                                Record Sale
                            </a>
                            <a href="/purchases" className="bg-purple-500 hover:bg-purple-600 text-white p-4 rounded-lg text-center transition">
                                <svg className="w-8 h-8 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                                </svg>
                                Add Purchase
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}