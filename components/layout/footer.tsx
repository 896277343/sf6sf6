"use client";

import { Section, Container } from "@/components/craft";
import { mainMenu, contentMenu, menuLabel } from "@/menu.config";
import { siteConfig } from "@/site.config";
import Link from "@/components/i18n/link";
import { useI18n } from "@/components/i18n/provider";
import { T, TV } from "@/components/i18n/text";

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="bg-[#303a34] text-[#d7ddd5]">
      <Section>
        <Container className="grid md:grid-cols-[1.5fr_0.5fr_0.5fr] gap-12">
          <div className="flex flex-col gap-6 not-prose">
            <Link href="/">
              <h3 className="sr-only">{siteConfig.site_name}</h3>
              <span className="font-[family-name:var(--font-display)] text-4xl font-normal text-white">SF6SF6</span>
            </Link>
            <div className="space-y-3">
              <p><TV>{siteConfig.site_description}</TV></p>
              <p className="text-sm leading-6 text-muted-foreground">
                <TV>{siteConfig.footer.summary}</TV>
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-2 text-sm">
            <h2 className="font-medium text-base">{t("website")}</h2>
            {Object.entries(mainMenu).map(([key, href]) => (
              <Link
                className="hover:underline underline-offset-4"
                key={href}
                href={href}
              >
                {menuLabel(key)}
              </Link>
            ))}
          </div>
          <div className="flex flex-col gap-2 text-sm">
            <h2 className="font-medium text-base">SF6SF6</h2>
            {Object.entries(contentMenu).map(([key, href]) => (
              <Link
                className="hover:underline underline-offset-4"
                key={href}
                href={href}
              >
                {menuLabel(key)}
              </Link>
            ))}
          </div>
        </Container>
        <Container className="border-t not-prose flex flex-col gap-6 md:flex-row md:items-center md:justify-end md:gap-2">
          <p className="text-muted-foreground">
            &copy; {siteConfig.footer.copyrightName}. {t("rights")}{" "}
            {siteConfig.footer.copyrightYears}.
          </p>
          <Link href="/privacy-policy" className="text-sm hover:underline underline-offset-4"><T id="506ff394621596dd" /></Link>
        </Container>
      </Section>
    </footer>
  );
}
