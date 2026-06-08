"use client";

import { LogOut, Package, ShoppingCart, Tags } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { logoutUser } from "@/actions/auth";
import { cn } from "@/lib/utils";
import { Button } from "../ui/button";

interface SidebarProps {
  userName: string;
}

const menuItems = [
  { title: "Pedidos", href: "/dashboard", icon: ShoppingCart },
  { title: "Produtos", href: "/dashboard/products", icon: Package },
  { title: "Categorias", href: "/dashboard/categories", icon: Tags },
];

export function Sidebar({ userName }: SidebarProps) {
  const pathName = usePathname();

  return (
    <aside className="hidden lg:flex flex-col h-screen w-64 border-r border-app-border bg-app-sidebar">
      {/* HEADER */}
      <div className="border-b border-app-border p-f">
        <h2 className="text-xl font-bold text-white">
          Marcos<span className="text-brand-primary">Pizza</span>
        </h2>
        <p className="text-sm text-gray-300 mt-1">Olá, {userName}!</p>
      </div>

      {/* MENU */}
      <nav className="flex-1 p-4 space-y-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathName === item.href;
          return (
            <Link
              className={cn(
                "flex items-center gap-3 px-3 py-2 text-sm rounded-md transition-colors duration-300",
                isActive
                  ? "bg-brand-primary text-white"
                  : "hover:bg-brand-primary/40",
              )}
              href={item.href}
              key={item.title}
            >
              <Icon className="w-5 h-5" />
              {item.title}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-app-border p-4 ">
        <form action={logoutUser}>
          <Button
            type="submit"
            variant="ghost"
            className="w-full justify-start gap-3 hover:text-white hover:bg-transparent text-white"
          >
            <LogOut className="w-5 h-5" />
            Sair
          </Button>
        </form>
      </div>
    </aside>
  );
}
