import { CreateOrderForm } from "@/components/staff/create-order-form";

export const metadata = {
  title: "Garçom | Criar Pedido",
};

export default function StaffPage() {
  return (
    <div className="mt-8">
      <CreateOrderForm />
    </div>
  );
}
