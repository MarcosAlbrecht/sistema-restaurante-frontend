import { apiClient } from "@/lib/api";
import { Order } from "@/lib/types";
import { useEffect, useState } from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";
import { RefreshCcw } from "lucide-react";
import Link from "next/link";

interface OrderModalProps {
    orderId: number | null;
    token: string;
    onClose: () => Promise<void>;
}

export function OrderModal({ orderId, token, onClose }: OrderModalProps) {
    const [loading, setLoading] = useState(true);
    const [order, setOrder] = useState<Order | null>(null);

    const fetchOrders = async () => {
        if (!orderId) {
            setOrder(null);
            setLoading(false);
            return;
        }

        try {
            setLoading(true);
            const response = await apiClient<Order>(`/orders/${orderId}`, {
                method: "GET",
                cache: "no-store",
                token,
            });
            setOrder(response);
            setLoading(false);
            console.log(response);
        } catch (error) {
            setLoading(false);
        }
    };

    useEffect(() => {
        async function loadOrders() {
            await fetchOrders();
        }

        loadOrders();
    }, [orderId]);

    const calculateOrderTotal = (order: Order) => {
        if (!order.order_items) {
            return 0;
        }

        return order.order_items.reduce((total, item) => {
            return total + item.amount * item.product.price;
        }, 0);
    };

    return (
        <Dialog
            open={orderId !== null}
            onOpenChange={(open) => {
                if (!open) {
                    onClose();
                }
            }}
        >
            <DialogContent className="bg-app-card border border-app-border text-white sm:max-w-137.5 p-6 rounded-xl max-h-[90vh] flex flex-col">
                {loading ? (
                    <div className="flex flex-col items-center justify-center py-12 gap-3">
                        <DialogTitle className="sr-only">Carregando detalhes do pedido</DialogTitle>
                        <RefreshCcw className="h-8 w-8 animate-spin text-brand-primary" />
                        <p className="text-sm text-gray-400">Carregando detalhes do pedido...</p>
                    </div>
                ) : order ? (
                    <>
                        <DialogHeader className="shrink-0">
                            <DialogTitle className="text-2xl font-bold flex items-center gap-3">
                                Mesa {order.table}
                                <Badge
                                    variant="secondary"
                                    className="text-xs bg-gray-800 text-gray-200 border border-gray-700"
                                >
                                    {order.status ? "Finalizado" : "Em produção"}
                                </Badge>
                            </DialogTitle>
                            <DialogDescription className="text-gray-400">
                                Detalhes do pedido e itens adicionados.
                            </DialogDescription>
                        </DialogHeader>

                        <div className="py-2 flex flex-col flex-1 overflow-hidden min-h-0">
                            <h3 className="text-lg font-bold text-white mb-3 shrink-0">Itens do pedido</h3>
                            <div className="space-y-3 overflow-y-auto pr-2 custom-scrollbar flex-1">
                                {order.order_items && order.order_items.length > 0 ? (
                                    order.order_items.map((item) => (
                                        <div
                                            key={item.id}
                                            className="bg-[#12141c]/50 p-4 rounded-xl border border-gray-800 flex flex-col gap-2"
                                        >
                                            <div className="flex justify-between items-start">
                                                <span className="text-white font-bold text-base">
                                                    {item.product.name}
                                                </span>
                                                <span className="text-gray-400 text-sm">
                                                    Quantidade: {item.amount}
                                                </span>
                                            </div>

                                            <div className="flex justify-between items-end mt-1">
                                                <div className="flex flex-col gap-1">
                                                    <span className="text-gray-400 text-sm">
                                                        {formatPrice(item.product.price)} x {item.amount}
                                                    </span>
                                                </div>
                                                <span className="text-white font-bold text-base">
                                                    Subtotal: {formatPrice(item.amount * item.product.price)}
                                                </span>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-sm text-gray-400 text-center py-4">
                                        Nenhum item neste pedido.
                                    </p>
                                )}
                            </div>

                            <div className="flex justify-between items-center border-t border-app-border pt-4 mt-4 shrink-0">
                                <span className="text-gray-400 font-medium text-base">
                                    Total do pedido
                                </span>
                                <span className="text-xl lg:text-2xl font-bold text-brand-primary">
                                    {formatPrice(calculateOrderTotal(order))}
                                </span>
                            </div>
                        </div>

                        <DialogFooter className="border-t border-app-border pt-4 bg-transparent mt-2 sm:gap-3 gap-2 flex flex-col sm:flex-row -mx-6 -mb-6 px-6 pb-6 shrink-0">
                            <Button
                                variant="outline"
                                className="w-full sm:w-auto text-gray-300 border-gray-700 bg-transparent hover:bg-gray-800 hover:text-white transition-colors"
                                onClick={onClose}
                            >
                                Fechar
                            </Button>
                            <Button asChild className="w-full sm:w-auto bg-brand-primary text-white hover:bg-brand-primary/80 transition-colors">
                                <Link href={`/dashboard/order/${order.id}`}>
                                    Gerenciar Pedido
                                </Link>
                            </Button>
                        </DialogFooter>
                    </>
                ) : (
                    <div className="flex flex-col items-center justify-center py-12">
                        <DialogTitle className="sr-only">Pedido não encontrado</DialogTitle>
                        <p className="text-sm text-gray-400">Pedido não encontrado.</p>
                    </div>
                )}
            </DialogContent>
        </Dialog>
    );
}
