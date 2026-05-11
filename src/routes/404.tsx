import { createFileRoute, Link } from '@tanstack/react-router';

function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background px-6 text-center">
      <p className="text-8xl font-black tracking-tighter text-primary">404</p>
      <div>
        <h1 className="text-2xl font-bold">Página não encontrada</h1>
        <p className="mt-2 text-sm text-muted-foreground">O endereço que procuras não existe.</p>
      </div>
      <Link to="/" className="rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow">
        Voltar ao início
      </Link>
    </div>
  );
}

export const Route = createFileRoute('/404')({
  component: NotFound,
});
