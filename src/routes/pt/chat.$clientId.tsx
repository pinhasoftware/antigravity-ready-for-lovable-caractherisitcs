import { createFileRoute } from '@tanstack/react-router';
import PTChat from '@/pages/pt/PTChat';

export const Route = createFileRoute('/pt/chat/$clientId')({
  component: PTChat,
});
