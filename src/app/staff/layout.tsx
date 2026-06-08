import { requiredStaff } from "@/lib/auth";
import { LogOut } from "lucide-react";
import { logoutUser } from "@/actions/auth";

export default async function StaffLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requiredStaff();

  return (
    <div className="flex flex-col min-h-screen bg-app-background text-white">
      {/* Header do Garçom */}
      <header className="flex items-center justify-between p-4 bg-app-card border-b border-app-border">
        <div className="flex items-center gap-2 flex-col sm:flex-row">
          <span className="text-xl font-bold text-app-primary">Marcos<span className="text-brand-primary">Pizza</span></span>
          <span className="text-sm text-gray-400 ">| Garçom: {user.name}</span>
        </div>

        <form action={logoutUser}>
          <button
            type="submit"
            className="flex items-center gap-2 px-3 py-2 text-sm text-red-500 hover:bg-red-500/10 rounded-md transition-colors"
          >
            <LogOut size={18} />
            Sair
          </button>
        </form>
      </header>

      {/* Conteúdo Principal */}
      <main className="flex-1 p-4 overflow-y-auto">
        <div className="container max-w-2xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
