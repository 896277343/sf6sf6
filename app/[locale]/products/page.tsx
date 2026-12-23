import Image from "next/image";
import Link from "@/components/i18n/link";
import type { Metadata } from "next";
import { products } from "@/lib/sf6-content";
import styles from "./catalog.module.css";

export const metadata: Metadata = { title: "SF6 Gas Equipment", description: "Browse SF6 gas recovery, filling, analysis, leak detection, monitoring and regeneration equipment from SF6SF6." };

const groups = [
  { title: "Gas handling", description: "Recover, evacuate and refill gas compartments during service or production.", slugs: ["sf6-service-carts", "sf6-gas-filling-cart", "mobile-sf6-vacuum-pump-unit", "sf6-gas-filling-kit"] },
  { title: "Measurement & detection", description: "Assess gas condition and locate leakage in equipment or enclosed rooms.", slugs: ["sf6-gas-analyzer", "sf6-leak-detector", "sf6-room-monitor"] },
  { title: "Regeneration & connections", description: "Process recovered gas and connect equipment to the gas system.", slugs: ["sf6-regeneration-system", "sf6-gas-fittings"] },
] as const;

export default function ProductsPage() { return <div className={styles.catalog}>
  <header className={styles.hero}><div className={styles.inner}><nav aria-label="Breadcrumb" className={styles.breadcrumb}><Link href="/">Home</Link><span>/</span>Products</nav><div className={styles.heroGrid}><div><p className={styles.kicker}>SF6SF6 equipment</p><h1>SF₆ gas equipment</h1></div><p>Equipment for gas recovery, evacuation, filling, analysis, leak detection, room monitoring and regeneration. Browse by operating task or contact us to configure an equipment set.</p></div><div className={styles.heroLinks}><a href="#gas-handling">Gas handling</a><a href="#measurement-detection">Measurement & detection</a><a href="#regeneration-connections">Regeneration & connections</a></div></div></header>
  <main className={styles.inner}>{groups.map((group, groupIndex)=><section key={group.title} id={["gas-handling","measurement-detection","regeneration-connections"][groupIndex]} className={styles.group}><div className={styles.groupIntro}><span>0{groupIndex+1}</span><div><h2>{group.title}</h2><p>{group.description}</p></div></div><div className={styles.grid}>{group.slugs.map(slug=>{const product=products.find(p=>p.slug===slug)!;return <Link key={slug} href={`/products/${slug}`} className={styles.card}><div className={styles.image}><Image src={product.image} alt={product.title} fill className="object-contain" sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" /></div><div className={styles.cardInfo}><h3>{product.title}</h3><p>{product.summary}</p><span>View equipment <b aria-hidden="true">↗</b></span></div></Link>})}</div></section>)}</main>
  <aside className={styles.cta}><div className={styles.inner}><div><p>Technical inquiry</p><h2>Tell us the gas handling duty.</h2><span>Include equipment type, gas volume, operating pressure and site conditions.</span></div><Link href="/contact">Request equipment selection ↗</Link></div></aside>
</div> }
