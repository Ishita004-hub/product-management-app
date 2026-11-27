"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

import { ChevronRight, Circle } from "lucide-react";

import type { NavigationItem } from "@/types/navigation";

const items: NavigationItem[] = [
  { label: "Home", href: "/dashboard", icon: "Home" },
  { label: "Stores", href: "/dashboard/stores", icon: "Stores" },
  { label: "Products", href: "/dashboard/products", icon: "Products" },
  { label: "Catalogue", href: "/dashboard/catalogue", icon: "Catalogue" },
  { label: "Promotions", href: "/dashboard/promotions", icon: "Promotions" },
  { label: "Reports", href: "/dashboard/reports", icon: "Reports" },
  { label: "Docs", href: "/dashboard/documents", icon: "Docs" },
  { label: "Settings", href: "/dashboard/settings", icon: "Settings" },
];

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <aside className="flex h-full min-h-screen w-[320px] shrink-0 flex-col border-r border-[#00000014] bg-white">

      {/* Logo */}
      <div className="px-6 pt-6">
        <div className="flex h-[48px] w-[116px] items-center justify-center rounded-[5px] bg-[#108F8C]">
          <svg
            width="32"
            height="32"
            viewBox="0 0 62 62"
            fill="none"
           
          >
            <circle cx="31" cy="31" r="28" stroke="#F4E900" strokeWidth="5" />
            <circle cx="31" cy="31" r="22" stroke="#F4E900" strokeWidth="2.5" />

            <path
              d="M31 9V53M9 31H53M15.5 15.5L46.5 46.5M46.5 15.5L15.5 46.5"
              stroke="#F4E900"
              strokeWidth="3"
            />

            <circle cx="31" cy="31" r="3" fill="#F4E900" />
          </svg>

          <span className="ml-1 text-[19px] font-light leading-[17px] tracking-[1px] text-white">
            lemon
            <br />
            Inc.
          </span>
        </div>
      </div>

      {/* Divider */}
      <div
        className="mx-6 mt-4 h-0 w-[272px] shrink-0 border-t"
        style={{
          borderColor: "#00000014",
          borderWidth: "1px",
        }}
      />

      {/* Navigation */}
      <nav className="mt-3 flex-1 px-3">
        {items.map((item) => {

          // Only Products should be active
          const active =
            item.href === "/dashboard/products" &&
            (pathname === "/dashboard/products" ||
              pathname.startsWith("/dashboard/products/"));

          return (
            <Link
              key={item.label}
              href={item.href}
              onClick={onNavigate}
              className={`mb-1 flex h-[40px] items-center gap-3 rounded-[6px] px-3 transition-colors ${
                active
                  ? "bg-[#e9f6ff] text-[#168fd5]"
                  : "text-black hover:bg-[#f6f6f6]"
              }`}
            >
              {/* Active Indicator */}
              <span
                className={`box-border grid h-5 w-5 shrink-0 place-items-center rounded-[4px] border ${
                  active ? "border-[#168fd5]" : "border-[#d8d8d8]"
                }`}
              >
                {active && (
                  <Circle
                    size={8}
                    fill="#168fd5"
                    color="#168fd5"
                  />
                )}
              </span>

              {/* Menu Name */}
              <span className="font-['Work_Sans'] text-[14px] font-normal leading-[20px] tracking-normal">
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom Divider */}
      <div
        className="mx-6 h-0 w-[272px] shrink-0 border-t"
        style={{
          borderColor: "#00000014",
          borderWidth: "1px",
        }}
      />

      {/* User Profile */}
      <div className="flex items-center gap-2 px-4 py-4">

        {/* Profile Image */}
        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full">
          <Image
            src="/user.jpg"
            alt="Andy Samberg"
            fill
            className="object-cover"
            sizes="48px"
          />
        </div>

        {/* User Details */}
        <div className="min-w-0 flex-1">
          <p className="truncate font-['Work_Sans'] text-[14px] font-normal leading-[20px] text-black">
            Andy Samberg
          </p>

          <p className="truncate font-['Work_Sans'] text-[12px] font-normal leading-[20px] text-[#8C8C8C]">
            andy.samberg@gmail.com
          </p>
        </div>

        {/* Arrow */}
        <ChevronRight size={16} className="shrink-0 text-[#168fd5]" />
      </div>

    </aside>
  );
}
