import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const links = [
    { to: '/', label: 'Dashboard' },
    { to: '/personal', label: 'Company Info' },
    { to: '/hero', label: 'Hero Section' },
    { to: '/stats', label: 'Stats' },
    { to: '/work', label: 'Our Work' },
    { to: '/impact', label: 'Impact' },
    { to: '/process', label: 'Process' },
    { to: '/testimonials', label: 'Testimonials' },
    { to: '/offers', label: 'Offers' },
    { to: '/faq', label: 'FAQ' },
    { to: '/settings', label: 'Site Settings', divider: true },
    { to: '/custom-sections', label: 'Custom Sections' },
];

export default function Layout() {
    const { logout } = useAuth();

    return (
        <div className="layout">
            <aside className="sidebar">
                <div className="sidebar-header">
                    <h2>AX<span className="accent">.</span> Admin</h2>
                </div>
                <nav className="sidebar-nav">
                    {links.map(l => (
                        <span key={l.to}>
                            {l.divider && <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '12px 0' }} />}
                            <NavLink to={l.to} end className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
                                {l.label}
                            </NavLink>
                        </span>
                    ))}
                </nav>
                <button className="logout-btn" onClick={logout}>Logout</button>
            </aside>
            <main className="main-content">
                <Outlet />
            </main>
        </div>
    );
}
