import { useState } from 'react';
import { Link, Navigate, Route, Routes } from 'react-router-dom';
import { ArrowRight, Lock } from 'lucide-react';
import Navbar from './components/layout/Navbar';
import ProtectedRoute from './components/auth/ProtectedRoute';
import { Badge, Button, Modal, Spinner, useToast } from './components/ui';
import { useTheme } from './context/ThemeContext';
import { API_BASE_URL } from './utils/assetUrl';

function FoundationPreviewPage() {
  const { theme } = useTheme();
  const toast = useToast();
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-bg text-content">
      <Navbar />

      <main className="mx-auto max-w-6xl px-6 py-20">
        <div className="max-w-2xl">
          <Badge variant="accent">Phase 5 · Design System &amp; Foundation</Badge>

          <h1 className="mt-6 font-heading text-4xl font-bold tracking-tight text-content sm:text-5xl">
            Chalk &amp; Oxblood Foundation Ready
          </h1>

          <p className="mt-4 text-base leading-relaxed text-muted">
            Theme tokens, Light/Dark persistence, Axios JWT client, Auth context,
            ProtectedRoute, asset URL helpers, and reusable UI primitives are wired and
            ready for Phase 6 (Public Portfolio UI) and Phase 7 (Admin Dashboard).
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button
              variant="primary"
              onClick={() => toast.success(`Active theme: ${theme} (persisted in localStorage)`)}
            >
              Trigger Toast
            </Button>
            <Button variant="secondary" onClick={() => setModalOpen(true)}>
              Open Modal
            </Button>
            <Link to="/admin">
              <Button variant="ghost">
                <Lock className="h-3.5 w-3.5" />
                Test Protected /admin
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </div>
        </div>

        <div className="mt-16 grid gap-6 border-t border-border pt-12 sm:grid-cols-3">
          <div className="rounded-lg border border-border bg-surface p-5">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">Theme</p>
            <p className="mt-2 font-heading text-lg font-semibold capitalize">{theme} Mode</p>
            <p className="mt-1 text-sm text-muted">
              Tokens defined solely in <code>src/styles/theme.css</code>.
            </p>
          </div>

          <div className="rounded-lg border border-border bg-surface p-5">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">API Base URL</p>
            <p className="mt-2 truncate font-mono text-sm font-medium text-accent">
              {API_BASE_URL}
            </p>
            <p className="mt-1 text-sm text-muted">
              Configured via <code>VITE_API_BASE_URL</code>.
            </p>
          </div>

          <div className="rounded-lg border border-border bg-surface p-5">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">Primitives</p>
            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              <Badge variant="default">C#</Badge>
              <Badge variant="accent">.NET 8</Badge>
              <Badge variant="success">Ready</Badge>
              <Spinner size="sm" />
            </div>
          </div>
        </div>
      </main>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Modal Primitive"
        description="Accessible dialog with Escape key handling, backdrop click, and Framer Motion transitions."
      >
        <p className="text-sm leading-relaxed text-muted">
          This reusable modal component will power certificate lightboxes, message previews,
          and Admin CMS forms in upcoming phases.
        </p>
        <div className="mt-6 flex justify-end gap-2">
          <Button variant="secondary" size="sm" onClick={() => setModalOpen(false)}>
            Close
          </Button>
        </div>
      </Modal>
    </div>
  );
}

function ProjectDetailPlaceholder() {
  return (
    <div className="min-h-screen bg-bg text-content">
      <Navbar />
      <main className="mx-auto max-w-4xl px-6 py-20">
        <Badge variant="muted">Phase 6 Route</Badge>
        <h1 className="mt-4 font-heading text-3xl font-bold">Project Detail</h1>
        <p className="mt-2 text-sm text-muted">
          This route will render the compact project showcase in Phase 6.
        </p>
        <Link to="/" className="mt-6 inline-block">
          <Button variant="secondary" size="sm">
            Back to Home
          </Button>
        </Link>
      </main>
    </div>
  );
}

function AdminLoginPlaceholder() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-bg px-6 text-content">
      <div className="w-full max-w-md rounded-lg border border-border bg-surface p-8">
        <Badge variant="accent">Admin Route Guard Verified</Badge>
        <h1 className="mt-4 font-heading text-2xl font-bold">Admin Sign In</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Unauthenticated visits to <code>/admin</code> redirect here via{' '}
          <code>ProtectedRoute</code>. The full login form and Mini CMS dashboard will be
          implemented in Phase 7.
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
        <p className="mt-2 text-sm text-muted">
          Protected admin workspace shell. Full CMS pages will be implemented in Phase 7.
        </p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<FoundationPreviewPage />} />
      <Route path="/projects/:slug" element={<ProjectDetailPlaceholder />} />
      <Route path="/admin/login" element={<AdminLoginPlaceholder />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/admin/*" element={<AdminDashboardPlaceholder />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
