import { createRootRoute, Outlet } from '@tanstack/react-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster as Sonner } from '@/components/ui/sonner';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { DemoProvider } from '@/contexts/DemoContext';
import { AuthProvider } from '@/contexts/AuthContext';
import { PTUIProvider } from '@/contexts/PTUIContext';
import { ThemeProvider, useTheme } from '@/contexts/ThemeContext';
import { PageStateProvider } from '@/contexts/PageStateContext';
import { ProfileProvider } from '@/contexts/ProfileContext';
import { useEffect, useState } from 'react';

const queryClient = new QueryClient();

function ThemedSonner() {
  const { resolved } = useTheme();
  return (
    <Sonner
      theme={resolved}
      position="top-center"
      richColors
      visibleToasts={1}
      duration={2000}
      offset="calc(env(safe-area-inset-top) + 16px)"
      mobileOffset="calc(env(safe-area-inset-top) + 12px)"
    />
  );
}

function OfflineBanner() {
  const [offline, setOffline] = useState(false);
  useEffect(() => {
    function onOffline() { setOffline(true); }
    function onOnline() { setOffline(false); }
    window.addEventListener('offline', onOffline);
    window.addEventListener('online', onOnline);
    setOffline(!navigator.onLine);
    return () => {
      window.removeEventListener('offline', onOffline);
      window.removeEventListener('online', onOnline);
    };
  }, []);
  if (!offline) return null;
  return (
    <div className="fixed left-0 right-0 top-0 z-[9999] flex items-center justify-center gap-2 bg-destructive px-4 py-2 text-xs font-semibold text-destructive-foreground shadow-md" style={{ paddingTop: 'calc(env(safe-area-inset-top) + 8px)' }}>
      <span>⚠️</span>
      <span>Sem ligação à internet — funcionalidades limitadas</span>
    </div>
  );
}

function RootComponent() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          <ProfileProvider>
            <PTUIProvider>
              <PageStateProvider>
                <DemoProvider>
                  <TooltipProvider>
                    <Toaster />
                    <ThemedSonner />
                    <OfflineBanner />
                    <Outlet />
                  </TooltipProvider>
                </DemoProvider>
              </PageStateProvider>
            </PTUIProvider>
          </ProfileProvider>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export const Route = createRootRoute({
  component: RootComponent,
});
