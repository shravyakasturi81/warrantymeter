"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Ic } from "./Icons";

const navItems = [
  { href: "/", label: "Home", Icon: Ic.Home },
  { href: "/scan", label: "", Icon: Ic.Camera, isScan: true },
  { href: "/settings", label: "Settings", Icon: Ic.Settings },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 sk-tabbar">
      <div className="max-w-lg mx-auto flex justify-around w-full items-center">
        {navItems.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);

          if (item.isScan) {
            return (
              <Link key={item.href} href={item.href} className="flex flex-col items-center">
                <div
                  className="flex items-center justify-center rounded-full -mt-5"
                  style={{
                    width: 52,
                    height: 52,
                    background: "var(--green)",
                    border: "2px solid var(--green-deep)",
                    boxShadow: "0 4px 12px rgba(61,159,107,0.4)",
                    color: "#fff",
                  }}
                >
                  <item.Icon s={24} c="#fff" w={2.2} />
                </div>
              </Link>
            );
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex flex-col items-center gap-0.5"
            >
              <item.Icon
                s={22}
                c={isActive ? "var(--green-deep)" : "var(--ink-faint)"}
              />
              <span
                className="font-hand text-xs"
                style={{
                  color: isActive ? "var(--green-deep)" : "var(--ink-faint)",
                  fontWeight: isActive ? 700 : 400,
                }}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
