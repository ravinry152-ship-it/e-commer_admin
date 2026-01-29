import React, { useState, useEffect } from "react";
import { 
  UserPlus, Search, ShieldCheck, UserCog, 
  Mail, Calendar, Loader2, UserMinus,
  ChevronLeft, ChevronRight 
} from "lucide-react";
import "../style/product.css"; 
import api from "../API/api"; 

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  
  // --- ១. បន្ថែម State សម្រាប់ការបែងចែកទំព័រ ---
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 6; // បង្ហាញ ៦ នាក់ក្នុងមួយទំព័រ

  const API_PATH = "user/"; 

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await api.get(API_PATH);
      const data = res.data;
      setUsers(Array.isArray(data) ? data : data.results || []);
    } catch (err) {
      console.error("Fetch users error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { 
    fetchUsers(); 
  }, []);

  // --- ២. Logic សម្រាប់ការ Search និង Pagination ---
  const filteredUsers = users.filter(user => 
    user.username?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);
  const currentUsers = filteredUsers.slice(
    (currentPage - 1) * usersPerPage, 
    currentPage * usersPerPage
  );

  return (
    <div className="products-container animate-fade-in px-4 py-4">
      {/* Header */}
      <header className="page-header mb-4">
        <div className="header-content d-flex justify-content-between align-items-center">
          <div>
            <h1 className="page-title fw-bold h3 mb-1">អ្នកប្រើប្រាស់</h1>
            <p className="page-subtitle text-muted">គ្រប់គ្រងសិទ្ធិ និងគណនីបុគ្គលិកទាំងអស់</p>
          </div>
          <button className="btn btn-primary d-flex align-items-center gap-2 px-3 py-2">
            <UserPlus size={18} /> បន្ថែមអ្នកប្រើប្រាស់
          </button>
        </div>
      </header>

      {/* Search & Filter */}
      <div className="controls-card mb-4 bg-white p-2 rounded shadow-sm">
        <div className="search-group d-flex align-items-center px-2">
          <Search size={18} className="text-muted me-2" />
          <input 
            type="text" 
            placeholder="ស្វែងរកឈ្មោះ ឬអ៊ីមែល..." 
            className="form-control border-0 shadow-none"
            onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1); // ត្រឡប់ទៅទំព័រទី១វិញពេលស្វែងរក
            }}
          />
        </div>
      </div>

      {/* Table User */}
      <div className="table-container card-elevated shadow-sm rounded-4 overflow-hidden bg-white">
        {loading ? (
          <div className="empty-state d-flex justify-content-center py-5">
            <Loader2 size={40} className="animate-spin text-primary" />
          </div>
        ) : (
          <>
            <div className="table-wrapper">
              <table className="products-table table table-hover mb-0">
                <thead className="bg-light">
                  <tr>
                    <th className="py-3 ps-4">ព័ត៌មានអ្នកប្រើប្រាស់</th>
                    <th className="py-3">តួនាទី</th>
                    <th className="py-3">ថ្ងៃចូលរួម</th>
                    <th className="py-3">ស្ថានភាព</th>
                    <th className="py-3 text-center">សកម្មភាព</th>
                  </tr>
                </thead>
                <tbody>
                  {currentUsers.length === 0 ? (
                    <tr><td colSpan="5" className="text-center py-4 text-muted">មិនមានទិន្នន័យឡើយ</td></tr>
                  ) : currentUsers.map((user) => (
                    <tr key={user.id} className="product-row align-middle">
                      <td className="ps-4">
                        <div className="product-cell d-flex align-items-center gap-3">
                          <div className="bg-primary-subtle p-2 rounded-circle text-primary">
                            <UserCog size={24} />
                          </div>
                          <div className="product-info">
                            <div className="product-name fw-bold">{user.username}</div>
                            <div className="small text-muted d-flex align-items-center gap-1">
                              <Mail size={12} /> {user.email}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className={`badge rounded-pill ${user.is_staff ? 'bg-success-subtle text-success' : 'bg-warning-subtle text-warning'} px-3`}>
                          {user.is_staff ? "Admin" : "Staff"}
                        </span>
                      </td>
                      <td>
                        <div className="small text-muted d-flex align-items-center gap-1">
                          <Calendar size={14} /> {new Date(user.date_joined).toLocaleDateString()}
                        </div>
                      </td>
                      <td>
                        <span className={`badge ${user.is_active ? 'bg-success text-white' : 'bg-danger text-white'} px-2 py-1 rounded`}>
                          {user.is_active ? "សកម្ម" : "ផ្អាក"}
                        </span>
                      </td>
                      <td className="col-actions text-center">
                        <button className="btn btn-outline-info btn-sm rounded-circle me-2"><UserCog size={18} /></button>
                        <button className="btn btn-outline-danger btn-sm rounded-circle"><UserMinus size={18} /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* --- ៣. បន្ថែមប៊ូតុងចុចឆ្វេងស្តាំ (Pagination Footer) --- */}
            <div className="card-footer bg-white border-0 py-3 d-flex justify-content-between align-items-center px-4 border-top">
              <span className="text-muted small">
                បង្ហាញ {currentUsers.length} នៃ {filteredUsers.length} នាក់
              </span>
              <div className="d-flex align-items-center gap-3">
                <button 
                  className="btn btn-outline-secondary btn-sm rounded-pill" 
                  disabled={currentPage === 1} 
                  onClick={() => setCurrentPage(p => p - 1)}
                >
                  <ChevronLeft size={18} />
                </button>
                <span className="fw-bold text-primary">ទំព័រ {currentPage} / {totalPages || 1}</span>
                <button 
                  className="btn btn-outline-secondary btn-sm rounded-pill" 
                  disabled={currentPage === totalPages || totalPages === 0} 
                  onClick={() => setCurrentPage(p => p + 1)}
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Users;