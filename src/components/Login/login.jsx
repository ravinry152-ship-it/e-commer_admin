import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, User, Mail, Loader2, AlertCircle } from 'lucide-react';

const Login = () => {
  const [formData, setFormData] = useState({ 
    username: '', 
    email: '', 
    password: '' 
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const refreshToken = async () => {
  try {
    const refresh = localStorage.getItem('refreshToken');
    const response = await fetch('http://127.0.0.1:8000/api/token/refresh/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh: refresh }),
    });

    const data = await response.json();
    if (response.ok) {
      localStorage.setItem('accessToken', data.access);
      return data.access;
    } else {
      // បើ Refresh លែងបាន ត្រូវឱ្យ User Login ម្តងទៀត
      localStorage.clear();
      window.location.href = '/login';
    }
  } catch (err) {
    console.error("Refresh Error", err);
  }
};

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('http://127.0.0.1:8000/login/', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: formData.username.trim(),
          email: formData.email.trim(),
          password: formData.password.trim()
        }),
      });

      const data = await response.json();

if (response.ok) {
  console.log("Login Success Data:", data);

  const access = data.access || data.token; 
  const refresh = data.refresh; // ទាញយក Refresh Token ពី Server

  if (access) {
    localStorage.setItem('accessToken', access);
    
    // បន្ថែមការរក្សាទុក Refresh Token
    if (refresh) {
      localStorage.setItem('refreshToken', refresh);
    }

    if(data.user) localStorage.setItem('userInfo', JSON.stringify(data.user));
    window.location.href = '/dashboard'; 
  }
} else {
        // បង្ហាញសារកំហុសពី Server (ដូចជា Password ខុស ឬ User មិនមាន)
        setError(data.detail || data.error || "ការចូលប្រើប្រាស់មិនត្រឹមត្រូវ");
      }
    } catch (err) {
      console.error("Login Error:", err);
      setError('មិនអាចភ្ជាប់ទៅកាន់ Server បានទេ សូមព្យាយាមម្តងទៀត');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="vh-100 d-flex align-items-center justify-content-center bg-light">
      <div className="card border-0 shadow-lg rounded-4 overflow-hidden" style={{ maxWidth: '400px', width: '95%' }}>
        <div className="bg-primary p-4 text-center text-white">
          <div className="bg-white d-inline-block p-3 rounded-circle text-primary mb-3 shadow-sm">
            <Lock size={32} />
          </div>
          <h4 className="fw-bold m-0">AdminPro Login</h4>
        </div>

        <div className="card-body p-4">
          {error && (
            <div className="alert alert-danger d-flex align-items-center gap-2 py-2 small border-0 shadow-sm mb-4">
              <AlertCircle size={16} /> 
              <span style={{wordBreak: 'break-word'}}>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin}>
            <div className="mb-3">
              <label className="form-label small fw-bold text-secondary">Username</label>
              <div className="input-group border rounded-3 overflow-hidden bg-light">
                <span className="input-group-text bg-transparent border-0 pe-0">
                  <User size={18} className="text-muted" />
                </span>
                <input
                  type="text" name="username"
                  className="form-control border-0 bg-transparent shadow-none py-2"
                  placeholder="Username" required
                  value={formData.username}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label small fw-bold text-secondary">Email Address</label>
              <div className="input-group border rounded-3 overflow-hidden bg-light">
                <span className="input-group-text bg-transparent border-0 pe-0">
                  <Mail size={18} className="text-muted" />
                </span>
                <input
                  type="email" name="email"
                  className="form-control border-0 bg-transparent shadow-none py-2"
                  placeholder="Email" required
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="form-label small fw-bold text-secondary">Password</label>
              <div className="input-group border rounded-3 overflow-hidden bg-light">
                <span className="input-group-text bg-transparent border-0 pe-0">
                  <Lock size={18} className="text-muted" />
                </span>
                <input
                  type="password" name="password"
                  className="form-control border-0 bg-transparent shadow-none py-2"
                  placeholder="Password" required
                  value={formData.password}
                  onChange={handleChange}
                />
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn btn-primary w-100 py-2 fw-bold d-flex align-items-center justify-content-center gap-2">
              {loading ? <Loader2 size={18} className="animate-spin" /> : 'ចូលប្រើប្រាស់'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;