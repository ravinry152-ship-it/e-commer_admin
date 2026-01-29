import React, { useState, useEffect } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Users, DollarSign, ShoppingCart, TrendingUp, Loader2 } from 'lucide-react';
import api from "../API/api"; // ប្រើ API instance ដែលមាន Refresh Token
import 'bootstrap/dist/css/bootstrap.min.css';

const AdminDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState({
    totalUsers: 0,
    totalOrders: 0,
    totalRevenue: 0,
    recentTransactions: [],
    revenueChart: [],
    orderChart: []
  });

  const fetchData = async () => {
    try {
      setLoading(true);
      // ១. ហៅ API ទាំងពីរក្នុងពេលតែមួយ
      const [userRes, orderRes] = await Promise.all([
        api.get('user/'),
        api.get('OrderSummary/') 
      ]);

      // ២. រៀបចំទិន្នន័យ (សន្មតថា OrderSummary បញ្ជូនមកមាន format ត្រឹមត្រូវ)
      setDashboardData({
        totalUsers: userRes.data.length,
        totalOrders: orderRes.data.total_orders || 0,
        totalRevenue: orderRes.data.total_revenue || 0,
        recentTransactions: orderRes.data.recent_orders || [], // ទាញយកការលក់ចុងក្រោយ
        revenueChart: orderRes.data.revenue_history || [],    // ទិន្នន័យសម្រាប់ Line Chart
        orderChart: orderRes.data.weekly_orders || []        // ទិន្នន័យសម្រាប់ Bar Chart
      });
    } catch (err) {
      console.error("Dashboard Fetch Error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const statsData = [
    { title: 'Total Revenue', value: `$${dashboardData.totalRevenue.toLocaleString()}`, change: '+20.1%', icon: DollarSign, color: 'bg-primary' },
    { title: 'Total Users', value: dashboardData.totalUsers, change: '+15.3%', icon: Users, color: 'bg-success' },
    { title: 'Total Orders', value: dashboardData.totalOrders, change: '+8.2%', icon: ShoppingCart, color: 'bg-info' },
    { title: 'Growth Rate', value: '12.5%', change: '+2.4%', icon: TrendingUp, color: 'bg-warning' },
  ];

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <Loader2 size={50} className="animate-spin text-primary" />
      </div>
    );
  }

  const getStatusBadge = (status) => {
    switch(status?.toLowerCase()) {
      case 'completed': return 'badge bg-success-subtle text-success';
      case 'pending': return 'badge bg-warning-subtle text-warning';
      case 'processing': return 'badge bg-primary-subtle text-primary';
      default: return 'badge bg-secondary-subtle text-secondary';
    }
  };

  return (
    <div className="animate-fade-in p-4">
      {/* Page Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold m-0">Dashboard Overview</h2>
        <button onClick={fetchData} className="btn btn-outline-primary shadow-sm px-4">Refresh Data</button>
      </div>

      {/* Stats Grid */}
      <div className="row g-4 mb-4">
        {statsData.map((stat) => (
          <div key={stat.title} className="col-12 col-md-6 col-lg-3">
            <div className="card border-0 shadow-sm p-3 stat-card h-100 border-start border-4 border-primary">
              <div className="d-flex align-items-center justify-content-between">
                <div>
                  <p className="text-muted small mb-1 fw-medium">{stat.title}</p>
                  <h3 className="fw-bold mb-1">{stat.value}</h3>
                  <p className="text-success small mb-0 fw-semibold">{stat.change} <span className="text-muted fw-normal">this month</span></p>
                </div>
                <div className={`${stat.color} p-3 rounded-3 text-white shadow-sm`}>
                  <stat.icon size={24} />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="row g-4 mb-4">
        <div className="col-12 col-lg-7">
          <div className="card border-0 shadow-sm p-4 h-100">
            <h5 className="fw-bold mb-4">Revenue Growth</h5>
            <div style={{ width: '100%', height: '300px' }}>
              <ResponsiveContainer>
                <LineChart data={dashboardData.revenueChart.length > 0 ? dashboardData.revenueChart : dummyRevenue}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip />
                  <Line type="monotone" dataKey="revenue" stroke="#0d6efd" strokeWidth={4} dot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-5">
          <div className="card border-0 shadow-sm p-4 h-100">
            <h5 className="fw-bold mb-4">Weekly Order Volume</h5>
            <div style={{ width: '100%', height: '300px' }}>
              <ResponsiveContainer>
                <BarChart data={dashboardData.orderChart.length > 0 ? dashboardData.orderChart : dummyOrders}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip />
                  <Bar dataKey="orders" fill="#6f42c1" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="card border-0 shadow-sm overflow-hidden">
        <div className="card-header bg-white py-3 border-0 px-4">
          <h5 className="fw-bold mb-0">Recent Transactions</h5>
        </div>
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="bg-light text-muted small">
              <tr>
                <th className="px-4 border-0 py-3">ORDER ID</th>
                <th className="border-0 py-3">CUSTOMER</th>
                <th className="border-0 py-3">AMOUNT</th>
                <th className="px-4 border-0 py-3">STATUS</th>
              </tr>
            </thead>
            <tbody>
              {dashboardData.recentTransactions.map((order) => (
                <tr key={order.id}>
                  <td className="px-4 fw-bold text-primary">{order.id}</td>
                  <td className="fw-medium text-dark">{order.customer}</td>
                  <td>${order.amount}</td>
                  <td className="px-4">
                    <span className={`${getStatusBadge(order.status)} px-3 py-1 rounded-pill fw-bold`}>
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// ទិន្នន័យគំរូ (ករណី API មិនទាន់មានទិន្នន័យ)
const dummyRevenue = [{ month: 'Jan', revenue: 100 }, { month: 'Feb', revenue: 200 }];
const dummyOrders = [{ day: 'Mon', orders: 10 }, { day: 'Tue', orders: 15 }];

export default AdminDashboard;