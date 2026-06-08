"use server";

import { apiClient } from "@/lib/api";
import { getToken } from "@/lib/auth";
import { Product } from "@/lib/types";
import { revalidatePath } from "next/cache";

export async function createProduct(formData: FormData) {
  try {
    const name = formData.get("name") as string;
    const price = formData.get("price") as string;
    const description = formData.get("description") as string;
    const category_id = formData.get("category_id") as string;
    const file = formData.get("file") as File;

    if (!name || !price || !description || !category_id || !file) {
      return { success: false, error: "Todos os campos são obrigatórios" };
    }

    const token = await getToken();

    if (!token) {
      return { success: false, error: "Erro ao autenticar usuário" };
    }

    const res = await apiClient<Product>("/products", {
      method: "POST",
      body: formData,
      token,
    });

    revalidatePath("/dashboard/products");

    return { success: true, error: "" };
  } catch (error) {
    if (error instanceof Error) {
      return { success: false, error: error.message };
    }
    return { success: false, error: "Erro ao registrar produto" };
  }
}
