"use client";

import { registerUser } from "@/actions/auth";
import { useRouter } from "next/dist/client/components/navigation";
import Link from "next/link";
import { useActionState, useEffect } from "react";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";

export function RegisterForm() {
  const [state, formAction, isPending] = useActionState(registerUser, null);
  const router = useRouter();
  useEffect(() => {
    if (state?.success && state.redirectTo) {
      router.replace(state.redirectTo);
    }
  }, [state, router]);
  return (
    <Card className="w-full max-w-md p-8 bg-app-card border border-app-border mx-auto">
      <CardHeader>
        <CardTitle className=" text-white text-center text-2xl sm:text-4xl font-bold">
          Marcos<span className="text-brand-primary">Pizza</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form className="space-y-4" action={formAction}>
          <div className="space-y-1">
            <Label
              htmlFor="name"
              className="block text-sm font-medium text-white"
            >
              Nome
            </Label>
            <Input
              type="text"
              id="name"
              name="name"
              minLength={3}
              className="text-white bg-app-card mt-1 w-full border border-app-border sm:text-sm"
              placeholder="Nome completo"
            />
          </div>
          <div className="space-y-1">
            <Label
              htmlFor="email"
              className="block text-sm font-medium text-white"
            >
              Email
            </Label>
            <Input
              type="email"
              id="email"
              name="email"
              className="text-white bg-app-card mt-1 w-full border border-app-border sm:text-sm"
              placeholder="Email"
            />
          </div>
          <div className="space-y-1">
            <Label
              htmlFor="password"
              className="block text-sm font-medium text-white"
            >
              Senha
            </Label>
            <Input
              type="password"
              id="password"
              name="password"
              minLength={6}
              className="text-white bg-app-card mt-1 w-full border border-app-border sm:text-sm"
              placeholder="Senha"
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-brand-primary text-white hover:bg-brand-primary/60"
          >
            {isPending ? (
              <p className="text-center text-sm text-gray-100">
                Cadastrando...
              </p>
            ) : (
              "Cadastrar"
            )}
          </Button>

          <p className="text-center text-sm text-gray-100">
            Já tem uma conta?{" "}
            <Link href="/login" className="text-brand-primary font-semibold">
              Faça o login
            </Link>
          </p>
        </form>
      </CardContent>
    </Card>
  );
}
