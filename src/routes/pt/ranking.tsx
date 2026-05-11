import { createFileRoute } from '@tanstack/react-router';
import Ranking from '@/pages/shared/Ranking';

export const Route = createFileRoute('/pt/ranking')({
  component: () => <Ranking isTrainer />,
});
