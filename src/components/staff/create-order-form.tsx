"use client";

import { createOrder } from "@/actions/order";
import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export function CreateOrderForm() {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(createOrder, null);

  useEffect(() => {
    if (state?.success && state.redirectTo) {
      router.push(state.redirectTo);
    }
  }, [state, router]);

  return (
    <div className="bg-app-card p-6 rounded-xl border border-app-border shadow-md">
      <h2 className="text-2xl font-semibold mb-6">Abrir Novo Pedido</h2>
      
      <form action={formAction} className="flex flex-col gap-4">
        {state?.error && (
          <div className="p-3 bg-red-500/10 border border-red-500 text-red-500 rounded-md text-sm">
            {state.error}
          </div>
        )}

        <div className="flex flex-col gap-2">
          <label htmlFor="table" className="text-sm font-medium text-gray-300">
            Número da Mesa *
          </label>
          <input
            type="number"
            id="table"
            name="table"
            required
            placeholder="Ex: 5"
            className="bg-app-background border border-app-border rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-app-primary"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-sm font-medium text-gray-300">
            Nome do Cliente (Opcional)
          </label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Ex: João Silva"
            className="bg-app-background border border-app-border rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-app-primary"
          />
        </div>

        <Button
          type="submit"
          className="mt-4 w-full"
          disabled={isPending}
        >
          {isPending ? "Criando Pedido..." : "Criar Pedido"}
        </Button>
      </form>
    </div>
  );
}
