"use client";

import { Button } from "@/components/ui/button";
import { mainMenu, menuLabel } from "@/menu.config";
import { siteConfig } from "@/site.config";
import { cn } from "@/lib/utils";
import Link from "@/components/i18n/link";
import { MobileNav } from "@/components/nav/mobile-nav";
import { LanguageSwitcher } from "@/components/i18n/language-switcher";

interface NavProps {
  className?: string;
  children?: React.ReactNode;
  id?: string;
}

export function Nav({ className, children, id }: NavProps) {
  return (
    <nav
      className={cn("z-50 bg-[#f2f1ed] text-[#242925] md:sticky md:top-0", "border-b border-[#d4d4cc]", className)}
      id={id}
    >
      <div
        id="nav-container"
        className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-8 sm:py-4 lg:px-10"
      >
        <Link
          className="hover:opacity-75 transition-all flex gap-4 items-center"
          href="/"
        >
          <span className="font-[family-name:var(--font-display)] text-3xl font-normal tracking-tight text-[#242925]">SF<span className="text-[#b54d36]">6</span>SF<span className="text-[#b54d36]">6</span></span>
          <span className="sr-only">{siteConfig.site_name}</span>
        </Link>
        {children}
        <div className="flex items-center gap-2">
          <div className="mx-2 hidden font-[family-name:var(--font-body)] lg:flex">
            {Object.entries(mainMenu).map(([key, href]) => (
              <Button key={href} asChild variant="ghost" size="sm" className="text-base font-normal">
                <Link href={href}>
                  {menuLabel(key)}
                </Link>
              </Button>
            ))}
          </div>
          <Button asChild size="lg" className="hidden rounded-none bg-[#b54d36] font-[family-name:var(--font-body)] text-white hover:bg-[#963c2a] sm:flex">
            <Link href="/contact">Request a quote</Link>
          </Button>
          <LanguageSwitcher />
          <MobileNav />
        </div>
      </div>
    </nav>
  );
}
