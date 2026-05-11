import { createFileRoute } from '@tanstack/react-router';
import PTHome from '@/pages/pt/PTHome';

export const Route = createFileRoute('/pt/')({
  component: PTHome,
});
