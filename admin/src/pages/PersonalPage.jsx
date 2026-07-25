import { useEffect, useState } from 'react';
import api from '../api';

const fields = [
    { key: 'name', label: 'Company Name' },
    { key: 'shortName', label: 'Nav Wordmark' },
    { key: 'title', label: 'Tagline' },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone' },
    { key: 'location', label: 'Location' },
    { key: 'instagram', label: 'Instagram URL' },
    { key: 'youtube', label: 'YouTube URL' },
    { key: 'twitter', label: 'Twitter/X URL' },
    { key: 'linkedin', label: 'LinkedIn URL' },
];

export default function PersonalPage() {
    const [form, setForm] = useState({});
    const [saving, setSaving] = useState(false);
    const [toast, setToast] = useState('');

    useEffect(() => { api.get('/personal').then(r => setForm(r.data)).catch(() => {}); }, []);

    const save = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            await api.put('/admin/personal', form);
            setToast('Saved!');
            setTimeout(() => setToast(''), 2000);
        } catch { setToast('Error saving'); }
        setSaving(false);
    };

    return (
        <>
            <div className="page-header"><h1>Company Info</h1><p>Contact details and social links used across the site</p></div>
            <form className="card" onSubmit={save}>
                {fields.map(f => (
                    <div className="form-row" key={f.key}>
                        <label>{f.label}</label>
                        <input value={form[f.key] || ''} onChange={e => setForm({ ...form, [f.key]: e.target.value })} />
                    </div>
                ))}
                <div className="btn-group"><button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : 'Save Changes'}</button></div>
            </form>
            {toast && <div className={`toast ${toast === 'Saved!' ? 'toast-success' : 'toast-error'}`}>{toast}</div>}
        </>
    );
}
