import { useState, useEffect } from 'react';
import axios from 'axios';

function DashboardHome() {
    const [stats, setStats] = useState({
        totalUsers: 0,
        totalItems: 0,
        totalStockIn: 0,
        totalStockOut: 0,
        lowStockItems: []
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDashboardStats();
    }, []);

    const fetchDashboardStats = async () => {
        try {
            const [usersRes, itemsRes, stockInRes, stockOutRes] = await Promise.all([
                axios.get('http://localhost:3000/api/users'),
                axios.get('http://localhost:3000/api/items'),
                axios.get('http://localhost:3000/api/stockin'),
                axios.get('http://localhost:3000/api/stockout')
            ]);

            const items = itemsRes.data;
            const lowStockItems = items.filter(item => item.quantity <= 5);

            setStats({
                totalUsers: usersRes.data.length,
                totalItems: items.length,
                totalStockIn: stockInRes.data.length,
                totalStockOut: stockOutRes.data.length,
                lowStockItems
            });
            setLoading(false);
        } catch (error) {
            console.error('Error fetching dashboard stats:', error);
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="p-6">
                <div className="flex justify-center items-center h-64">
                    <div className="text-xl text-gray-600">Loading dashboard...</div>
                </div>
            </div>
        );
    }

    return (
        <div className="p-6">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Dashboard Overview</h2>
            
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
                    <div className="flex items-center">
                        <div className="flex-1">
                            <h3 className="text-sm font-medium text-gray-500">Total Users</h3>
                            <p className="text-2xl font-bold text-gray-800">{stats.totalUsers}</p>
                        </div>
                        <div className="text-3xl">👥</div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
                    <div className="flex items-center">
                        <div className="flex-1">
                            <h3 className="text-sm font-medium text-gray-500">Total Items</h3>
                            <p className="text-2xl font-bold text-gray-800">{stats.totalItems}</p>
                        </div>
                        <div className="text-3xl">📦</div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-500">
                    <div className="flex items-center">
                        <div className="flex-1">
                            <h3 className="text-sm font-medium text-gray-500">Stock In Records</h3>
                            <p className="text-2xl font-bold text-gray-800">{stats.totalStockIn}</p>
                        </div>
                        <div className="text-3xl">📥</div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-orange-500">
                    <div className="flex items-center">
                        <div className="flex-1">
                            <h3 className="text-sm font-medium text-gray-500">Stock Out Records</h3>
                            <p className="text-2xl font-bold text-gray-800">{stats.totalStockOut}</p>
                        </div>
                        <div className="text-3xl">📤</div>
                    </div>
                </div>
            </div>

            {/* Low Stock Alert */}
            {stats.lowStockItems.length > 0 && (
                <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-lg mb-6">
                    <div className="flex items-center mb-4">
                        <div className="text-2xl mr-3">⚠️</div>
                        <h3 className="text-lg font-semibold text-red-800">Low Stock Alert</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {stats.lowStockItems.map(item => (
                            <div key={item._id} className="bg-white p-4 rounded border border-red-200">
                                <h4 className="font-semibold text-gray-800">{item.itemName}</h4>
                                <p className="text-sm text-gray-600">Category: {item.category}</p>
                                <p className="text-sm font-bold text-red-600">Stock: {item.quantity} {item.unit}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <button className="bg-blue-500 hover:bg-blue-600 text-white p-4 rounded-lg transition">
                        <div className="text-2xl mb-2">👤</div>
                        <div className="text-sm">Manage Users</div>
                    </button>
                    <button className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-lg transition">
                        <div className="text-2xl mb-2">📦</div>
                        <div className="text-sm">Add Items</div>
                    </button>
                    <button className="bg-purple-500 hover:bg-purple-600 text-white p-4 rounded-lg transition">
                        <div className="text-2xl mb-2">📥</div>
                        <div className="text-sm">Stock In</div>
                    </button>
                    <button className="bg-orange-500 hover:bg-orange-600 text-white p-4 rounded-lg transition">
                        <div className="text-2xl mb-2">📤</div>
                        <div className="text-sm">Stock Out</div>
                    </button>
                </div>
            </div>
        </div>
    );
}

export default DashboardHome;
