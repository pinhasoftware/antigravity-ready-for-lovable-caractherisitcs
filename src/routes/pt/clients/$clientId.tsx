import { createFileRoute } from '@tanstack/react-router';
import PTClientProfile from '@/pages/pt/PTClientProfile';

export const Route = createFileRoute('/pt/clients/$clientId')({
  component: PTClientProfile,
});
