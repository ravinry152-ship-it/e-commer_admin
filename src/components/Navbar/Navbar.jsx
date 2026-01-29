import React, { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { Menu, X, Search, Bell, Settings, Package, LayoutDashboard, Users, ShoppingCart, BarChart3, LogOut } from 'lucide-react';

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Users', path: '/users', icon: Users },
    { name: 'Orders', path: '/orders', icon: ShoppingCart },
    { name: 'Products', path: '/products', icon: Package },
    { name: 'Analytics', path: '/analytics', icon: BarChart3 },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  return (
    <>
      <style>{`
        /* Custom Sidebar Styling */
        .sidebar-link {
          margin: 4px 12px;
          border-radius: 8px;
          color: #adb5bd !important;
          text-decoration: none !important;
          transition: 0.25s ease;
          display: flex;
          align-items: center;
          gap: 12px;
          font-weight: 500;
        }
        
        .sidebar-link:hover {
          background-color: rgba(255, 255, 255, 0.05);
          color: #fff !important;
          transform: translateX(5px);
        }

        .sidebar-link.active {
          background-color: #0d6efd !important;
          color: #fff !important;
          box-shadow: 0 4px 12px rgba(13, 110, 253, 0.3);
        }

        .profile-avatar {
          width: 38px;
          height: 38px;
          background: linear-gradient(45deg, #0d6efd, #0dcaf0);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: bold;
        }
      `}</style>

      <div className="d-flex vw-100 vh-100 bg-light overflow-hidden">
        {/* Sidebar */}
        <aside 
          className="bg-dark text-white shadow-lg" 
          style={{ width: sidebarOpen ? '260px' : '0', transition: '0.35s cubic-bezier(0.4, 0, 0.2, 1)', overflow: 'hidden', zIndex: 1050 }}
        >
          <div className="p-4 mb-3 border-bottom border-secondary border-opacity-25">
            <h4 className="fw-bold d-flex align-items-center gap-2 m-0">
              <div className="bg-primary rounded p-1 shadow-sm"><Package size={22} color="white" /></div> 
              <span className="text-white">AdminPro</span>
            </h4>
          </div>

          <div className="nav flex-column">
            {navItems.map((item) => (
              <NavLink 
                key={item.name} 
                to={item.path}
                className={({ isActive }) => `sidebar-link px-3 py-2.5 ${isActive ? 'active' : ''}`}
              >
                <item.icon size={19} /> {item.name}
              </NavLink>
            ))}
          </div>

          {/* Logout Section at bottom of sidebar */}
          <div className="mt-auto p-4 border-top border-secondary border-opacity-25 position-absolute bottom-0 w-100">
            <button className="btn btn-link text-secondary text-decoration-none d-flex align-items-center gap-2 p-0 hover-white">
            </button>
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="flex-grow-1 overflow-auto d-flex flex-column">
          {/* Header */}
          <header className="bg-white border-bottom sticky-top shadow-sm px-4 py-2 d-flex justify-content-between align-items-center">
            <div className="d-flex align-items-center gap-3">
              <button 
                onClick={() => setSidebarOpen(!sidebarOpen)} 
                className="btn btn-light rounded-circle shadow-sm p-2"
              >
                {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
              </button>

              {/* Search Bar - Hidden on Mobile */}
              <div className="input-group d-none d-lg-flex border rounded-pill overflow-hidden bg-light" style={{ width: '320px' }}>
                <span className="input-group-text bg-transparent border-0 ps-3">
                  <Search size={16} className="text-muted" />
                </span>
                <input 
                  type="text" 
                  className="form-control bg-transparent border-0 shadow-none" 
                  placeholder="ស្វែងរកទិន្នន័យ..." 
                />
              </div>
            </div>

            <div className="d-flex align-items-center gap-3">
              {/* Notification & Settings */}
              <div className="d-flex gap-2">
                <button className="btn btn-light rounded-circle position-relative p-2 border shadow-sm">
                  <Bell size={20} className="text-secondary" />
                  <span className="position-absolute top-0 start-100 translate-middle p-1 bg-danger border border-light rounded-circle"></span>
                </button>
                <button className="btn btn-light rounded-circle p-2 border shadow-sm">
                  <Settings size={20} className="text-secondary" />
                </button>
              </div>

              <div className="vr mx-1 my-2 text-muted opacity-25"></div>

              {/* Profile User */}
              <div className="d-flex align-items-center gap-2 ps-2" style={{ cursor: 'pointer' }}>
                <div className="text-end d-none d-md-block">
                  <div className="fw-bold small" style={{ color: '#333' }}>Alex Admin</div>
                  <div className="text-muted" style={{ fontSize: '11px' }}>អ្នកគ្រប់គ្រង</div>
                </div>
                <div className="profile-avatar shadow-sm">A</div>
              </div>
            </div>
          </header>

          {/* Page Content Holder */}
          <main className="p-4 animate-fade-in" style={{ backgroundColor: '#f8f9fa', minHeight: 'calc(100vh - 60px)' }}>
            <div className="container-fluid p-0">
               <Outlet />
            </div>
          </main>
        </div>
      </div>
    </>
  );
};

export default AdminLayout;