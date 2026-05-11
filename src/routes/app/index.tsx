import { createFileRoute } from '@tanstack/react-router';
import ClientHome from '@/pages/client/ClientHome';

export const Route = createFileRoute('/app/')({
  component: ClientHome,
});
