import { OrderItemsClient } from "@/components/staff/order-items-client";
import { apiClient } from "@/lib/api";
import { getToken } from "@/lib/auth";
import { Order, Product } from "@/lib/types";

export const metadata = {
  title: "Garçom | Pedido",
};

export default async function StaffOrderPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const token = await getToken();
  const { id } = await params;

  // Busca detalhes do pedido
  const order = await apiClient<Order>(`/orders/${id}`, {
    method: "GET",
    token: token || undefined,
  });

  // Busca lista de produtos para adicionar ao pedido (disabled = false)
  const products = await apiClient<Product[]>("/products?disabled=false", {
    method: "GET",
    token: token || undefined,
  });

  return (
    <div className="py-6">
      <OrderItemsClient order={order} products={products} />
    </div>
  );
}
