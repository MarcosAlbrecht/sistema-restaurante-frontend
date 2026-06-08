import { apiClient } from "@/lib/api";
import { getToken } from "@/lib/auth";
import { Order, Product } from "@/lib/types";
import { redirect } from "next/navigation";
import { OrderManagementClient } from "@/components/dashboard/order-management-client";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

interface OrderPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function OrderPage({ params }: OrderPageProps) {
  const token = await getToken();
  if (!token) {
    redirect("/login");
  }

  const resolvedParams = await params;
  const orderId = resolvedParams.id;

  try {
    const [order, products] = await Promise.all([
      apiClient<Order>(`/orders/${orderId}`, {
        method: "GET",
        token,
        cache: "no-store",
      }),
      apiClient<Product[]>("/products?disabled=false", {
        method: "GET",
        token,
        cache: "no-store",
      }),
    ]);

    return (
      <div className="space-y-6">
        <div>
          <Link href="/dashboard" className="inline-flex items-center text-gray-400 hover:text-white transition-colors mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar para Pedidos
          </Link>
        </div>
        <OrderManagementClient order={order} products={products} />
      </div>
    );
  } catch (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <h1 className="text-2xl font-bold text-white mb-2">Erro ao carregar pedido</h1>
        <p className="text-gray-400 mb-6">O pedido pode não existir ou houve um erro de conexão.</p>
        <Link href="/dashboard" className="text-brand-primary hover:underline">
          Voltar para o Dashboard
        </Link>
      </div>
    );
  }
}
