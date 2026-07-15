"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/atoms/Icon";
import type { IconName } from "@/types/crossfit";

interface TabDef {
  href: string;
  label: string;
  icon: IconName;
}

const TABS: TabDef[] = [
  { href: "/", label: "Inicio", icon: "home" },
  { href: "/tools", label: "Herramientas", icon: "grid" },
  { href: "/rm", label: "RM", icon: "dumbbell" },
  { href: "/profile", label: "Perfil", icon: "user" },
];

export function TabBar() {
  const pathname = usePathname();
  const activeIndex = TABS.findIndex((tab) => tab.href === pathname);

  if (activeIndex === -1) return null;

  return (
    <div className="fixed z-30 bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] border-t border-border bg-surface/95 backdrop-blur px-2 pb-[max(10px,env(safe-area-inset-bottom))] pt-2">
      <div className="relative flex justify-around">
        <div
          className="absolute inset-y-0 left-0 rounded-2xl bg-surface-alt transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
          style={{
            width: `${100 / TABS.length}%`,
            transform: `translateX(${activeIndex * 100}%)`,
          }}
        />
        {TABS.map((tab) => {
          const isActive = tab.href === pathname;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className="relative flex flex-col items-center gap-1 px-2.5 py-1.5 flex-1"
            >
              <span className={"relative " + (isActive ? "text-primary" : "text-muted")}>
                <Icon name={tab.icon} size={21} />
              </span>
              <span
                className={
                  "relative text-[10px] font-semibold whitespace-nowrap " +
                  (isActive ? "text-primary" : "text-muted")
                }
              >
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
