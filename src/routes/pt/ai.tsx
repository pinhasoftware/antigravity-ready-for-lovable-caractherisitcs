import { createFileRoute } from '@tanstack/react-router';
import PTAI from '@/pages/pt/PTAI';

export const Route = createFileRoute('/pt/ai')({
  component: PTAI,
});
