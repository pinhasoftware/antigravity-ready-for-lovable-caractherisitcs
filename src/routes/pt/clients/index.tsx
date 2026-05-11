import { createFileRoute } from '@tanstack/react-router';
import PTClients from '@/pages/pt/PTClients';

export const Route = createFileRoute('/pt/clients/')({
  component: PTClients,
});
