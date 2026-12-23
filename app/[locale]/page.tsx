import Image from "next/image";
import Link from "@/components/i18n/link";
import type { Metadata } from "next";
import { products } from "@/lib/sf6-content";
import styles from "./home.module.css";

export const metadata: Metadata = {
  title: "SF6 Gas Handling Equipment Manufacturer",
  description: "SF6SF6 manufactures equipment for SF6 recovery, filling, analysis, leak detection and regeneration.",
};

const process = [
  { title: "Recover", detail: "Transfer gas from a compartment to storage before maintenance." },
  { title: "Evacuate", detail: "Remove air and residual gas before commissioning or refilling." },
  { title: "Analyze", detail: "Check purity, moisture and decomposition products." },
  { title: "Refill", detail: "Fill the compartment to its specified operating pressure." },
  { title: "Detect", detail: "Locate leaks at joints, valves and equipment enclosures." },
  { title: "Regenerate", detail: "Process recovered gas for qualified reuse." },
];

const applications = [
  { name: "SF6 Gas Insulated Switchgear & GIL maintenance", task: "On-site SF6 recovery, evacuation, refilling and leak checks", link: "gis-gil-maintenance-services" },
  { name: "SF6 reuse in GIS manufacturing & factory testing", task: "Recover, test, process and reuse SF6 across factory test cycles", link: "gis-manufacturing-gas-reuse" },
  { name: "Underground substations / UGSS", task: "SF6 and O2 monitoring, ventilation interlocks and engineered gas recovery", link: "underground-substation-sf6-systems" },
  { name: "Ultra-high-voltage substations & GIL", task: "Rapid SF6 filling and recovery for large gas compartments", link: "uhv-gil-rapid-filling-recovery" },
  { name: "Gas recovery & regeneration centers", task: "Receiving, analysis, processing and reuse of recovered gas", link: "sf6-recovery-regeneration-centers" },
];

export default function HomePage() {
  return <div className={styles.home}>
    <section className={styles.hero}>
      <div className={styles.heroCopy}>
        <div className={styles.heroIndex}><span className={styles.indexLine} />SF6SF6 · Equipment manufacturer</div>
        <h1>SF₆ gas handling<br /><span>equipment.</span></h1>
        <p>Recovery and service carts, vacuum and filling units, gas analyzers, leak detection, room monitoring and regeneration systems for power equipment and gas-insulated switchgear.</p>
        <div className={styles.actions}><Link href="/products" className={styles.primaryAction}>View product range <span aria-hidden="true">↗</span></Link><Link href="/contact" className={styles.textAction}>Request equipment selection <span aria-hidden="true">↗</span></Link></div>
        <div className={styles.heroFoot}><span>GIS MAINTENANCE</span><span>GIS PRODUCTION</span><span>GAS REGENERATION</span></div>
      </div>
      <div className={styles.heroVisual}>
        <div className={styles.visualGrid} />
        <div className={styles.visualTitle}>RECOVER<br />ANALYZE<br />REFILL</div>
        <div className={styles.heroImage}><Image src="/pics/products/sf6-service-carts.webp" alt="SF6 recovery and service carts" fill priority className="object-contain" sizes="(min-width: 900px) 50vw, 100vw" /></div>
        <div className={styles.visualCaption}><span>SF₆ SERVICE CARTS</span><span>RECOVER / EVACUATE / FILL</span></div>
      </div>
    </section>

    <section className={styles.intro}><div className={styles.sectionNo}>01 — GAS HANDLING PROCESS</div><div><h2>Equipment for every stage<br />of SF₆ service.</h2><p>A gas compartment may need recovery, evacuation, analysis, refilling and leak verification in one maintenance cycle. Build the equipment set around the complete task.</p></div></section>

    <section className={styles.process} aria-label="SF6 gas handling workflow">{process.map((item, i) => <div className={styles.processItem} key={item.title}><span className={styles.processNumber}>0{i + 1}</span><div><h3>{item.title}</h3><p>{item.detail}</p></div></div>)}</section>

    <section className={styles.products}><div className={styles.productsHead}><div><div className={styles.sectionNo}>02 — PRODUCT RANGE</div><h2>SF₆ equipment,<br />by operating task.</h2></div><Link href="/products" className={styles.textAction}>Compare all equipment <span aria-hidden="true">↗</span></Link></div><div className={styles.productGrid}>{products.map((item, i) => <Link href={`/products/${item.slug}`} key={item.slug} className={styles.product}><div className={styles.productImage}><Image src={item.image} alt={item.title} fill className="object-contain" sizes="(min-width: 900px) 30vw, (min-width: 600px) 50vw, 100vw" /></div><div className={styles.productText}><span>0{i + 1}</span><h3>{item.title}</h3><p>{item.summary}</p><b aria-hidden="true">↗</b></div></Link>)}</div></section>

    <section className={styles.application}><div className={styles.sectionNo}>03 — APPLICATIONS</div><div className={styles.applicationInner}><h2>From on-site service<br />to SF₆ recovery centers.</h2><div><p>Equipment configuration changes with compartment size, gas quantity, site access and the required gas quality checks. Start with the application and match the handling process to it.</p><Link href="/applications" className={styles.lightAction}>Explore applications <span aria-hidden="true">↗</span></Link></div></div><div className={styles.applicationTable}>{applications.map(a=><Link href={`/applications/${a.link}`} key={a.name} className={styles.applicationRow}><strong>{a.name}</strong><span>{a.task}</span><b aria-hidden="true">↗</b></Link>)}</div></section>

    <section className={styles.selection}><div><div className={styles.sectionNo}>04 — EQUIPMENT SELECTION</div><h2>Define the duty<br />before the model.</h2><p>A useful quotation begins with the gas process and operating conditions. These details determine the recovery, vacuum, storage, measurement and connection requirements.</p><Link href="/contact" className={styles.primaryAction}>Send your requirements <span aria-hidden="true">↗</span></Link></div><dl><div><dt>Equipment served</dt><dd>GIS, GIL, circuit breaker or other gas-insulated equipment</dd></div><div><dt>Gas compartment</dt><dd>Volume, nominal pressure and number of compartments</dd></div><div><dt>Handling duty</dt><dd>Recovery, evacuation, filtration, filling and expected cycle time</dd></div><div><dt>Gas condition</dt><dd>Purity, moisture and decomposition-product measurements required</dd></div><div><dt>Site conditions</dt><dd>Indoor or outdoor use, transport limits, power supply and fittings</dd></div></dl></section>

    <section className={styles.nextSteps}><Link href="/factory-quality"><span>Factory & Quality</span><h2>Review the equipment and acceptance requirements.</h2><b>How we approach a configuration ↗</b></Link><Link href="/resources"><span>Resources</span><h2>Understand the gas process before selecting.</h2><b>Read technical guides ↗</b></Link></section>

    <section className={styles.cta}><div><div className={styles.sectionNo}>TECHNICAL INQUIRY</div><h2>Discuss your SF₆<br />handling duty.</h2></div><Link href="/contact" className={styles.primaryAction}>Contact the manufacturer <span aria-hidden="true">↗</span></Link></section>
  </div>;
}
