import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="text-center">
        <p className="eyebrow">Erro 404</p>
        <h1 className="mb-4 text-4xl font-bold">Página não encontrada</h1>
        <p className="mb-8 text-muted-foreground">O endereço acessado não existe ou foi alterado.</p>
        <a href="/" className="btn-primary">
          Voltar ao início
        </a>
      </div>
    </main>
  );
};

export default NotFound;
