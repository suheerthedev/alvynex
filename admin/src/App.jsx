import { Routes, Route } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import PersonalPage from './pages/PersonalPage';
import HeroPage from './pages/HeroPage';
import CrudPage from './pages/CrudPage';
import SiteSettingsPage from './pages/SiteSettingsPage';
import CustomSectionsPage from './pages/CustomSectionsPage';

export default function App() {
    return (
        <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
                <Route index element={<DashboardPage />} />
                <Route path="personal" element={<PersonalPage />} />
                <Route path="hero" element={<HeroPage />} />
                <Route path="stats" element={<CrudPage section="stats" fields={['number', 'label']} title="Stats" />} />
                <Route path="work" element={<CrudPage section="work" fields={['title', 'tag', 'tagColor', 'description', 'videoUrl', 'thumbnail']} title="Our Work" />} />
                <Route path="impact" element={<CrudPage section="impact" fields={['clientName', 'metric', 'thumbnail', 'videoUrl']} title="Impact" />} />
                <Route path="process" element={<CrudPage section="process" fields={['title', 'place', 'description']} title="Process" />} />
                <Route path="testimonials" element={<CrudPage section="testimonials" fields={['quote', 'name', 'role', 'avatar']} title="Testimonials" />} />
                <Route path="offers" element={<CrudPage section="offers" fields={['title', 'description', 'ctaText', 'ctaLink']} arrayFields={['features']} title="Offers" />} />
                <Route path="faq" element={<CrudPage section="faq" fields={['question', 'answer']} title="FAQ Items" />} />
                <Route path="settings" element={<SiteSettingsPage />} />
                <Route path="custom-sections" element={<CustomSectionsPage />} />
            </Route>
        </Routes>
    );
}
