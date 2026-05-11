import { createFileRoute } from '@tanstack/react-router';
import PTSettings from '@/pages/pt/PTSettings';

export const Route = createFileRoute('/pt/settings')({
  component: PTSettings,
});
