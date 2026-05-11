import { createFileRoute } from '@tanstack/react-router';
import ClientWorkout from '@/pages/client/ClientWorkout';

export const Route = createFileRoute('/app/workout')({
  component: ClientWorkout,
});
