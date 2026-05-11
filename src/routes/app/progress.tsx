import { createFileRoute } from '@tanstack/react-router';
import ClientProgress from '@/pages/client/ClientProgress';

export const Route = createFileRoute('/app/progress')({
  component: ClientProgress,
});
