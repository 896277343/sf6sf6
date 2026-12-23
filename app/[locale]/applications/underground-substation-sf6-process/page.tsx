import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/i18n/link";
import { siteConfig } from "@/site.config";
import styles from "../gis-maintenance-process/process.module.css";

export const metadata: Metadata = {
  title: "Underground Substation SF6 Gas Safety Process",
  description: "How an underground substation SF6 gas safety system links low-level leak detection, collection ducts, ventilation interlocks, gas separation, storage and verified reuse.",
  alternates: { canonical: `${siteConfig.site_domain}/applications/underground-substation-sf6-process` },
};

const steps = [
  {
    id: "detect", number: "01", label: "Detection / equipment zones",
    title: "Detect SF₆ close to the source",
    copy: "Install fixed SF6-RM1013 SF₆ leak detection transmitters around SF₆-filled equipment and at low-level accumulation points. The layout follows the actual equipment, floor levels and airflow. The transmitters monitor ppm-level SF₆ concentration; independent oxygen monitoring protects occupied areas.",
    check: "Output: zone identity, SF₆ reading, oxygen status and alarm signal",
    image: "/pics/products/sf6-room-monitor.webp", alt: "Fixed SF6-RM1013 SF6 room monitoring equipment", product: "SF₆ room monitoring", href: "/products/sf6-room-monitor",
  },
  {
    id: "collect", number: "02", label: "Low-level capture route",
    title: "Collect leaked gas through low-level pipework",
    copy: "Place collection inlets and pipework along the lower wall and other identified low points. The collection branches connect the affected equipment zones to the central SF₆ treatment system. Inlet positions and pipe routes are set from the room survey so the capture path reaches the places where leaked SF₆ can accumulate.",
    check: "Design check: low points, capture coverage, isolation and accessible pipework",
  },
  {
    id: "respond", number: "03", label: "Automatic transfer / ventilation interlock",
    title: "Transfer the collected gas to the treatment centre",
    copy: "When an SF₆ transmitter exceeds the project alarm setting, the controller identifies the affected zone, raises the alarm and starts the collection fan and recovery sequence when the equipment permissives are healthy. It also coordinates the station's higher-level ventilation response. The ventilation and collection paths are engineered together so untreated SF₆ is not simply exhausted outdoors.",
    check: "Control check: sensor alarm → fan and valve feedback → capture status",
  },
  {
    id: "separate", number: "04", label: "Central gas treatment",
    title: "Separate the SF₆ and transfer it to storage",
    copy: "The collected room-air mixture enters the treatment centre. A project-specific separation process removes SF₆ from that mixture and transfers the recovered SF₆ into identified storage. The remaining stream follows the site's verified treatment and emissions route. The separation method and capacity are proven against the expected concentration and airflow range.",
    check: "Process check: inlet composition, separation performance and storage state",
  },
  {
    id: "reuse", number: "05", label: "Regeneration / verification / reuse",
    title: "Regenerate recovered SF₆ for reuse",
    copy: "Analyze the stored SF₆ and regenerate it where its condition requires treatment. Drying and impurity removal are followed by a quality test. Only SF₆ that meets the agreed reuse criteria is released for later filling; any gas that does not pass remains segregated for further treatment.",
    check: "Release check: gas analysis → approved quality → traceable reuse",
    image: "/pics/products/sf6-regeneration-system.webp", alt: "SF6 gas regeneration system", product: "SF₆ regeneration equipment", href: "/products/sf6-regeneration-system",
  },
];

function Marker({ number }: { number: string }) {
  return <div className={styles.marker} aria-hidden="true"><span>{number}</span></div>;
}

export default function UndergroundSubstationSf6ProcessPage() {
  return <article className="min-h-screen bg-[#f2f1ed] font-[family-name:var(--font-body)] text-[#242925]">
    <header className={styles.hero}><div className={styles.heroInner}><div>
      <Link href="/applications/underground-substation-sf6-systems" className={styles.back}>← Underground substation SF₆ systems</Link>
      <p className={styles.heroKicker}>Underground substation / SF₆ gas safety process</p>
      <h1 className={styles.heroTitle}>Use the space below.<br /><span>Control the SF₆ inside.</span></h1>
      <p className={styles.heroCopy}>An underground substation places electrical equipment below ground while keeping surface land available. Where that equipment contains SF₆, the safety system must detect a leak, respond automatically, capture the gas and verify it before reuse.</p>
      <a href="#process" className={styles.heroButton}>Follow the gas route <span aria-hidden="true">↓</span></a>
    </div><div className={styles.heroVisual}><Image src="/pics/projects/underground-substation-h.webp" alt="Underground substation electrical equipment" fill priority sizes="(max-width: 1024px) 100vw, 560px" className="object-cover" /><div className={styles.heroVisualLabel}><span>DETECT</span><span>COLLECT</span><span>TRANSFER</span><span>SEPARATE & STORE</span><span>REGENERATE</span></div></div></div></header>

    <nav aria-label="SF6 safety process sections" className={styles.pageNav}><div><a href="#context">Why underground</a>{steps.map(step => <a key={step.id} href={`#${step.id}`}>{step.number} / {step.title.split(" ")[0]}</a>)}</div></nav>

    <section id="context" className={styles.intro}><div><p className={styles.eyebrow}>Why build below ground?</p><h2>More electrical capacity without taking the same surface space.</h2></div><div className="space-y-5 text-[17px] leading-8 text-[#60645e]"><p>An underground substation is an electrical substation built beneath the surface. It can make room for growing power infrastructure where land is scarce or the surface has other uses. Singapore&apos;s Labrador 230 kV underground substation is a clear example of that space decision. <a className="text-[#b54d36] underline underline-offset-4" href="https://www.spgroup.com.sg/about-us/media-resources/news-and-media-releases/SP-Group-building-the-first-large-scale-underground-substation-in-Southeast-Asia" target="_blank" rel="noopener noreferrer">Read SP Group&apos;s project overview ↗</a></p><p>Our SF₆ gas management experience includes the Labrador underground substation and an earlier underground substation project in Beijing&apos;s Xidan district. Each site needs a gas safety design that fits its equipment rooms, access routes and ventilation layout.</p></div></section>

    <section className="bg-[#303a34] px-6 py-16 text-[#f2f1ed]"><div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[.8fr_1.2fr]"><div><p className="text-xs font-bold uppercase tracking-[.16em] text-[#efab92]">The underground risk</p><h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-normal leading-tight md:text-4xl">A leak can settle where people and equipment need access.</h2></div><div className="space-y-5 text-[17px] leading-8 text-[#d2d8d0]"><p>SF₆ is denser than air. In an enclosed underground room, leaked gas can move toward lower points and accumulate when ventilation is limited. It may displace oxygen, so an SF₆ reading alone is not enough to judge whether entry is safe.</p><p>The response must connect detection to personnel alarms, controlled ventilation and an engineered recovery path. Moving room air is the immediate response; separating and storing the SF₆ closes the gas-handling loop.</p></div></div></section>

    <main id="process" className={styles.process}><div className={styles.processHeading}><p className={styles.eyebrow}>UGSS / the complete response chain</p><h2>One line from leak detection to reusable gas.</h2><p>Five connected stages. Each stage hands a verified signal or gas stream to the next.</p></div><div className={styles.timeline}>
      {steps.map((step, index) => <section key={step.id} id={step.id} className={`${styles.step} ${index === steps.length - 1 ? styles.lastStep : ""}`} aria-labelledby={`${step.id}-title`}><Marker number={step.number} /><div className={styles.stepMain}><p className={styles.eyebrow}>{step.label}</p><h3 id={`${step.id}-title`} className={styles.stepTitle}>{step.title}</h3><p className={styles.stepCopy}>{step.copy}</p><p className={styles.check}>{step.check}</p></div>{step.image && step.href ? <Link href={step.href} className={styles.product}><div className={styles.productImage}><Image src={step.image} alt={step.alt || step.product || "SF6 gas equipment"} fill sizes="(max-width: 768px) 100vw, 250px" className="object-contain p-3" /></div><span>{step.product} ↗</span></Link> : <div className={styles.planningNote}><span>{step.number === "02" ? "Capture path" : step.number === "03" ? "Control chain" : "Treatment centre"}</span><strong>{step.number === "02" ? <>Low-level inlets<br />Collection pipework<br />Isolation</> : step.number === "03" ? <>SF₆ alarm<br />Fan interlock<br />Ventilation</> : <>Separation<br />Gas storage<br />Verification</>}</strong></div>}</section>)}
    </div></main>

    <section className="border-t border-[#d4d4cc] bg-[#fbfaf7] px-6 py-20"><div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[.8fr_1.2fr]"><div><p className={styles.eyebrow}>When is the event over?</p><h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-normal leading-tight md:text-4xl">Clear the zone by verified conditions.</h2></div><div className="space-y-5 text-[16px] leading-8 text-[#60645e]"><p>The collection and ventilation sequence continues until the affected zone meets the project&apos;s clearance criteria. A transmitter displaying zero is a reading at that point, not proof that every low pocket is free of SF₆. The controller checks sensor health and fan status; operators verify SF₆ and oxygen readings before re-entry under the site procedure.</p><p>Room layout, credible leakage, ventilation routes, separation performance, storage capacity and local standards determine the final system configuration. The recovery system is designed for the specific underground substation.</p></div></div></section>

    <section className={styles.closing}><div><p className={styles.eyebrow}>Design the complete system</p><h2>Connect the room layout to the gas route.</h2><p>Send us the equipment layout, lowest points, SF₆ inventory, existing ventilation arrangement and the applicable country standards. We can then define detection zones, collection pipework, fan interlocks, treatment and storage as one coordinated system.</p><Link href="/contact">Discuss an underground substation SF₆ system ↗</Link></div></section>
  </article>;
}
