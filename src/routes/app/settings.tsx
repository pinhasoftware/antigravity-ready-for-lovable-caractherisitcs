import { createFileRoute } from '@tanstack/react-router';
import ClientSettings from '@/pages/client/ClientSettings';

export const Route = createFileRoute('/app/settings')({
  component: ClientSettings,
});
