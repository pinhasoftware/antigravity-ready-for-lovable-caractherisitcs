import { createFileRoute, Outlet, redirect } from '@tanstack/react-router';
import { ClientBottomNav } from '@/components/client/ClientBottomNav';
import { useAuth } from '@/contexts/AuthContext';
import { useDemo } from '@/contexts/DemoContext';

function AppLayoutGuard() {
  const { user, role, loading } = useAuth();
  const { role: demoRole } = useDemo();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  const isAllowed = demoRole === 'client' || (user && role === 'client');
  if (!isAllowed) {
    throw redirect({ to: '/login', replace: true });
  }

  return (
    <div className="relative mx-auto flex h-[100dvh] max-w-md flex-col overflow-hidden bg-background">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[280px] bg-gradient-glow" />
      <div
        className="relative flex flex-1 flex-col overflow-y-auto overscroll-none safe-top"
        style={{ paddingBottom: 'calc(4.5rem + env(safe-area-inset-bottom))' }}
      >
        <Outlet />
      </div>
      <ClientBottomNav />
    </div>
  );
}

export const Route = createFileRoute('/app')({
  component: AppLayoutGuard,
});
