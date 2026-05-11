import { createFileRoute, Outlet, redirect } from '@tanstack/react-router';
import { PTBottomNav } from '@/components/pt/PTBottomNav';
import { PTSidebar } from '@/components/pt/PTSidebar';
import { useAuth } from '@/contexts/AuthContext';
import { useDemo } from '@/contexts/DemoContext';

function PTLayoutGuard() {
  const { user, role, loading } = useAuth();
  const { role: demoRole } = useDemo();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  const isAllowed = demoRole === 'trainer' || (user && role === 'trainer');
  if (!isAllowed) {
    throw redirect({ to: '/login', replace: true });
  }

  return (
    <div className="relative flex h-[100dvh] w-full overflow-hidden bg-background">
      <PTSidebar />
      <div className="relative mx-auto flex h-full w-full max-w-md flex-1 flex-col overflow-hidden md:max-w-none">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[280px] bg-gradient-glow" />
        <div className="relative flex flex-1 flex-col overflow-hidden overscroll-none safe-top pb-[calc(4.5rem+env(safe-area-inset-bottom))] md:pb-0">
          <div className="mx-auto flex h-full w-full max-w-6xl flex-1 flex-col overflow-hidden">
            <Outlet />
          </div>
        </div>
        <div className="md:hidden">
          <PTBottomNav />
        </div>
      </div>
    </div>
  );
}

export const Route = createFileRoute('/pt')({
  component: PTLayoutGuard,
});
