export default function NotFound() {
  return (
    <main className="grid min-h-svh place-items-center bg-sea px-6 text-center text-paper">
      <div>
        <h1 className="text-[clamp(2.4rem,6vw,4rem)]">Esta página não existe.</h1>
        <p className="mt-4 text-paper/80">O endereço pode ter mudado. Volte ao início para conhecer o flat.</p>
        <a href="/" className="btn btn-primary mt-8">Voltar ao início</a>
      </div>
    </main>
  );
}
