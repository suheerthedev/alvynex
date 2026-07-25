import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';

export default function DashboardPage() {
    const [counts, setCounts] = useState({});

    useEffect(() => {
        Promise.all([
            api.get('/admin/work').then(r => r.data.length),
            api.get('/admin/offers').then(r => r.data.length),
            api.get('/admin/testimonials').then(r => r.data.length),
            api.get('/admin/faq').then(r => r.data.length),
        ]).then(([work, offers, testimonials, faq]) => {
            setCounts({ work, offers, testimonials, faq });
        }).catch(() => {});
    }, []);

    return (
        <>
            <div className="page-header">
                <h1>Dashboard</h1>
                <p>Overview of your site content</p>
            </div>
            <div className="dashboard-grid">
                <Link to="/work" className="card dashboard-stat" style={{ textDecoration: 'none', color: 'inherit' }}>
                    <div className="number">{counts.work ?? '-'}</div>
                    <div className="label">Work Items</div>
                </Link>
                <Link to="/offers" className="card dashboard-stat" style={{ textDecoration: 'none', color: 'inherit' }}>
                    <div className="number">{counts.offers ?? '-'}</div>
                    <div className="label">Offers</div>
                </Link>
                <Link to="/testimonials" className="card dashboard-stat" style={{ textDecoration: 'none', color: 'inherit' }}>
                    <div className="number">{counts.testimonials ?? '-'}</div>
                    <div className="label">Testimonials</div>
                </Link>
                <Link to="/faq" className="card dashboard-stat" style={{ textDecoration: 'none', color: 'inherit' }}>
                    <div className="number">{counts.faq ?? '-'}</div>
                    <div className="label">FAQ Items</div>
                </Link>
            </div>
        </>
    );
}
