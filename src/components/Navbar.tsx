"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sprout, BarChart3, Brain, Activity } from "lucide-react";

const navItems = [
  { href: "/", label: "Overview", icon: Sprout },
  { href: "/dashboard", label: "Dashboard", icon: BarChart3 },
  { href: "/model", label: "Model Lab", icon: Brain },
  { href: "/features", label: "Features", icon: Activity },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <Sprout className="h-5 w-5 text-white" />
          </div>
          <div className="hidden sm:block">
            <span className="text-sm font-bold text-foreground">AUS Early Warning</span>
            <span className="ml-2 text-xs text-muted-foreground">ACML 2026</span>
          </div>
        </Link>

        <div className="flex items-center gap-1">
          {navItems.map((item) => {
            const active = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="hidden md:inline">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
