import Image from "next/image";
import Link from "@/components/i18n/link";
import type { Metadata } from "next";
import { siteConfig } from "@/site.config";

export const metadata: Metadata = {
  title: "SF6 Gas Equipment Manufacturing & On-Site Recovery Services",
  description: "SF6SF6 manufactures SF6 gas handling equipment and provides on-site SF6 recovery services. Our 200-person China service team brings operating experience into every equipment design.",
  keywords: ["SF6 equipment manufacturer", "SF6 gas equipment factory", "on-site SF6 gas recovery services", "SF6 gas recovery base", "SF6 OEM manufacturer", "GIS gas handling solution"],
  alternates: { canonical: `${siteConfig.site_domain}/factory-quality` },
};

const capabilities = [
  ["01", "Equipment manufacturing", "We build SF6 recovery and filling systems, vacuum units, analyzers, leak detectors and gas treatment equipment."],
  ["02", "Application engineering", "We specify the equipment, connections and operating sequence around the switchgear and the SF6 handling task."],
  ["03", "On-site services", "Our 200-person team carries out SF6 recovery and related gas handling work at customer sites across China."],
  ["04", "Continuous improvement", "Our service teams bring operational feedback to the factory. Our engineers turn it into better equipment and procedures for the next job."],
];
const applications = [
  ["State Grid projects", "Equipment for SF6 recovery, evacuation, filling, gas quality testing and leak detection in gas-insulated electrical assets."],
  ["Switchgear manufacturers", "SF6 handling equipment for production, factory filling, testing and commissioning of high-voltage switchgear."],
  ["Provincial recovery centers", "Integrated equipment for SF6 collection, testing, purification, regeneration, storage and cylinder handling."],
  ["Electric power research institutes", "Custom SF6 equipment and systems built for specialized testing and service requirements."],
];
const overseas = [
  ["Equipment manufacturing", "Source standard products or commission a system built to your operating requirements."],
  ["OEM / private label", "Offer equipment under your own brand, with agreed specifications, labeling and documentation."],
  ["Turnkey solutions", "Develop a complete SF6 handling or recovery-center configuration for your project."],
  ["Service capability", "Equip and train your local team to provide on-site SF6 handling and recovery services."],
];
const stages = [
  ["Understand the application", "Review the switchgear type, compartment volume, pressure range, SF6 quality requirements and site conditions."],
  ["Specify the system", "Confirm recovery, evacuation, filling, testing and connection requirements before the equipment is built."],
  ["Verify the build", "Agree on model-specific inspections, accessories and acceptance criteria for the order."],
  ["Prepare for use", "Provide the agreed documentation, training and technical support for the delivered equipment."],
];

export default function FactoryQualityPage() {
  return <div className="min-h-screen bg-[#f2f1ed] font-[family-name:var(--font-body)] text-[#242925]">
    <header className="bg-[#303a34] px-6 py-20 text-[#f2f1ed] md:py-28"><div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.05fr_.95fr] lg:items-end"><div>
      <p className="font-bold uppercase tracking-[.16em] text-[#efab92]">Factory & Quality / SF6SF6</p>
      <h1 className="mt-6 max-w-4xl font-[family-name:var(--font-display)] text-5xl font-normal leading-[1.08] md:text-7xl">Equipment built by people who work with SF₆ every day.</h1>
      <p className="mt-7 max-w-2xl text-lg leading-8 text-[#d2d8d0]">We are China's largest manufacturer of SF₆ gas equipment. We also operate the country's largest on-site SF₆ recovery service organization. Our manufacturing and service teams share what they learn, helping us build equipment that works in the field and deliver services backed by sound engineering.</p>
      <div className="mt-9 flex flex-wrap gap-3"><Link href="/contact" className="bg-[#b54d36] px-6 py-4 font-bold text-white hover:bg-[#963c2a]">Discuss a project ↗</Link><Link href="/products" className="border border-[#8b968d] px-6 py-4 font-bold text-white hover:bg-white/10">Explore equipment ↗</Link></div>
    </div><div className="relative aspect-[4/3] overflow-hidden bg-[#465249]"><Image src="/pics/products/SF6-handling-h.webp" alt="SF6 gas handling equipment for industrial service" fill priority className="object-cover" /><div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1c2720] to-transparent p-6 text-sm font-bold tracking-wide">SF₆ equipment / on-site services</div></div></div></header>

    <main><section className="border-b border-[#d4d4cc] px-6 py-12"><div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
      <div><strong className="block font-[family-name:var(--font-display)] text-4xl font-normal text-[#b54d36]">200</strong><p className="mt-2 text-sm leading-6">on-site service specialists in China</p></div>
      <div><strong className="block font-[family-name:var(--font-display)] text-4xl font-normal text-[#b54d36]">&gt;75%</strong><p className="mt-2 text-sm leading-6">of State Grid's current SF₆ equipment requirements handled by us, based on our internal estimate</p></div>
      <div><strong className="block font-[family-name:var(--font-display)] text-4xl font-normal text-[#b54d36]">One advantage</strong><p className="mt-2 text-sm leading-6">manufacturing expertise informed by hands-on SF₆ recovery work</p></div>
    </div></section>

    <section className="mx-auto max-w-7xl px-6 py-20"><div className="grid gap-10 md:grid-cols-[.7fr_1.3fr]"><div><p className="font-bold text-[#b54d36]">01 / How we work</p><h2 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-normal">Built in our factory. Proven on site.</h2><p className="mt-5 leading-7 text-[#60645e]">Our service crews see the practical challenges that specifications alone can miss: different filling connections, difficult access, recovery times and demanding site conditions. Their feedback guides our engineers. In turn, our manufacturing team gives the crews equipment and procedures designed for the work they actually do.</p></div><div className="grid gap-px border border-[#d4d4cc] bg-[#d4d4cc] sm:grid-cols-2">{capabilities.map(([number,title,copy])=><article key={title} className="bg-[#fbfaf7] p-7"><span className="text-sm font-bold text-[#b54d36]">{number}</span><h3 className="mt-7 font-[family-name:var(--font-display)] text-2xl font-normal">{title}</h3><p className="mt-3 text-sm leading-7 text-[#60645e]">{copy}</p></article>)}</div></div></section>

    <section className="bg-[#e5e8e1] px-6 py-20"><div className="mx-auto max-w-7xl"><div className="grid gap-8 md:grid-cols-2 md:items-end"><div><p className="font-bold text-[#b54d36]">02 / Experience across the sector</p><h2 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-normal">From a single service cart to a provincial recovery center.</h2></div><p className="max-w-xl leading-7 text-[#60645e]">We supply established SF₆ equipment solutions for State Grid, develop custom systems for electric power research institutes and support provincial SF₆ recovery centers. We also work with high-voltage switchgear manufacturers around the world. That breadth helps us match the equipment to the job, rather than force every customer into the same configuration.</p></div><div className="mt-10 grid gap-4 md:grid-cols-2">{applications.map(([title,copy],i)=><article key={title} className="border-t border-[#aeb7aa] bg-[#f2f1ed] p-7"><span className="text-sm font-bold text-[#b54d36]">0{i+1} / Application</span><h3 className="mt-5 font-[family-name:var(--font-display)] text-2xl font-normal">{title}</h3><p className="mt-3 text-sm leading-7 text-[#60645e]">{copy}</p></article>)}</div><div className="mt-8 flex flex-wrap gap-5 text-sm font-bold"><Link href="/applications" className="text-[#963c2a] underline underline-offset-4">View applications ↗</Link><Link href="/products" className="text-[#963c2a] underline underline-offset-4">View product range ↗</Link></div></div></section>

    <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[.9fr_1.1fr]"><div className="relative min-h-[320px] overflow-hidden bg-[#dce0d8]"><Image src="/pics/projects/gis-manufacturers-h.webp" alt="SF6 gas handling application for high-voltage switchgear manufacturing" fill className="object-cover" /></div><div><p className="font-bold text-[#b54d36]">03 / Working with international partners</p><h2 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-normal">More than equipment supply.</h2><p className="mt-5 leading-7 text-[#60645e]">Our on-site service operation is based in China. Internationally, we help partners put the same manufacturing and practical service experience to work in their own markets. Depending on your needs, we can supply equipment, manufacture under your brand, design a complete SF₆ handling solution or help establish a local on-site service team.</p><div className="mt-7 border-t border-[#bfc3ba]">{overseas.map(([title,copy])=><div key={title} className="grid gap-2 border-b border-[#bfc3ba] py-4 sm:grid-cols-[165px_1fr]"><strong>{title}</strong><p className="text-sm leading-6 text-[#60645e]">{copy}</p></div>)}</div></div></section>

    <section className="border-y border-[#d4d4cc] bg-[#fbfaf7] px-6 py-20"><div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[.75fr_1.25fr]"><div><p className="font-bold text-[#b54d36]">04 / Quality & delivery</p><h2 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-normal">The right system for the work you need to do.</h2><p className="mt-5 leading-7 text-[#60645e]">A portable SF₆ analyzer and a provincial recovery center call for very different designs and acceptance checks. We agree on the operating requirements and inspection criteria for your specific order before production begins.</p></div><div className="border-t border-[#bfc3ba]">{stages.map(([title,copy],i)=><div key={title} className="grid gap-3 border-b border-[#bfc3ba] py-5 sm:grid-cols-[40px_170px_1fr]"><span className="font-bold text-[#b54d36]">0{i+1}</span><h3 className="font-bold">{title}</h3><p className="text-sm leading-6 text-[#60645e]">{copy}</p></div>)}</div></div></section>

    <section className="mx-auto max-w-7xl px-6 py-20"><div className="grid gap-8 bg-[#303a34] p-8 text-[#f2f1ed] md:grid-cols-[1fr_auto] md:items-end md:p-12"><div><p className="font-bold text-[#efab92]">Let's discuss your project</p><h2 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-normal">Tell us about the equipment and the job.</h2><p className="mt-4 max-w-2xl leading-7 text-[#c5cbc3]">Send us the switchgear type, SF₆ compartment volume, pressure range, gas quality requirements and the work you need to perform. If you are looking for OEM production or a complete service solution, tell us about your market and team as well.</p></div><Link href="/contact" className="inline-block bg-[#b54d36] px-6 py-4 font-bold text-white hover:bg-[#963c2a]">Contact SF6SF6 ↗</Link></div></section></main>
  </div>;
}
