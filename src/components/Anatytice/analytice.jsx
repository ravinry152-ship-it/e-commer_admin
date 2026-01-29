import React, { useState, useEffect } from 'react';
import { TrendingUp, Users, ShoppingBag, DollarSign, Loader2 } from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend 
} from 'recharts';
import api from "../API/api"; // ប្រើ API instance ដែលមាន Refresh Token

const Analytics = () => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState({
    stats: [],
    revenueHistory: [],
    categoryData: []
  });

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      const [userRes, orderRes, itemRes] = await Promise.all([
        api.get('user/'),
        api.get('OrderSummary/'),
        api.get('orderitem/')
      ]);

      // រៀបចំទិន្នន័យសម្រាប់ Stats Cards
      const statsSummary = [
        { title: 'ចំណូលសរុប', value: `$${orderRes.data.total_revenue || 0}`, icon: <DollarSign size={24}/>, color: 'text-success' },
        { title: 'ការលក់សរុប', value: orderRes.data.total_orders || 0, icon: <ShoppingBag size={24}/>, color: 'text-primary' },
        { title: 'អតិថិជនសរុប', value: userRes.data.length, icon: <Users size={24}/>, color: 'text-info' },
        { title: 'ទំនិញលក់ចេញ', value: itemRes.data.length, icon: <TrendingUp size={24}/>, color: 'text-warning' },
      ];

      // រៀបចំទិន្នន័យសម្រាប់ Pie Chart (ឧទាហរណ៍៖ បែងចែកតាមតម្លៃទំនិញ)
      const categories = [
        { name: 'តម្លៃទាប (<$50)', value: itemRes.data.filter(i => i.price < 50).length },
        { name: 'តម្លៃមធ្យម ($50-$200)', value: itemRes.data.filter(i => i.price >= 50 && i.price <= 200).length },
        { name: 'តម្លៃខ្ពស់ (>$200)', value: itemRes.data.filter(i => i.price > 200).length },
      ];

      setData({
        stats: statsSummary,
        revenueHistory: orderRes.data.revenue_history || [],
        categoryData: categories
      });
    } catch (err) {
      console.error("Analytics Error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const COLORS = ['#0d6efd', '#6f42c1', '#fd7e14'];

  if (loading) return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <Loader2 size={40} className="animate-spin text-primary" />
    </div>
  );

  return (
    <div className="p-4 animate-fade-in">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold mb-0">របាយការណ៍វិភាគ (Analytics)</h3>
        <button onClick={fetchAnalytics} className="btn btn-sm btn-outline-primary">ធ្វើបច្ចុប្បន្នភាព</button>
      </div>
      
      {/* Stats Grid */}
      <div className="row g-3 mb-4">
        {data.stats.map((stat, index) => (
          <div key={index} className="col-md-3">
            <div className="card border-0 shadow-sm p-3 rounded-4">
              <div className="d-flex align-items-center justify-content-between">
                <div>
                  <p className="text-muted small mb-1">{stat.title}</p>
                  <h4 className="fw-bold mb-0">{stat.value}</h4>
                </div>
                <div className={`${stat.color} bg-light p-2 rounded-3`}>
                  {stat.icon}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="row g-3">
        {/* Line Chart - Revenue Flow */}
        <div className="col-md-8">
          <div className="card border-0 shadow-sm p-4 rounded-4" style={{ minHeight: '400px' }}>
            <h6 className="fw-bold mb-4 text-muted">ក្រាហ្វលំហូរចំណូល (Revenue Flow)</h6>
            <div style={{ width: '100%', height: 300 }}>
              <ResponsiveContainer>
                <LineChart data={data.revenueHistory}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip />
                  <Line type="monotone" dataKey="revenue" stroke="#0d6efd" strokeWidth={3} dot={{ r: 5 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Pie Chart - Categories */}
        <div className="col-md-4">
          <div className="card border-0 shadow-sm p-4 rounded-4" style={{ minHeight: '400px' }}>
            <h6 className="fw-bold mb-4 text-muted">ការបែងចែកតម្លៃទំនិញ (Pricing Tier)</h6>
            <div style={{ width: '100%', height: 300 }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={data.categoryData}
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {data.categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend verticalAlign="bottom" height={36}/>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;