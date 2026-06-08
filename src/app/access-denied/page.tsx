import { Button } from "@/components/ui/button";

export default function AccessDenied() {
  return (
    <div className="flex items-center justify-center h-screen bg-app-background">
      <h1 className="text-4xl font-bold text-white">Acesso Negado</h1>
      <Button>Voltar</Button>
    </div>
  );
}
