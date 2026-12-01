import { Link, Navigate, Route, Routes } from 'react-router-dom';
import ProtectedRoute from './components/auth/ProtectedRoute';
import { Badge, Button } from './components/ui';
import HomePage from './pages/HomePage';
import ProjectDetailPage from './pages/ProjectDetailPage';

function AdminLoginPlaceholder() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-bg px-6 text-content">
      <div className="w-full max-w-md rounded-lg border border-border bg-surface p-8">
        <Badge variant="accent">Admin Route Guard Verified</Badge>
        <h1 className="mt-4 font-heading text-2xl font-bold">Admin Sign In</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          The full login form and Mini CMS dashboard will be implemented in Phase 7.
        </p>
        <div className="mt-6">
          <Link to="/">
            <Button variant="secondary" size="sm">
              Return to Portfolio
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

function AdminDashboardPlaceholder() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-bg px-6 text-content">
      <div className="w-full max-w-md rounded-lg border border-border bg-surface p-8">
        <Badge variant="success">Authenticated</Badge>
        <h1 className="mt-4 font-heading text-2xl font-bold">Admin Dashboard</h1>
        <p className="mt-2 text-sm text-muted">Full CMS pages will be implemented in Phase 7.</p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/projects/:slug" element={<ProjectDetailPage />} />
      <Route path="/admin/login" element={<AdminLoginPlaceholder />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/admin/*" element={<AdminDashboardPlaceholder />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
