"use server";

import { apiClient } from "@/lib/api";
import { removeToken, setToken } from "@/lib/auth";
import { AuthResponse, User } from "@/lib/types";
import { redirect } from "next/navigation";

export async function registerUser(
  prevState: { success: boolean; error: string; redirectTo?: string } | null,
  formData: FormData,
) {
  try {
    const data = {
      email: formData.get("email"),
      password: formData.get("password"),
      name: formData.get("name"),
    };

    await apiClient<User>("/users", {
      method: "POST",
      body: JSON.stringify(data),
    });

    return { success: true, error: "", redirectTo: "/login" };
  } catch (error) {
    if (error instanceof Error) {
      return { success: false, error: error.message };
    }

    return { success: false, error: "Erro ao registrar usuário" };
  }
}

export async function loginUser(
  prevState: { success: boolean; error: string; redirectTo?: string } | null,
  formData: FormData,
) {
  try {
    const data = {
      email: formData.get("email"),
      password: formData.get("password"),
    };

    const response = await apiClient<AuthResponse>("/login", {
      method: "POST",
      body: JSON.stringify(data),
    });

    await setToken(response.token);

    const redirectTo = response.role === "STAFF" ? "/staff" : "/dashboard";

    return { success: true, error: "", redirectTo };
  } catch (error) {
    if (error instanceof Error) {
      return {
        success: false,
        error: error.message || "Erro ao autenticar usuário",
      };
    }

    return { success: false, error: "Erro ao autenticar usuário" };
  }
}

export async function logoutUser() {
  await removeToken();
  redirect("/login");
}
