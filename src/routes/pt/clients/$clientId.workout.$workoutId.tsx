import { createFileRoute } from '@tanstack/react-router';
import PTWorkoutBuilder from '@/pages/pt/PTWorkoutBuilder';

export const Route = createFileRoute('/pt/clients/$clientId/workout/$workoutId')({
  component: PTWorkoutBuilder,
});
