import { createFileRoute } from '@tanstack/react-router';
import PTBusiness from '@/pages/pt/PTBusiness';

export const Route = createFileRoute('/pt/business')({
  component: PTBusiness,
});
