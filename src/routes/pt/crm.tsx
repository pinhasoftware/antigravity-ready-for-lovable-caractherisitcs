import { createFileRoute } from '@tanstack/react-router';
import PTCRM from '@/pages/pt/PTCRM';

export const Route = createFileRoute('/pt/crm')({
  component: PTCRM,
});
