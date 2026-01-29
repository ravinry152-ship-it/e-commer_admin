import React, { useEffect, useState } from 'react';
import {
  ShoppingCart,
  MoreVertical,
  ChevronLeft,
  ChevronRight,
  PackageSearch,
  Loader2
} from 'lucide-react';
import 'bootstrap/dist/css/bootstrap.min.css';

// ចំណាំ៖ ត្រូវប្រាកដថាអ្នកមាន context ឬ props សម្រាប់ useLanguage
// បើមិនទាន់មាន អ្នកអាចប្រើ const lang = 'kh'; ជាបណ្តោះអាសន្ន
const lang = 'kh'; 

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const dataPerPage = 10;

  // ១. កំណត់ URL ទៅកាន់ API របស់អ្នក
  const API_URL = 'http://127.0.0.1:8000/orderitem/';

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('accessToken');
      
      const res = await fetch(API_URL, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}` 
        }
      });

      if (res.status === 401) {
        window.location.href = "/login";
        return;
      }

      const data = await res.json();
      // ត្រួតពិនិត្យថាទិន្នន័យជា Array ឬជា Object results
      setOrders(Array.isArray(data) ? data : data.results || []);
    } catch (err) {
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const indexOfLastData = currentPage * dataPerPage;
  const indexOfFirstData = indexOfLastData - dataPerPage;
  const currentOrders = orders.slice(indexOfFirstData, indexOfLastData);
  const totalPages = Math.ceil(orders.length / dataPerPage);

  if (loading) {
    return (
      <div className="d-flex flex-column align-items-center justify-content-center p-5">
        <Loader2 className="animate-spin text-primary mb-2" size={40} />
        <p className="text-muted">កំពុងទាញទិន្នន័យការបញ្ជាទិញ...</p>
      </div>
    );
  }

  return (
    <div className="card border-0 shadow-sm rounded-4 p-4 animate-fade-in">
      {/* HEADER */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h5 className="fw-bold d-flex align-items-center gap-2 mb-0">
          <ShoppingCart size={22} className="text-primary" />
          {lang === 'kh' ? 'ការគ្រប់គ្រងការបញ្ជាទិញ' : 'Orders Management'}
        </h5>
      </div>

      {/* TABLE */}
      <div className="table-responsive">
        <table className="table align-middle table-hover">
          <thead className="table-light">
            <tr>
              <th>{lang === 'kh' ? 'លេខបញ្ជាទិញ' : 'Order ID'}</th>
              <th>{lang === 'kh' ? 'អតិថិជន' : 'Customer'}</th>
              <th>{lang === 'kh' ? 'ផលិតផល' : 'Product'}</th>
              <th>{lang === 'kh' ? 'ចំនួន' : 'Qty'}</th>
              <th>{lang === 'kh' ? 'សរុប' : 'Total'}</th>
              <th>{lang === 'kh' ? 'កាលបរិច្ឆេទ' : 'Date'}</th>
              <th className="text-end">{lang === 'kh' ? 'សកម្មភាព' : 'Action'}</th>
            </tr>
          </thead>

          <tbody>
            {currentOrders.length > 0 ? (
              currentOrders.map(order => (
                <tr key={order.id}>
                  <td className="fw-bold text-dark">#{String(order.id).padStart(5, '0')}</td>
                  <td>
                    <div className="d-flex align-items-center gap-2">
                      <div className="bg-light rounded-circle p-1">👤</div>
                      <span>{order.user_email || 'អតិថិជនទូទៅ'}</span>
                    </div>
                  </td>
                  <td className="fw-semibold text-primary">
                     {/* បង្ហាញឈ្មោះផលិតផល ប្រសិនបើ API បោះមកក្នុង Object product */}
                    {order.product_name || order.product?.product_name || 'មិនស្គាល់ផលិតផល'}
                  </td>
                  <td><span className="badge bg-secondary-subtle text-dark">{order.order_qty}</span></td>
                  <td className="fw-bold text-success">${Number(order.order_price).toFixed(2)}</td>
                  <td>
                    <div className="small text-muted">
                       {new Date(order.order_datetime).toLocaleDateString('km-KH')}
                    </div>
                  </td>
                  <td className="text-end">
                    <button className="btn btn-light btn-sm rounded-3 border">
                      <MoreVertical size={16} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center py-5">
                  <PackageSearch size={48} className="text-muted mb-2" opacity={0.5} />
                  <p className="text-muted">{lang === 'kh' ? 'មិនមានទិន្នន័យបញ្ជាទិញទេ' : 'No orders found.'}</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      {orders.length > dataPerPage && (
        <div className="d-flex justify-content-between align-items-center mt-4">
          <div className="text-muted small">
            {lang === 'kh'
              ? `បង្ហាញ ${indexOfFirstData + 1} ដល់ ${Math.min(indexOfLastData, orders.length)} នៃ ${orders.length}`
              : `Showing ${indexOfFirstData + 1} to ${Math.min(indexOfLastData, orders.length)} of ${orders.length}`}
          </div>

          <div className="btn-group">
            <button
              className="btn btn-outline-secondary btn-sm px-3"
              onClick={() => setCurrentPage(p => p - 1)}
              disabled={currentPage === 1}
            >
              <ChevronLeft size={18} />
            </button>

            <button className="btn btn-primary btn-sm px-4" disabled>
              {currentPage} / {totalPages}
            </button>

            <button
              className="btn btn-outline-secondary btn-sm px-3"
              onClick={() => setCurrentPage(p => p + 1)}
              disabled={currentPage === totalPages}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Orders;