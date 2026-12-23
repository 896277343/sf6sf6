export type ApplicationProduct = { name: string; role: string; href: string; image: string };
export type ApplicationPage = {
  slug: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  description: string;
  image: string;
  imageAlt: string;
  challenge: string;
  approach: string;
  workflow: { title: string; detail: string }[];
  products: ApplicationProduct[];
  decisions: { title: string; detail: string }[];
  inputs: string[];
  questions: { question: string; answer: string }[];
};

const cart = { name: "SF6 Service Carts", href: "/products/sf6-service-carts", image: "/pics/products/sf6-service-carts.webp" };
const analyzer = { name: "SF6 Gas Analyzers", href: "/products/sf6-gas-analyzer", image: "/pics/products/sf6-analyzer.webp" };
const detector = { name: "SF6 Leak Detectors", href: "/products/sf6-leak-detector", image: "/pics/products/SF6-Leak-Detector.webp" };
const fittings = { name: "SF6 Valves & Couplings", href: "/products/sf6-gas-fittings", image: "/pics/products/sf6-gas-fittings.webp" };
const monitor = { name: "SF6 Room Monitors", href: "/products/sf6-room-monitor", image: "/pics/products/sf6-room-monitor.webp" };
const regeneration = { name: "SF6 Regeneration Systems", href: "/products/sf6-regeneration-system", image: "/pics/products/sf6-regeneration-system.webp" };
const vacuum = { name: "Mobile Vacuum Pump Units", href: "/products/mobile-sf6-vacuum-pump-unit", image: "/pics/products/mobile-sf6-vacuum-pump-unit.webp" };
const filling = { name: "SF6 Filling Carts", href: "/products/sf6-gas-filling-cart", image: "/pics/products/sf6-gas-filling-cart.webp" };

export const applicationPages: ApplicationPage[] = [
  {
    slug: "gis-gil-maintenance-services",
    title: "SF6 Gas Insulated Switchgear (GIS) and GIL Maintenance Services",
    shortTitle: "GIS & GIL maintenance",
    eyebrow: "01 / On-site maintenance",
    description: "A coordinated SF6 recovery, evacuation, refilling and verification workflow for maintenance of gas-insulated switchgear and gas-insulated lines.",
    image: "/pics/products/SF6-handling-h.webp",
    imageAlt: "SF6 service equipment used for gas-insulated electrical equipment maintenance",
    challenge: "Opening an SF6-filled compartment requires a planned way to remove and store the gas. After the electrical work, the compartment must be prepared and refilled to the equipment maker's requirements.",
    approach: "We configure the handling equipment around the compartment, its service connections and the approved maintenance procedure. The system keeps recovery, storage, evacuation, refilling and verification in one controlled work sequence.",
    workflow: [
      { title: "Survey and sample", detail: "Confirm the compartment data, connection type and SF6 condition before selecting storage and handling equipment." },
      { title: "Recover and store", detail: "Recover SF6 from the compartment into suitable storage before it is opened for maintenance." },
      { title: "Evacuate and refill", detail: "After maintenance, evacuate the compartment and refill it in line with the equipment manufacturer's procedure." },
      { title: "Verify and document", detail: "Check the filled compartment for leaks and confirm the required pressure and SF6 quality records." },
    ],
    products: [
      { ...cart, role: "Core equipment for on-site recovery, evacuation and refilling." },
      { ...analyzer, role: "Checks SF6 purity, moisture and decomposition products where required." },
      { ...detector, role: "Locates leaks at connections, valves and enclosures." },
      { ...fittings, role: "Matches the service equipment to the switchgear or GIL connection." },
    ],
    decisions: [
      { title: "Gas quantity", detail: "Size the recovery equipment and temporary storage for the mass of SF6 in the work scope." },
      { title: "Connections", detail: "Confirm valve, coupling and hose interfaces before the service team arrives." },
      { title: "Target conditions", detail: "Specify the recovery endpoint, evacuation target and operating fill pressure from the equipment procedure." },
      { title: "Site logistics", detail: "Check access, available power and the distance between the compartment and service equipment." },
    ],
    inputs: ["Switchgear or GIL model and service procedure", "Compartment volume, SF6 mass and pressure", "Connection drawings or photographs", "Required work sequence and outage window", "Site power, access and storage constraints"],
    questions: [
      { question: "Is the same setup suitable for every GIS or GIL compartment?", answer: "No. Compartment size, gas pressure, service connection and the equipment maker's procedure determine the cart, storage and accessories." },
      { question: "Can recovered SF6 be refilled immediately?", answer: "That depends on its measured condition and the project's reuse criteria. Gas that does not meet the required quality must be handled separately or processed before reuse." },
    ],
  },
  {
    slug: "gis-manufacturing-gas-reuse",
    title: "Gas Insulated Switchgear (GIS) Manufacturer Gas Reuse System",
    shortTitle: "Switchgear factory gas reuse",
    eyebrow: "02 / Switchgear production",
    description: "Keep factory SF6 filling and recovery cycles moving while testing, regenerating and reusing gas that meets the switchgear maker's quality criteria.",
    image: "/pics/projects/gis-manufacturers-h.webp",
    imageAlt: "SF6 handling system for GIS manufacturing and factory testing",
    challenge: "GIS production may fill the same test station repeatedly. A one-way filling process increases gas handling and storage work, while a reuse loop needs clear quality checks and separation of gas that is not ready to return to production.",
    approach: "We design the system around the factory's test sequence: evacuate, fill, test, recover, assess gas quality and route suitable SF6 back to filling storage. Gas that needs further treatment is kept out of the reuse stream until it meets the agreed criteria.",
    workflow: [
      { title: "Prepare the compartment", detail: "Evacuate air from a new or opened GIS gas compartment before its first SF6 fill." },
      { title: "Fill and test", detail: "Fill to the specified condition and carry out the factory test sequence." },
      { title: "Recover and assess", detail: "Recover SF6 after testing and check its condition against the factory's reuse criteria." },
      { title: "Condition and reuse", detail: "Filter or regenerate gas where needed, then return qualified SF6 to the filling process." },
    ],
    products: [
      { ...filling, role: "Controls evacuation and SF6 filling at the test station." },
      { ...cart, role: "Recovers test gas and transfers it to storage." },
      { ...analyzer, role: "Provides the quality check before a reuse decision." },
      { ...regeneration, role: "Processes recovered gas when simple filtration is insufficient." },
    ],
    decisions: [
      { title: "Factory throughput", detail: "Count test bays, filling cycles and peak daily SF6 demand." },
      { title: "Gas routing", detail: "Define separate paths for fresh, recovered, qualified and off-specification SF6." },
      { title: "Quality criteria", detail: "Agree on sampling points and acceptance limits before gas returns to production." },
      { title: "Automation scope", detail: "Decide which valves, measurements and records need to be integrated with the production line." },
    ],
    inputs: ["GIS product range and gas compartment sizes", "Number of test bays and cycle time", "Factory filling and recovery sequence", "Gas quality and traceability requirements", "Available floor space, utilities and storage method"],
    questions: [
      { question: "Does every test cycle require full gas regeneration?", answer: "No. The required treatment depends on measured gas quality and the factory's reuse criteria. The system should route off-specification gas separately." },
      { question: "Can the system serve several test stations?", answer: "Yes, if capacity, storage, piping and controls are designed around simultaneous demand and the factory's production schedule." },
    ],
  },
  {
    slug: "underground-substation-sf6-systems",
    title: "UGSS: Underground Substation SF6 Gas Safety System",
    shortTitle: "UGSS for underground substations",
    eyebrow: "03 / Enclosed substations",
    description: "An integrated underground substation solution connecting SF6 and oxygen monitoring, alarm interlocks, ventilation and engineered SF6 capture and treatment.",
    image: "/pics/projects/underground-substation-h.webp",
    imageAlt: "SF6 gas handling application in an underground substation",
    challenge: "An underground equipment room needs timely warning when SF6 concentration rises. If maintenance or a leak response requires opening a compartment, the team also needs a way to recover the gas still inside the equipment without bringing unsuitable handling equipment into a constrained space.",
    approach: "We treat monitoring and gas handling as connected but separate functions. Fixed monitors alert operators; the response procedure determines how to locate the source, isolate the affected asset and recover its remaining SF6. Gas is analyzed and processed for reuse only when its condition allows.",
    workflow: [
      { title: "Monitor the space", detail: "Place fixed SF6 monitors at locations defined by room layout, ventilation and the site risk assessment." },
      { title: "Investigate an alarm", detail: "Follow the operator's response procedure and use portable detection to locate the suspected leak." },
      { title: "Recover remaining SF6", detail: "When an affected compartment must be serviced, recover the SF6 still inside it to suitable storage." },
      { title: "Assess and process", detail: "Analyze recovered gas and regenerate it where needed before any approved reuse." },
    ],
    products: [
      { ...monitor, role: "Provides continuous SF6 concentration monitoring and alarm outputs." },
      { ...detector, role: "Helps locate a leak during inspection or alarm response." },
      { ...cart, role: "Recovers remaining SF6 from the affected gas compartment." },
      { ...regeneration, role: "Processes recovered SF6 for reuse when appropriate." },
    ],
    decisions: [
      { title: "Room layout", detail: "Map equipment, ventilation, access and likely monitoring locations." },
      { title: "Alarm integration", detail: "Define alarm thresholds, local annunciation and interfaces to the site control system." },
      { title: "Equipment access", detail: "Check lifts, doors, floor loading, power and hose routes for mobile recovery equipment." },
      { title: "Gas disposition", detail: "Define how recovered SF6 will be sampled, stored, treated or removed from site." },
    ],
    inputs: ["Underground room layout and ventilation plan", "SF6-filled equipment list and compartment data", "Alarm and control-system interface requirements", "Access route, power and hose-run limits", "Gas quality and reuse requirements"],
    questions: [
      { question: "Does the monitoring system automatically recover leaked SF6?", answer: "No. Monitoring provides warning. Recovery equipment removes SF6 remaining in a gas compartment as part of a controlled maintenance or response procedure." },
      { question: "Is regeneration required after every alarm?", answer: "No. Regeneration is a decision made after the recovered gas has been tested against the intended reuse requirements." },
    ],
  },
  {
    slug: "uhv-gil-rapid-filling-recovery",
    title: "High-Capacity SF₆ Filling & Recovery Systems for UHV Substations and Subsea GIL",
    shortTitle: "UHV substations & subsea GIL",
    eyebrow: "04 / Large gas compartments",
    description: "Modular SF6 gas handling for large inventories: parallel evacuation, central preheating and vaporization, pressurized distribution and automatic local filling.",
    image: "/pics/projects/ultra-high-voltage-h.webp",
    imageAlt: "High-voltage substation equipment requiring large-scale SF6 handling",
    challenge: "Large gas compartments and GIL sections can hold substantial SF6 quantities. Long connections, storage limits and a short outage window make nominal pump capacity alone a poor guide to the time required on site.",
    approach: "We start with the gas mass and the time available. Recovery, storage, evacuation, filling, hose bore and connection layout are sized as one system. Any proposed cycle time is checked against the actual equipment arrangement and operating procedure.",
    workflow: [
      { title: "Calculate the duty", detail: "Confirm compartment volume, gas composition, initial and target pressures, and the available outage time." },
      { title: "Set up storage and connections", detail: "Match cylinder or tank capacity, hose runs and fittings to the quantity of SF6 being transferred." },
      { title: "Recover or fill", detail: "Use appropriately sized equipment to perform the planned transfer while monitoring the process." },
      { title: "Verify completion", detail: "Record gas quantity, final pressure, quality checks and the required leak inspection." },
    ],
    products: [
      { ...cart, role: "Provides the central recovery and filling functions for high-volume work." },
      { ...vacuum, role: "Supports compartment evacuation before refilling." },
      { ...analyzer, role: "Checks SF6 quality before reuse or after handling." },
      { ...fittings, role: "Matches hoses and service lines to UHV and GIL equipment interfaces." },
    ],
    decisions: [
      { title: "Required time", detail: "Define the outage window and acceptable recovery and filling durations." },
      { title: "Total gas mass", detail: "Include every compartment or GIL section in the work sequence." },
      { title: "Flow restrictions", detail: "Account for hose length and bore, valves, couplings and pressure-dependent performance." },
      { title: "Storage capacity", detail: "Plan where recovered SF6 will be held and how filling supply will be delivered." },
    ],
    inputs: ["Single-line or compartment drawings", "SF6 gas composition, mass, volume and pressure", "Number of compartments or GIL sections", "Outage window and sequence of work", "Connection types, hose distance, power and storage plan"],
    questions: [
      { question: "Can a quoted pump flow rate guarantee a site recovery time?", answer: "No. Effective transfer time also depends on gas quantity, pressure, hoses, connections, storage and the operating sequence. We need those details before estimating a duty cycle." },
      { question: "What if a GIL uses an insulating gas mixture?", answer: "The gas composition must be confirmed first. Equipment and storage for an SF6 mixture may need a different configuration from pure SF6 handling." },
    ],
  },
  {
    slug: "sf6-recovery-regeneration-centers",
    title: "SF6 Recovery and Regeneration Service",
    shortTitle: "SF6 recovery & regeneration",
    eyebrow: "05 / Recovery to reuse",
    description: "Recover used SF6 on site or send it to a processing center. Test, treat and verify the gas before qualified reuse or return.",
    image: "/pics/projects/regeneration-base-h.webp",
    imageAlt: "SF6 gas recovery and regeneration center equipment",
    challenge: "A recovery center handles SF6 arriving from different sites and in different conditions. Without clear identification, testing and segregation, unsuitable gas can enter a reuse stream or cylinder inventory.",
    approach: "We configure the center as a sequence of receiving, sampling, storage, treatment, verification and release steps. The equipment scope depends on expected batch volume, incoming gas condition and the quality specification for the intended reuse.",
    workflow: [
      { title: "Receive and identify", detail: "Log incoming cylinders or containers and keep each gas batch traceable." },
      { title: "Sample and classify", detail: "Measure SF6 quality to decide whether the batch is ready for reuse, needs processing or requires separate handling." },
      { title: "Process and store", detail: "Use the required filtration or regeneration process and keep treated gas in suitable storage." },
      { title: "Verify and release", detail: "Check the processed gas against the agreed reuse specification and document the released quantity." },
    ],
    products: [
      { ...regeneration, role: "Core treatment equipment for recovered SF6 that requires processing." },
      { ...analyzer, role: "Tests incoming and treated gas against the reuse criteria." },
      { ...cart, role: "Transfers SF6 between incoming storage and the processing system." },
      { ...fittings, role: "Connects cylinders, storage and process equipment with compatible interfaces." },
    ],
    decisions: [
      { title: "Incoming gas", detail: "Estimate batch sizes, expected contaminants and the number of sources." },
      { title: "Treatment target", detail: "Agree on the gas quality specification for the planned reuse application." },
      { title: "Storage layout", detail: "Keep incoming, under-treatment and qualified SF6 streams separated." },
      { title: "Records", detail: "Define batch IDs, test results, processed quantity and release documentation." },
    ],
    inputs: ["Expected incoming SF6 volume per month", "Typical source equipment and gas condition", "Required output gas quality specification", "Available storage, power and floor space", "Cylinder identification and reporting requirements"],
    questions: [
      { question: "Can every incoming SF6 batch be reused?", answer: "No. Each batch needs assessment against the intended reuse specification. Some gas may require additional treatment or a separate disposition route." },
      { question: "Is a recovery center the same as a service cart?", answer: "No. A service cart supports gas work at equipment sites. A center adds receiving, segregation, treatment, storage, testing and traceability across multiple gas batches." },
    ],
  },
];

export function getApplicationPage(slug: string) {
  return applicationPages.find((page) => page.slug === slug);
}
