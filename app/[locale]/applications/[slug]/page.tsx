import Image from "next/image";
import Link from "@/components/i18n/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { applicationPages, getApplicationPage } from "@/lib/sf6-applications";
import { siteConfig } from "@/site.config";
import UgssContent from "./ugss-content";
import RecoveryCenterContent from "./recovery-center-content";
import GisFactoryContent from "./gis-factory-content";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return applicationPages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getApplicationPage(slug);
  if (!page) return {};
  return {
    title: page.title,
    description: page.description,
    keywords: [page.title, "SF6 gas equipment", "SF6 gas handling system", page.shortTitle],
    alternates: { canonical: `${siteConfig.site_domain}/applications/${page.slug}` },
    openGraph: { title: page.title, description: page.description, images: [{ url: page.image, alt: page.imageAlt }] },
  };
}

export default async function ApplicationDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const page = getApplicationPage(slug);
  if (!page) notFound();
  if (slug === "underground-substation-sf6-systems") return <UgssContent />;
  if (slug === "sf6-recovery-regeneration-centers") return <RecoveryCenterContent />;
  if (slug === "gis-manufacturing-gas-reuse") return <GisFactoryContent />;
  const currentIndex = applicationPages.findIndex((item) => item.slug === slug);
  const next = applicationPages[(currentIndex + 1) % applicationPages.length];

  return <article className="min-h-screen bg-[#f2f1ed] font-[family-name:var(--font-body)] text-[#242925]">
    <header className="border-b border-[#d4d4cc] px-6 py-16 md:py-20"><div className="mx-auto max-w-7xl">
      <Link href="/applications" className="text-sm font-bold text-[#b54d36]">← All applications</Link>
      <p className="mt-10 text-sm font-bold uppercase tracking-[.14em] text-[#b54d36]">{page.eyebrow}</p>
      <h1 className="mt-4 max-w-5xl font-[family-name:var(--font-display)] text-4xl font-normal leading-[1.1] md:text-6xl">{page.title}</h1>
      <p className="mt-6 max-w-3xl text-lg leading-8 text-[#60645e]">{page.description}</p>
      <div className="mt-9 flex flex-wrap gap-3"><a href="#system" className="bg-[#b54d36] px-6 py-4 font-bold text-white hover:bg-[#963c2a]">Explore the system ↓</a><Link href="/contact" className="border border-[#aeb7aa] px-6 py-4 font-bold hover:bg-[#e5e8e1]">Discuss your project ↗</Link></div>
      {slug === "gis-gil-maintenance-services" && <Link href="/applications/gis-maintenance-process" className="mt-7 inline-block text-sm font-bold text-[#b54d36] hover:text-[#963c2a]">Follow the full GIS maintenance process ↗</Link>}
      {slug === "uhv-gil-rapid-filling-recovery" && <Link href="/applications/uhv-gil-modular-gas-process" className="mt-7 inline-block text-sm font-bold text-[#b54d36] hover:text-[#963c2a]">Solution process ↗</Link>}
    </div></header>

    <div className="mx-auto max-w-7xl px-6 pt-8"><div className="relative aspect-[16/7] min-h-[280px] overflow-hidden bg-[#dce0d8]"><Image src={page.image} alt={page.imageAlt} fill priority sizes="(max-width: 1280px) 100vw, 1280px" className="object-cover" /></div></div>

    <section className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-2"><div><p className="text-sm font-bold text-[#b54d36]">The operating challenge</p><h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-normal md:text-4xl">Start with the work, then size the equipment.</h2><p className="mt-5 leading-8 text-[#60645e]">{page.challenge}</p></div><div className="border-l-2 border-[#b54d36] bg-[#fbfaf7] p-7 md:p-9"><p className="text-sm font-bold text-[#b54d36]">Our system approach</p><p className="mt-4 text-lg leading-8">{page.approach}</p></div></section>

    <section id="system" className="bg-[#e5e8e1] px-6 py-20"><div className="mx-auto max-w-7xl"><p className="text-sm font-bold text-[#b54d36]">Process / {page.shortTitle}</p><h2 className="mt-4 max-w-3xl font-[family-name:var(--font-display)] text-3xl font-normal md:text-4xl">How the system works</h2><div className="mt-10 grid gap-px border border-[#c4cbc1] bg-[#c4cbc1] md:grid-cols-2 xl:grid-cols-4">{page.workflow.map((step, index) => <div key={step.title} className="bg-[#f2f1ed] p-7"><span className="text-sm font-bold text-[#b54d36]">0{index + 1}</span><h3 className="mt-7 font-[family-name:var(--font-display)] text-2xl font-normal">{step.title}</h3><p className="mt-4 text-sm leading-7 text-[#60645e]">{step.detail}</p></div>)}</div></div></section>

    <section className="mx-auto max-w-7xl px-6 py-20"><div className="grid gap-8 md:grid-cols-[.7fr_1.3fr]"><div><p className="text-sm font-bold text-[#b54d36]">Equipment / {page.shortTitle}</p><h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-normal md:text-4xl">Products in the system</h2><p className="mt-5 leading-7 text-[#60645e]">These are the equipment categories typically involved. The final combination depends on the gas process and the site or production-line requirements.</p></div><div className="grid gap-4 sm:grid-cols-2">{page.products.map((product) => <Link key={product.name} href={product.href} className="group border border-[#d4d4cc] bg-[#fbfaf7] p-5 hover:border-[#b54d36]"><div className="relative h-40 bg-[#eceee8]"><Image src={product.image} alt={product.name} fill sizes="(max-width: 640px) 100vw, 300px" className="object-contain p-2" /></div><h3 className="mt-5 font-[family-name:var(--font-display)] text-xl font-normal group-hover:text-[#963c2a]">{product.name} ↗</h3><p className="mt-2 text-sm leading-6 text-[#60645e]">{product.role}</p></Link>)}</div></div></section>

    <section className="border-y border-[#d4d4cc] bg-[#fbfaf7] px-6 py-20"><div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[.7fr_1.3fr]"><div><p className="text-sm font-bold text-[#b54d36]">Engineering inputs</p><h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-normal md:text-4xl">What sets the configuration</h2><p className="mt-5 leading-7 text-[#60645e]">The system is specified around measurable site and process requirements. These decisions affect capacity, connections, storage and the operating sequence.</p></div><div className="border-t border-[#bfc3ba]">{page.decisions.map((item, index) => <div key={item.title} className="grid gap-3 border-b border-[#bfc3ba] py-5 sm:grid-cols-[40px_180px_1fr]"><span className="font-bold text-[#b54d36]">0{index + 1}</span><h3 className="font-bold">{item.title}</h3><p className="text-sm leading-6 text-[#60645e]">{item.detail}</p></div>)}</div></div></section>

    <section className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-2"><div><p className="text-sm font-bold text-[#b54d36]">Plan a project</p><h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-normal md:text-4xl">Information to send us</h2><p className="mt-5 leading-7 text-[#60645e]">A drawing or existing equipment list is useful, but the basics below are enough to start a technical discussion.</p><ul className="mt-7 border-t border-[#bfc3ba]">{page.inputs.map((input) => <li key={input} className="border-b border-[#bfc3ba] py-4 text-sm leading-6">{input}</li>)}</ul><Link href="/contact" className="mt-8 inline-block bg-[#b54d36] px-6 py-4 font-bold text-white hover:bg-[#963c2a]">Request a configuration review ↗</Link></div><div><p className="text-sm font-bold text-[#b54d36]">Common questions</p><h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-normal md:text-4xl">Before you specify the system</h2><div className="mt-7 border-t border-[#bfc3ba]">{page.questions.map((item) => <details key={item.question} className="group border-b border-[#bfc3ba] py-5"><summary className="flex cursor-pointer list-none justify-between gap-6 font-bold leading-6">{item.question}<span aria-hidden="true" className="text-[#b54d36] group-open:rotate-45">+</span></summary><p className="mt-4 pr-5 text-sm leading-7 text-[#60645e]">{item.answer}</p></details>)}</div></div></section>

    <nav aria-label="Application pages" className="border-t border-[#d4d4cc] bg-[#303a34] px-6 py-10 text-white"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5"><div><span className="text-xs font-bold uppercase tracking-[.15em] text-[#efab92]">Next application</span><h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-normal">{next.shortTitle}</h2></div><Link href={`/applications/${next.slug}`} className="border border-white/40 px-6 py-4 font-bold hover:bg-white/10">Explore next application ↗</Link></div></nav>
  </article>;
}
