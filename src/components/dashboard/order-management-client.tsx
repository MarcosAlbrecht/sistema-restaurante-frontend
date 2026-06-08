"use client";

import { Order, Product } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";
import { addItemToOrder, removeItemFromOrder, sendOrderToKitchen, finishOrder } from "@/actions/order";
import { useState, useTransition } from "react";
import { Trash2, Plus, Send, CheckCircle2 } from "lucide-react";
import { useRouter } from "next/navigation";

interface OrderManagementClientProps {
  order: Order;
  products: Product[];
}

export function OrderManagementClient({ order, products }: OrderManagementClientProps) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleAddItem = (formData: FormData) => {
    startTransition(async () => {
      const res = await addItemToOrder(order.id, formData);
      if (!res.success) {
        alert(res.error);
      }
    });
  };

  const handleRemoveItem = (itemId: number) => {
    startTransition(async () => {
      const res = await removeItemFromOrder(order.id, itemId);
      if (!res.success) {
        alert(res.error);
      }
    });
  };

  const handleSendOrder = () => {
    startTransition(async () => {
      const res = await sendOrderToKitchen(order.id);
      if (res.success) {
        router.refresh();
      } else {
        alert(res.error);
      }
    });
  };

  const handleFinishOrder = () => {
    startTransition(async () => {
      const res = await finishOrder(order.id);
      if (res.success) {
        router.push("/dashboard");
      } else {
        alert(res.error);
      }
    });
  };

  const calculateTotal = () => {
    if (!order.order_items) return 0;
    return order.order_items.reduce((total, item) => total + item.amount * item.product.price, 0);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-app-card border border-app-border p-6 rounded-xl">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-2xl font-bold text-white">Mesa {order.table}</h1>
            <Badge variant="secondary" className="bg-gray-800 text-gray-200 border-gray-700">
              {order.status ? "Finalizado" : order.draft ? "Rascunho" : "Em produção"}
            </Badge>
          </div>
          <p className="text-gray-400">Gerenciamento do pedido #{order.id}</p>
        </div>

        <div className="flex gap-3 w-full sm:w-auto">
          {order.draft && (
            <Button
              onClick={handleSendOrder}
              disabled={isPending || !order.order_items?.length}
              className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Send className="w-4 h-4 mr-2" />
              Enviar para Cozinha
            </Button>
          )}
          {!order.draft && !order.status && (
            <Button
              onClick={handleFinishOrder}
              disabled={isPending}
              className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white"
            >
              <CheckCircle2 className="w-4 h-4 mr-2" />
              Finalizar Pedido
            </Button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-app-card border border-app-border rounded-xl p-6">
            <h2 className="text-lg font-bold text-white mb-4">Itens do Pedido</h2>
            
            {order.order_items && order.order_items.length > 0 ? (
              <div className="space-y-3">
                {order.order_items.map((item) => (
                  <div key={item.id} className="bg-[#12141c]/50 p-4 rounded-xl border border-gray-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2">
                        <span className="text-brand-primary font-bold text-lg">{item.amount}x</span>
                        <span className="text-white font-bold text-base">{item.product.name}</span>
                      </div>
                      <span className="text-gray-400 text-sm">
                        {formatPrice(item.product.price)} unidade
                      </span>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-4">
                      <span className="text-white font-bold text-lg">
                        {formatPrice(item.amount * item.product.price)}
                      </span>
                      {order.draft && (
                        <Button
                          variant="ghost"
                          size="icon"
                          disabled={isPending}
                          onClick={() => handleRemoveItem(item.id)}
                          className="text-red-500 hover:text-red-400 hover:bg-red-500/10"
                        >
                          <Trash2 className="w-5 h-5" />
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-400">Nenhum item adicionado a este pedido.</p>
              </div>
            )}

            <div className="flex justify-between items-center border-t border-app-border pt-4 mt-6">
              <span className="text-gray-400 font-medium text-lg">Total</span>
              <span className="text-3xl font-bold text-brand-primary">
                {formatPrice(calculateTotal())}
              </span>
            </div>
          </div>
        </div>

        {order.draft && (
          <div className="lg:col-span-1">
            <div className="bg-app-card border border-app-border rounded-xl p-6 sticky top-6">
              <h2 className="text-lg font-bold text-white mb-4">Adicionar Item</h2>
              
              <form action={handleAddItem} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Produto</label>
                  <select 
                    name="product_id" 
                    required 
                    className="w-full bg-[#12141c]/50 border border-gray-800 rounded-lg p-3 text-white appearance-none outline-none focus:border-brand-primary transition-colors"
                  >
                    <option value="" disabled selected>Selecione um produto</option>
                    {products.map((product) => (
                      <option key={product.id} value={product.id}>
                        {product.name} - {formatPrice(product.price)}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Quantidade</label>
                  <input 
                    type="number" 
                    name="amount" 
                    min="1" 
                    defaultValue="1"
                    required
                    className="w-full bg-[#12141c]/50 border border-gray-800 rounded-lg p-3 text-white outline-none focus:border-brand-primary transition-colors"
                  />
                </div>

                <Button 
                  type="submit" 
                  disabled={isPending}
                  className="w-full bg-brand-primary text-white hover:bg-brand-primary/80"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Adicionar
                </Button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
