import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { apiClient } from "./api";
import { User } from "./types";
const COOKIE_NAME = "auth_token";

export async function getToken(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get(COOKIE_NAME)?.value || null;
}

export async function setToken(token: string) {
  const cookieStore = await cookies();
  await cookieStore.set({
    name: COOKIE_NAME,
    value: token,
    maxAge: 60 * 60 * 24 * 30, // 30 dias
    path: "/",
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
  });
}

export async function removeToken() {
  const cookieStore = await cookies();
  await cookieStore.delete(COOKIE_NAME);
}

export async function isAuthenticated(): Promise<User | null> {
  try {
    const token = await getToken();
    if (!token) {
      return null;
    }

    const user = await apiClient<User>("/users/me", {
      method: "GET",
      token: token,
    });

    return user;
  } catch (error) {
    await removeToken();
    return null;
  }
}

export async function requiredAdmin(): Promise<User> {
  const user = await isAuthenticated();
  if (!user || user.role !== "ADMIN") {
    redirect("/access-denied");
  }
  return user;
}

export async function requiredStaff(): Promise<User> {
  const user = await isAuthenticated();
  if (!user || user.role !== "STAFF") {
    // If they are admin, maybe let them see the staff page too?
    if (user?.role === "ADMIN") {
      return user;
    }
    redirect("/access-denied");
  }
  return user;
}
