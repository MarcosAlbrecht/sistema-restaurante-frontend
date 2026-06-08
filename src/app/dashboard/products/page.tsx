import { ProductForm } from "@/components/dashboard/product-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { apiClient } from "@/lib/api";
import { getToken } from "@/lib/auth";
import { Category, Product } from "@/lib/types";
import { Package } from "lucide-react";
import Image from "next/image";

export default async function Products() {
  const token = await getToken();

  let products: Product[] = [];
  let categories: Category[] = [];

  try {
    const [fetchedProducts, fetchedCategories] = await Promise.all([
      apiClient<Product[]>("/products", {
        method: "GET",
        token: token!,
      }),
      apiClient<Category[]>("/categories", {
        method: "GET",
        token: token!,
      }),
    ]);
    products = fetchedProducts;
    categories = fetchedCategories;
  } catch (error) {
    console.error("Erro ao buscar dados", error);
  }

  function formatCurrency(value: number) {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value / 100);
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">
            Produtos
          </h1>
          <p className="text-sm sm:text-base mt-1 text-gray-400">
            Gerencie os produtos do seu cardápio
          </p>
        </div>
        <ProductForm categories={categories} />
      </div>

      {products && products.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {products.map((product) => (
            <Card
              key={product.id}
              className="bg-app-card border-app-border transition-shadow hover:shadow-md text-white overflow-hidden flex flex-col"
            >
              <div className="w-full h-48 px-4 pb-0">
                <div className="w-full h-full relative">
                  <div className="absolute top-2 right-2 z-10 bg-brand-primary text-white text-xs font-bold px-2 py-1 rounded-md shadow-sm">
                    {categories.find((c) => c.id === product.category_id)
                      ?.name || "Sem categoria"}
                  </div>
                  {product.banner ? (
                    <Image
                      src={product.banner}
                      alt={product.name}
                      fill
                      className="object-cover rounded-lg"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-app-background rounded-lg border border-app-border">
                      <Package className="w-10 h-10 text-gray-500" />
                    </div>
                  )}
                </div>
              </div>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-bold">
                  {product.name}
                </CardTitle>
                <div className="text-sm text-gray-400 h-10 overflow-hidden line-clamp-2">
                  {product.description}
                </div>
              </CardHeader>
              <CardContent className="mt-auto">
                <div className="flex items-center justify-between mt-2">
                  <span className="text-brand-primary font-semibold text-lg">
                    {formatCurrency(product.price)}
                  </span>
                  <span className="text-xs bg-gray-800 px-2 py-1 rounded-full text-gray-300">
                    ID: {product.id}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center text-muted-foreground py-10">
          Nenhum produto encontrado
        </div>
      )}
    </div>
  );
}
