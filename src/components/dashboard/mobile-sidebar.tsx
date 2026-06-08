"use client";

import { logoutUser } from "@/actions/auth";
import { cn } from "@/lib/utils";
import { LogOut, Menu, Package, ShoppingCart, Tags } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button } from "../ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet";

const menuItems = [
  { title: "Pedidos", href: "/dashboard", icon: ShoppingCart },
  { title: "Produtos", href: "/dashboard/products", icon: Package },
  { title: "Categorias", href: "/dashboard/categories", icon: Tags },
];

export function MobileSidebar() {
  const pathName = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <div className="lg:hidden">
      <header className="sticky top-0 z-50 border-b border-app-border bg-app-card">
        <div className="flex h-16 items-center justify-between px-4">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size={"icon"}>
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>

            <SheetContent
              side="left"
              className="w-72 p-0 border-app-border bg-app-sidebar"
            >
              <SheetHeader className="border-b border-app-border p-6">
                <SheetTitle className="text-xl text-white font-bold">
                  Menu
                </SheetTitle>
              </SheetHeader>
              {/* MENU */}
              <nav className="flex-1 p-4 space-y-4">
                {menuItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathName === item.href;
                  return (
                    <Link
                      className={cn(
                        "flex items-center gap-3 px-3 py-2 text-sm rounded-md transition-colors duration-300 text-white",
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
              <div className="absolute bottom-0 w-full border-t border-app-border p-4 ">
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
            </SheetContent>
          </Sheet>
          {/* TITULO */}
          <h1 className="text-lg font-bold">
            Marcos<span className="text-brand-primary">Pizza</span>
          </h1>

          <div className="w-10"></div>
        </div>
      </header>
    </div>
  );
}
