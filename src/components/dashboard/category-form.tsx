"use client";

import { createCategory } from "@/actions/categories";
import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { Input } from "../ui/input";
import { Label } from "../ui/label";

export function CategoryForm() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  async function handleCreateCategory(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const res = await createCategory(formData);

    if (res.success) {
      setOpen(false);
      router.refresh();
      return;
    } else {
      console.log(res.error);
    }
  }
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-brand-primary hover:bg-brand-primary/90 text-white font-semibold">
          <Plus className="w-5 h-5 mr-1" />
          Nova categoria
        </Button>
      </DialogTrigger>
      <DialogContent className="p-6 bg-app-card text-white">
        <DialogHeader>
          <DialogTitle>Criar nova categoria</DialogTitle>
          <DialogDescription>
            Crie uma nova categoria para seus produtos
          </DialogDescription>
        </DialogHeader>

        <form className="mt-6 space-y-4" onSubmit={handleCreateCategory}>
          <div>
            <Label htmlFor="name" className="mb-2">
              Nome da categoria
            </Label>
            <Input
              type="text"
              id="name"
              name="name"
              required
              placeholder="Nome da categoria"
              className="bg-app-background text-white border-app-border"
            />
          </div>
          <Button
            type="submit"
            className="w-full bg-brand-primary text-white hover:bg-brand-primary/90"
          >
            Salvar
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
