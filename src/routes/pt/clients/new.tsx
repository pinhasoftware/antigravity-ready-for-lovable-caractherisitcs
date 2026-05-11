import { createFileRoute } from '@tanstack/react-router';
import PTClientNew from '@/pages/pt/PTClientNew';

export const Route = createFileRoute('/pt/clients/new')({
  component: PTClientNew,
});
