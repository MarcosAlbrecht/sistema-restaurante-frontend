"use client"
import { CategoryForm } from "@/components/dashboard/category-form";
import { Button } from "@/components/ui/button";
import { apiClient } from "@/lib/api";
import { Order } from "@/lib/types";
import { EyeIcon, RefreshCcw } from "lucide-react";
import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { formatPrice } from "@/lib/format";
import { OrderModal } from "./order-modal";

interface OrderProps {
    token: string;
}

export function Orders({ token }: OrderProps) {
    const [loading, setLoading] = useState(true)
    const [orders, setOrders] = useState<Order[]>([]);
    const [selectedOrder, setSelectedOrder] = useState<number | null>(null);

    const fetchOrders = async () => {

        try {
            const response = await apiClient<Order[]>("/orders?draft=true", {
                method: "GET",
                cache: "no-store",
                token,
            })

            const pendingOrders = response.filter(order => !order.status)

            setOrders(pendingOrders)
            setLoading(false)

        } catch (error) {
            setLoading(false)
        }

    }

    useEffect(() => {
        async function loadOrders() {
            await fetchOrders()
        }

        loadOrders();
    }, []);

    const calculateOrderTotal = (order: Order) => {
        if (!order.order_items) {
            return 0;
        }

        return order.order_items.reduce((total, item) => {
            return total + (item.amount * item.product.price);
        }, 0)
    }


    return (
        <div className="space-y-4 sm:space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-white">
                        Pedidos
                    </h1>
                    <p className="text-sm sm:text-base mt-1">Gerencie os pedidos da cozinha</p>
                </div>

                <Button className="bg-brand-primary text-white hover:bg-brand-primary/80 " onClick={fetchOrders}>
                    <RefreshCcw className="h-5 w-5" />
                </Button>
            </div>

            {loading ? (
                <div className="flex items-center justify-center gap-2">
                    <RefreshCcw className="h-5 w-5 animate-spin" />
                    <p className="text-sm text-gray-400">Carregando pedidos...</p>
                </div>
            ) : orders.length === 0 ? (
                <p className="text-sm text-gray-400">Nenhum pedido encontrado.</p>
            ) : (
                <div className="grid gap-4 md:grid-cols-2 sm:grid-cols-2 lg:grid-cols-3">
                    {orders.map(order => {
                        return (
                            <Card key={order.id} className="bg-app-card border border-app-border text-white">

                                <CardHeader>
                                    <div className="flex items-center justify-between gap-2">
                                        <CardTitle className="text-lg lg:text-xl font-bold">Mesa {order.table}</CardTitle>
                                        <Badge variant="secondary" className="text-xs select-none">produção</Badge>
                                    </div>
                                </CardHeader>

                                <CardContent className="space-y-3 sm:space-y-4 mt-auto">
                                    <div>
                                        {order.order_items && order.order_items.length > 0 && (
                                            <div className="space-y-1">
                                                {order.order_items.slice(0, 2).map(item => (
                                                    <p key={item.id} className="text-xs sm:text-sm text-gray-300 truncate">
                                                        - {item.amount}x {item.product.name}
                                                    </p>

                                                ))}
                                            </div>
                                        )}
                                    </div>

                                    <div className="flex flex-col xl:flex-row items-center justify-between pt-4 border-t border-app-border mt-auto gap-3">
                                        <div className="self-start font-semibold text-sm sm:text-base">
                                            <p className="text-sm md:text-base text-gray-400">Total</p>
                                            <p className="text-base font-bold text-brand-primary">{formatPrice(calculateOrderTotal(order))}</p>
                                        </div>
                                        <Button
                                            className="bg-brand-primary text-white hover:bg-brand-primary/80 w-full xl:w-auto"
                                            onClick={() => setSelectedOrder(order.id)}
                                        >
                                            <EyeIcon className="w-5 h-5" />
                                            Detalhes
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        )
                    })}
                </div>
            )}

            <OrderModal
                orderId={selectedOrder}
                token={token}
                onClose={async () => { setSelectedOrder(null); await fetchOrders() }}
            />
        </div>
    );
}
