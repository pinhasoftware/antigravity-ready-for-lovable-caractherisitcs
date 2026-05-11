import { createFileRoute } from '@tanstack/react-router';
import ClientNutrition from '@/pages/client/ClientNutrition';

export const Route = createFileRoute('/app/nutrition')({
  component: ClientNutrition,
});
