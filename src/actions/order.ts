"use server";

import { apiClient } from "@/lib/api";
import { getToken } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export async function addItemToOrder(orderId: number, data: FormData) {
  try {
    const productId = data.get("product_id") as string;
    const amount = data.get("amount") as string;

    if (!productId || !amount) {
      return { success: false, error: "Produto e quantidade são obrigatórios" };
    }

    const token = await getToken();
    if (!token) return { success: false, error: "Usuário não autenticado" };

    await apiClient(`/orders/${orderId}/items`, {
      method: "POST",
      body: JSON.stringify({
        product_id: Number(productId),
        amount: Number(amount),
      }),
      token,
    });

    revalidatePath(`/dashboard/order/${orderId}`);
    return { success: true, error: "" };
  } catch (error) {
    return { success: false, error: "Erro ao adicionar item ao pedido" };
  }
}

export async function removeItemFromOrder(orderId: number, itemId: number) {
  try {
    const token = await getToken();
    if (!token) return { success: false, error: "Usuário não autenticado" };

    await apiClient(`/orders/items/${itemId}`, {
      method: "DELETE",
      token,
    });

    revalidatePath(`/dashboard/order/${orderId}`);
    return { success: true, error: "" };
  } catch (error) {
    return { success: false, error: "Erro ao remover item" };
  }
}

export async function sendOrderToKitchen(orderId: number) {
  try {
    const token = await getToken();
    if (!token) return { success: false, error: "Usuário não autenticado" };

    await apiClient(`/orders/${orderId}/send`, {
      method: "PATCH",
      token,
    });

    revalidatePath(`/dashboard`);
    revalidatePath(`/dashboard/order/${orderId}`);
    return { success: true, error: "" };
  } catch (error) {
    return { success: false, error: "Erro ao enviar pedido para a cozinha" };
  }
}

export async function finishOrder(orderId: number) {
  try {
    const token = await getToken();
    if (!token) return { success: false, error: "Usuário não autenticado" };

    await apiClient(`/orders/${orderId}/finish`, {
      method: "PATCH",
      token,
    });

    revalidatePath(`/dashboard`);
    revalidatePath(`/dashboard/order/${orderId}`);
    return { success: true, error: "" };
  } catch (error) {
    return { success: false, error: "Erro ao finalizar pedido" };
  }
}

export async function createOrder(
  prevState: { success: boolean; error: string; redirectTo?: string } | null,
  formData: FormData,
) {
  try {
    const table = formData.get("table");
    const name = formData.get("name");

    if (!table) {
      return { success: false, error: "O número da mesa é obrigatório" };
    }

    const token = await getToken();
    if (!token) return { success: false, error: "Usuário não autenticado" };

    const body: any = { table: Number(table) };
    if (name) {
      body.name = String(name);
    }

    const response = await apiClient<{ id: number }>("/orders", {
      method: "POST",
      body: JSON.stringify(body),
      token,
    });

    return { success: true, error: "", redirectTo: `/staff/order/${response.id}` };
  } catch (error) {
    if (error instanceof Error) {
      return { success: false, error: error.message };
    }
    return { success: false, error: "Erro ao criar pedido" };
  }
}
