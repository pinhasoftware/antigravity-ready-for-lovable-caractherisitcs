import { createFileRoute } from '@tanstack/react-router';
import ClientChat from '@/pages/client/ClientChat';

export const Route = createFileRoute('/app/chat')({
  component: ClientChat,
});
