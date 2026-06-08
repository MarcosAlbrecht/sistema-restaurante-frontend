"use client";

import { createProduct } from "@/actions/products";
import { Category } from "@/lib/types";
import { Plus, UploadCloud, X } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Textarea } from "../ui/textarea";

interface ProductFormProps {
  categories: Category[];
}

export function ProductForm({ categories }: ProductFormProps) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [priceDisplay, setPriceDisplay] = useState("");
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const router = useRouter();

  function handleOpenChange(isOpen: boolean) {
    setOpen(isOpen);
    if (!isOpen) {
      setTimeout(() => {
        setPreview(null);
        setPriceDisplay("");
        if (fileInputRef.current) {
          fileInputRef.current.value = "";
        }
        formRef.current?.reset();
      }, 200);
    }
  }

  function handleRemoveImage(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    setPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  function handlePriceChange(e: React.ChangeEvent<HTMLInputElement>) {
    let value = e.target.value.replace(/\D/g, "");
    if (!value) {
      setPriceDisplay("");
      return;
    }
    const formatted = (Number(value) / 100).toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
    setPriceDisplay(formatted);
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
    } else {
      setPreview(null);
    }
  }

  async function handleCreateProduct(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const cleanPrice = priceDisplay.replace(/\D/g, "");
    formData.set("price", cleanPrice);

    const res = await createProduct(formData);

    if (res.success) {
      handleOpenChange(false);
      router.refresh();
      return;
    } else {
      console.log(res.error);
    }
    setLoading(false);
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button className="bg-brand-primary hover:bg-brand-primary/90 text-white font-semibold">
          <Plus className="w-5 h-5 mr-1" />
          Novo produto
        </Button>
      </DialogTrigger>
      <DialogContent className="p-6 bg-app-card text-white sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Criar novo produto</DialogTitle>
          <DialogDescription>
            Adicione um novo produto ao seu cardápio
          </DialogDescription>
        </DialogHeader>

        <form
          ref={formRef}
          className="mt-4 space-y-4"
          onSubmit={handleCreateProduct}
        >
          <div>
            <Label htmlFor="name" className="mb-2 block">
              Nome do produto
            </Label>
            <Input
              type="text"
              id="name"
              name="name"
              required
              placeholder="Ex: Hambúrguer Artesanal"
              className="bg-app-background text-white border-app-border"
            />
          </div>

          <div>
            <Label htmlFor="price" className="mb-2 block">
              Preço
            </Label>
            <Input
              type="text"
              id="price"
              name="price"
              required
              value={priceDisplay}
              onChange={handlePriceChange}
              placeholder="0,00"
              className="bg-app-background text-white border-app-border"
            />
          </div>

          <div>
            <Label htmlFor="description" className="mb-2 block">
              Descrição
            </Label>
            <Textarea
              id="description"
              name="description"
              required
              placeholder="Descreva os ingredientes..."
              className="bg-app-background text-white border-app-border resize-none"
            />
          </div>

          <div>
            <Label htmlFor="category_id" className="mb-2 block">
              Categoria
            </Label>
            <Select name="category_id" required>
              <SelectTrigger className="bg-app-background text-white border-app-border">
                <SelectValue placeholder="Selecione a categoria" />
              </SelectTrigger>
              <SelectContent className="bg-app-card border-app-border">
                {categories.map((category) => (
                  <SelectItem
                    key={category.id}
                    value={category.id.toString()}
                    className="text-white hover:bg-transparent cursor-pointer"
                  >
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="file" className="mb-2 block">
              Imagem do produto
            </Label>
            <div className="border-2 border-dashed border-app-border rounded-lg flex flex-col items-center justify-center text-center hover:border-brand-primary transition-colors bg-app-background h-37.5 relative overflow-hidden group">
              <input
                type="file"
                name="file"
                id="file"
                accept="image/*"
                required
                onChange={handleFileChange}
                ref={fileInputRef}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              />
              {preview ? (
                <>
                  <button
                    type="button"
                    onClick={handleRemoveImage}
                    className="absolute top-2 right-2 z-20 bg-black/50 hover:bg-black/60 text-white rounded-full p-1 shadow-sm transition-colors"
                    title="Remover imagem"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <Image
                    src={preview}
                    alt="Preview"
                    fill
                    className="object-cover z-0"
                    unoptimized
                  />
                </>
              ) : (
                <div className="z-0 flex flex-col items-center pointer-events-none px-4">
                  <UploadCloud className="w-8 h-8 text-gray-400 mb-2 group-hover:text-brand-primary transition-colors" />
                  <span className="text-sm text-gray-300">
                    Clique para fazer upload ou arraste uma imagem
                  </span>
                </div>
              )}
            </div>
          </div>

          <Button
            type="submit"
            className="w-full bg-brand-primary text-white hover:bg-brand-primary/90 mt-4"
            disabled={loading}
          >
            {loading ? "Salvando..." : "Salvar produto"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
