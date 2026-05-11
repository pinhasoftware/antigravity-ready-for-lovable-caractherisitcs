import { createFileRoute } from '@tanstack/react-router';
import Ranking from '@/pages/shared/Ranking';

export const Route = createFileRoute('/app/ranking')({
  component: Ranking,
});
