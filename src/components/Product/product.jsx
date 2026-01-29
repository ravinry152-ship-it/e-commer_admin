import React, { useState, useEffect } from "react";
import { 
  PackagePlus, Search, Edit, Trash2, 
  Loader2, ChevronLeft, ChevronRight 
} from "lucide-react";
import ProductModal from "./ProductModal";
import "../style/product.css"; 
import api from "../API/api"; 

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 6; 

  const BASE_URL = "http://127.0.0.1:8000";

  // --- ១. មុខងារទាញយកទិន្នន័យផលិតផល (Read) ---
  const fetchProducts = async () => {
    try {
      setLoading(true);
      // ប្រើ api.get ជំនួស fetch (វានឹងដាក់ Header Authorization ឱ្យយើងដោយខ្លួនឯង)
      const res = await api.get("product/"); 
      const data = res.data;
      setProducts(Array.isArray(data) ? data : (data.results || []));
    } catch (err) {
      console.error("Fetch Error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProducts(); }, []);

  // --- ២. មុខងាររក្សាទុក ឬកែសម្រួល (Create/Update) ---
  const handleSaveProduct = async (formData) => {
    try {
      let response;
      if (editingProduct) {
        // ប្រើ api.put សម្រាប់ការ Update
        response = await api.put(`product/${editingProduct.product_id}/`, formData);
      } else {
        // ប្រើ api.post សម្រាប់ការបន្ថែមថ្មី
        response = await api.post("product/", formData);
      }

      if (response.status === 200 || response.status === 201) {
        alert(editingProduct ? "កែសម្រួលជោគជ័យ!" : "បន្ថែមផលិតផលជោគជ័យ!");
        setShowModal(false);
        fetchProducts();
      }
    } catch (err) {
      console.error("Submit Error:", err);
      // ទាញយកសារកំហុសពី Backend បើមាន
      const errorMsg = err.response?.data?.detail || JSON.stringify(err.response?.data);
      alert("កំហុស៖ " + errorMsg);
    }
  };

  // --- ៣. មុខងារលុបផលិតផល (Delete) ---
  const handleDeleteProduct = async (id) => {
    if (!window.confirm("តើអ្នកប្រាកដថាចង់លុបផលិតផលនេះមែនទេ?")) return;

    try {
      const res = await api.delete(`product/${id}/`);
      if (res.status === 204 || res.status === 200) {
        alert("លុបបានសម្រេច!");
        fetchProducts();
      }
    } catch (err) {
      console.error("Delete Error:", err);
      alert("មិនអាចលុបបានទេ!");
    }
  };

  // មុខងារស្វែងរក (Search)
  const filteredProducts = products.filter(p => 
    p.product_name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ការបែងចែកទំព័រ (Pagination)
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
  const currentProducts = filteredProducts.slice((currentPage - 1) * productsPerPage, currentPage * productsPerPage);

  return (
    <div className="container-fluid py-4 bg-light min-vh-100">
      {/* Header Section */}
      <div className="row align-items-center mb-4 px-3">
        <div className="col-md-6">
          <h1 className="fw-bold text-dark mb-1">គ្រប់គ្រងផលិតផល</h1>
          <p className="text-muted">បង្ហាញទិន្នន័យផលិតផលទាំងស្រុងក្នុងប្រព័ន្ធ</p>
        </div>
        <div className="col-md-6 text-md-end">
          <button className="btn btn-primary btn-lg shadow-sm rounded-3" 
            onClick={() => { setEditingProduct(null); setShowModal(true); }}>
            <PackagePlus size={20} className="me-2" /> បន្ថែមផលិតផលថ្មី
          </button>
        </div>
      </div>

      {/* Search Section */}
      <div className="row mb-4 px-3">
        <div className="col-12">
          <div className="card border-0 shadow-sm rounded-3">
            <div className="card-body p-2 d-flex align-items-center">
              <Search className="text-muted ms-3" size={20} />
              <input 
                type="text" 
                className="form-control form-control-lg border-0 shadow-none" 
                placeholder="ស្វែងរកតាមឈ្មោះផលិតផល..."
                value={searchTerm}
                onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Table Section */}
      <div className="row px-3">
        <div className="col-12">
          <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="bg-white border-bottom">
                  <tr className="text-muted">
                    <th className="py-3 ps-4">ផលិតផល</th>
                    <th className="py-3">តម្លៃ</th>
                    <th className="py-3">ស្តុក</th>
                    <th className="py-3">ស្ថានភាព</th>
                    <th className="py-3 text-end pe-4">សកម្មភាព</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr><td colSpan="5" className="text-center py-5"><Loader2 className="animate-spin text-primary" /></td></tr>
                  ) : currentProducts.length === 0 ? (
                    <tr><td colSpan="5" className="text-center py-5 text-muted">មិនមានទិន្នន័យឡើយ</td></tr>
                  ) : currentProducts.map(product => (
                    <tr key={product.product_id}>
                      <td className="ps-4">
                        <div className="d-flex align-items-center">
                          <img 
                            src={product.image ? `${BASE_URL}${product.image}` : "https://via.placeholder.com/50"} 
                            width="50" height="50" className="rounded-3 object-fit-cover shadow-sm me-3" 
                            alt={product.product_name} 
                          />
                          <div>
                            <div className="fw-bold text-dark">{product.product_name}</div>
                            <div className="small text-muted">ID: #{product.product_id}</div>
                          </div>
                        </div>
                      </td>
                      <td className="fw-bold text-primary">${Number(product.product_price).toFixed(2)}</td>
                      <td>{product.stock} ផលិតផល</td>
                      <td>
                        <span className={`badge rounded-pill ${product.stock > 5 ? 'bg-success-subtle text-success' : 'bg-warning-subtle text-warning'}`}>
                          {product.stock > 5 ? 'មានក្នុងស្តុក' : 'ស្តុកជិតអស់'}
                        </span>
                      </td>
                      <td className="text-end pe-4">
                        <button className="btn btn-light btn-sm rounded-circle me-2" 
                          onClick={() => { setEditingProduct(product); setShowModal(true); }}>
                          <Edit size={16} className="text-info" />
                        </button>
                        <button className="btn btn-light btn-sm rounded-circle" 
                          onClick={() => handleDeleteProduct(product.product_id)}>
                          <Trash2 size={16} className="text-danger" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination Footer */}
            <div className="card-footer bg-white border-0 py-3 d-flex justify-content-between align-items-center px-4">
              <span className="text-muted small">បង្ហាញ {currentProducts.length} នៃ {filteredProducts.length} ផលិតផល</span>
              <div className="d-flex align-items-center gap-3">
                <button className="btn btn-outline-secondary btn-sm rounded-pill" 
                  disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)}>
                  <ChevronLeft size={18} />
                </button>
                <span className="fw-bold text-primary">ទំព័រ {currentPage} / {totalPages || 1}</span>
                <button className="btn btn-outline-secondary btn-sm rounded-pill" 
                  disabled={currentPage === totalPages || totalPages === 0} onClick={() => setCurrentPage(p => p + 1)}>
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Component */}
      <ProductModal 
        show={showModal} 
        onHide={() => setShowModal(false)} 
        editingProduct={editingProduct} 
        onSubmit={handleSaveProduct} 
      />
    </div>
  );
};

export default Products;