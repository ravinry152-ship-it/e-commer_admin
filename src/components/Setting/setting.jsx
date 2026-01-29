import React, { useState } from 'react';
import { User, Bell, Lock, Globe, ShieldCheck, Save, Camera, LogOut } from 'lucide-react';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('profile');

  // អនុគមន៍សម្រាប់ Logout
  const handleLogout = () => {
    if (window.confirm("តើអ្នកពិតជាចង់ចាកចេញមែនទេ?")) {
      localStorage.removeItem('accessToken'); // លុប Token
      window.location.href = '/login'; // បញ្ជូនទៅទំព័រ Login
    }
  };

  const tabs = [
    { id: 'profile', label: 'គណនី', icon: User },
    { id: 'security', label: 'សុវត្ថិភាព', icon: Lock },
    { id: 'notifications', label: 'ការជូនដំណឹង', icon: Bell },
    { id: 'system', label: 'ប្រព័ន្ធ', icon: Globe },
  ];

  return (
    <div className="animate-fade-in">
      <div className="mb-4">
        <h3 className="fw-bold text-dark m-0">ការកំណត់ (Settings)</h3>
        <p className="text-muted small">គ្រប់គ្រងគណនី និងការកំណត់ប្រព័ន្ធរបស់អ្នក</p>
      </div>

      <div className="row g-4">
        {/* Left Sidebar Tabs */}
        <div className="col-12 col-lg-3">
          <div className="card border-0 shadow-sm p-2 rounded-4 d-flex flex-column justify-content-between" style={{ minHeight: '350px' }}>
            <div className="nav flex-column nav-pills">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`nav-link d-flex align-items-center gap-3 py-3 px-3 mb-1 border-0 rounded-3 text-start transition-all ${
                    activeTab === tab.id ? 'bg-primary text-white shadow' : 'text-secondary hover-bg-light'
                  }`}
                >
                  <tab.icon size={18} />
                  <span className="fw-medium">{tab.label}</span>
                </button>
              ))}
            </div>

            {/* ប៊ូតុង Logout បន្ថែមនៅខាងក្រោម Sidebar */}
            <div className="mt-auto pt-3 border-top mx-2 mb-2">
              <button
                onClick={handleLogout}
                className="nav-link d-flex align-items-center gap-3 py-3 px-3 w-100 border-0 rounded-3 text-start text-danger hover-bg-danger-light transition-all"
              >
                <LogOut size={18} />
                <span className="fw-medium">ចាកចេញពីប្រព័ន្ធ</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Content Area */}
        <div className="col-12 col-lg-9">
          <div className="card border-0 shadow-sm rounded-4 p-4 p-md-5 bg-white">
            {activeTab === 'profile' && (
              <div className="animate-fade-in">
                <h5 className="fw-bold mb-4 d-flex align-items-center gap-2">
                   <User size={20} className="text-primary" /> ព័ត៌មានផ្ទាល់ខ្លួន
                </h5>
                
                {/* Avatar Upload */}
                <div className="d-flex align-items-center gap-4 mb-5">
                  <div className="position-relative">
                    <div className="profile-avatar shadow" style={{ width: '100px', height: '100px', fontSize: '2rem' }}>A</div>
                    <button className="btn btn-primary btn-sm rounded-circle position-absolute bottom-0 end-0 border-3 border-white p-2 shadow">
                      <Camera size={16} />
                    </button>
                  </div>
                  <div>
                    <h6 className="fw-bold mb-1">រូបភាពគណនី</h6>
                    <p className="text-muted small mb-0">អនុញ្ញាតប្រភេទ JPG, GIF ឬ PNG (អតិបរមា 2MB)</p>
                  </div>
                </div>

                <form className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label small fw-bold text-muted">ឈ្មោះពេញ</label>
                    <input type="text" className="form-control bg-light border-0 py-2" defaultValue="Alex Admin" />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small fw-bold text-muted">អ៊ីមែល</label>
                    <input type="email" className="form-control bg-light border-0 py-2" defaultValue="admin@example.com" />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small fw-bold text-muted">លេខទូរស័ព្ទ</label>
                    <input type="text" className="form-control bg-light border-0 py-2" defaultValue="+855 12 345 678" />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small fw-bold text-muted">តួនាទី</label>
                    <input type="text" className="form-control bg-light border-0 py-2" defaultValue="Super Admin" disabled />
                  </div>
                  <div className="col-12 mt-4 pt-3 border-top">
                    <button type="button" className="btn btn-primary px-4 py-2 d-flex align-items-center gap-2 shadow-sm">
                      <Save size={18} /> រក្សាទុកការផ្លាស់ប្តូរ
                    </button>
                  </div>
                </form>
              </div>
            )}

            {activeTab === 'security' && (
              <div className="animate-fade-in text-center py-5">
                <ShieldCheck size={60} className="text-primary opacity-25 mb-3" />
                <h5 className="fw-bold">ការកំណត់សុវត្ថិភាព</h5>
                <p className="text-muted">ផ្នែកប្តូរលេខសម្ងាត់ និងការការពារគណនីកំពុងអភិវឌ្ឍន៍...</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .hover-bg-light:hover {
          background-color: #f8f9fa;
          color: #0d6efd !important;
        }
        .hover-bg-danger-light:hover {
          background-color: #fff5f5;
          color: #dc3545 !important;
        }
        .transition-all {
          transition: all 0.2s ease-in-out;
        }
        .profile-avatar {
          background: #e9ecef;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          color: #adb5bd;
        }
      `}</style>
    </div>
  );
};

export default Settings;