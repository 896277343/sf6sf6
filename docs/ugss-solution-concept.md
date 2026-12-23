# UGSS underground substation concept — project-specific engineering draft

This document expands the public [UGSS application page](/applications/underground-substation-sf6-systems). It describes the architecture and design method, not a selected equipment rating or certified safety design. Final values, control cause-and-effect, P&ID and acceptance tests are set against the destination country's standards and the customer's site requirements.

## 1. Design basis and assumptions

- The facility has underground or enclosed rooms containing SF₆-insulated electrical equipment.
- SF₆ may accumulate in low areas; personnel entry and oxygen deficiency require a separate safety assessment.
- The system has fixed room monitoring, a host controller, ventilation, and a proposed SF₆ capture and treatment plant.
- Monitoring and ventilation equipment cannot be assumed to recover SF₆. A validated gas capture/separation process is required for low-concentration room air.
- No room dimensions, fan curves, leak profile, gas inventory, capture efficiency, receiver pressure or destination-country rules have been provided. No numerical capacity or performance claim is made.
- The owner's supplied monitor defaults (SF₆ 1,000 ppm, O₂ 18%, temperature 50, humidity 90), 15-minute audible-alarm resumption and occupancy ventilation timing are **product reference settings**, not approved safety setpoints. The temperature/humidity units, measurement ranges, overrange behavior and applicability must be confirmed. A 1,000 ppm alarm at the top of a 0–1,000 ppm sensor range would leave no measurement headroom.

## 2. Architecture

```mermaid
flowchart LR
  S[SF6 / O2 / temperature / humidity sensors] --> C[UGSS host controller]
  C --> A[Local audible and visual alarms]
  C <--> D[DCS / SCADA via agreed RS-485 protocol]
  C --> V[Zone ventilation control]
  C --> R[Recovery permissive and sequence]
  R --> P[Low-level collection and pre-treatment]
  P --> X[Validated SF6 / air capture or separation]
  X --> T[Drying, filtration and gas quality check]
  T --> B[Isolated SF6 receiver storage]
  X --> E[Residual-air recirculation or verified treated outlet; no deliberate SF6 discharge]
```

The controller is the common decision point. Its alarm, fan and recovery commands must be coordinated, but the ventilation and recovery systems remain independently fault-monitored. A direct recovery connection to a sealed electrical compartment is a distinct path from recovery of dilute SF₆ in room air.

## 3. Detection-point layout

1. Divide the substation into rooms and ventilation zones. Mark equipment connections, floor depressions, trenches, pits, cable routes, doors and occupied positions.
2. Place SF₆ sensing or sample in low points and credible accumulation paths; check airflow and obstructions in both normal and alarm ventilation modes.
3. Place independent O₂ monitoring where people enter and work. Do not infer breathable air from an SF₆ reading alone.
4. Choose diffusion or pumped multi-point sampling per zone. For pumped systems, calculate transport delay, verify sampling-line integrity and monitor pump failure.
5. Provide access for calibration, bump testing, cleaning and replacement. Confirm coverage and response during commissioning using a site-approved test method.
6. Select the infrared SF₆ sensor and electrochemical O₂ sensor from approved equipment data. The owner's stated 10.55 µm absorption band is a sensor-design reference, not a universal field performance guarantee.

## 4. Alarm and interlock cause-and-effect concept

| Condition | Operator indication | Automatic action | Reset / protection |
| --- | --- | --- | --- |
| SF₆ high in a zone | Show value, zone and time; sound/flash alarm; report to DCS | Start the affected zone's ventilation; request capture/recovery start only when its permissives are healthy | Alarm remains recorded; confirm atmosphere, equipment state and source before reset |
| O₂ low | Personnel-safety alarm and entry restriction | Start the approved emergency ventilation response; protect personnel first | Re-entry requires measured safe atmosphere and site permit, not elapsed time alone |
| Temperature or humidity outside configured band | Distinct environmental alarm | Site-specific action; do not automatically treat it as SF₆ leakage | Confirm sensor and cause |
| Sensor overrange, sensor fault or lost RS-485 link | Distinct fault, not a safe value | Apply the approved fail-safe fan and recovery state | Maintenance acknowledgement and proof test |
| Fan failure or failed airflow proving | Alarm and DCS fault | Inhibit assumptions that ventilation is available; evaluate recovery permissives | Restore and test fan/flow feedback |
| Recovery valve, compressor, separator or receiver fault | Alarm and DCS fault | Stop or isolate the unsafe stage; prevent discharge or receiver overpressure | Qualified operator inspection and reset |
| Alarm returns to normal | Record clearance | Continue fans for a configurable run-on period | Stop only after all relevant conditions and reset rules are met |

An audible mute affects the sounder only. It cannot disable the visual alarm, event log, DCS report, ventilation command or recovery interlock. If the product automatically resumes audible alarm after its supplied 15-minute reference delay, that behavior is verified in factory and site tests. Human-presence fan start, timed pre-purge and scheduled ventilation are secondary routines; neither an occupancy cooldown nor a nominal 3–5-minute wait may override a hazard alarm or replace an O₂/SF₆ entry check.

## 5. Ventilation strategy

- Establish a personnel-protection ventilation duty separately from the SF₆ capture duty. Confirm supply-air path, low-level extraction points, return paths and fan proving.
- Define whether emergency fans recirculate through a validated capture plant or use a verified treated-air outlet. No deliberate SF₆ discharge is permitted by this design brief; any outlet needs a project-approved measurement and acceptance method.
- An ordinary exhaust fan can reduce indoor concentration while releasing SF₆ outside. That conflicts with a strict no-venting requirement; the two requirements must be reconciled in the approved process design before claiming closed-loop recovery.
- The control design must address loss of fan power, damper or valve position failure, blocked duct, fire-system interface and the priority of life-safety evacuation.

## 6. Recovery and treatment process

The owner's concept has a **pre-treatment module**, **power and service module**, and **gas storage module**. It is intended to support emergency treatment, gas recovery, refilling, evacuation, gas treatment and maintenance/manual operation. The exact process configuration remains subject to P&ID review.

**Proposed sequence, gated by permissives:** confirm source zone and isolation; verify capture/receiver availability, valve states, airflow and equipment health; open the approved inlet path; start the required fan/collection stage; bring the separation, compressor, dryer and filtration stages online in the order established by the process designer; transfer separated SF₆ to receiver storage; verify inlet/outlet concentrations, gas quality, receiver pressure and transferred mass; stop, isolate and log the operation. The order of compressor, dryer and separation stages cannot be fixed from the module names alone.

Molecular-sieve drying removes moisture. Fine filtration removes particles. Neither proves SF₆ separation from low-concentration air. Any proposed multi-stage 0.01 µm filtration is a particulate specification, **not** an SF₆ capture efficiency. The supplier must provide a mass balance, separation method, performance curve over the expected concentration range, outlet monitoring method, pressure-vessel design and a safe disposition route for residual air and off-specification gas. Direct recovery from sealed equipment can use a separately engineered closed gas path.

## 7. Capacity design logic — no preset numbers

1. Define credible SF₆ release scenarios: source, leak-rate history, duration, gas inventory, room volume and initial ventilation state.
2. Model concentration in each connected zone over time. With mass concentration \(C\), a simplified balance is \(d(V C)/dt = L(t) - Q_{capture}(t)\eta(t)C(t) - Q_{other}(t)C(t) + \text{inter-zone transfer}\). Use a more detailed model where stratification or air mixing invalidates a well-mixed assumption.
3. Size ventilation for the destination country's personnel-safety and emergency-egress requirements; size SF₆ capture for the agreed containment and recovery target. They need not have the same design flow.
4. Verify capture/separation efficiency across the **low-concentration, high-airflow** operating range. A nominal compressor flow or fan flow does not establish SF₆ recovery rate.
5. Size receiver storage for the maximum SF₆ mass expected to be captured, with composition, pressure, temperature, reserve and isolation requirements established by the pressure-equipment design.
6. Verify the complete response time from detection and sample transport through valve actuation, fan proving, separation startup and storage transfer.
7. Define acceptance tests for alarm logic, fail-safe states, recovery mass balance, outlet concentration, gas quality and integrated DCS/SCADA signals.

## 8. Control and communication

Field devices report to a host controller over RS-485. The site DCS/SCADA interface may also use RS-485, but its protocol, register map, addressing, isolation, cable routing, time synchronization and loss-of-communication behavior must be agreed. Store time-stamped measurements, alarm transitions, acknowledgement, fan commands/feedback, recovery start/stop, interlock trips, receiver condition and operator actions. Manual mode requires permissions, a visible status and protection interlocks that remain active.

## 9. Safety and standards

- Use the destination country's current occupational, electrical, environmental, pressure-equipment, machinery and gas-quality rules, plus the operator's site procedures. Only qualified personnel carry out SF₆ work; assess decomposition by-products and specify suitable PPE and waste handling.
- The customer-supplied GB/T 12022-2014 reference is **withdrawn** in China; GB/T 12022-2025 is listed as current. Confirm the correct quality standard for **recovered/reused** gas rather than applying an industrial new-gas standard by name alone. See the [official Chinese standards listing](https://openstd.samr.gov.cn/bzgk/std/std_list?p.p1=0&p.p2=GB%2FT+12022&p.p90=circulation_date&p.p91=desc) and [on-site SF₆ recycling guide GB/T 44653-2024](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=889631F34056926B1A7D3BE41605B6C9).
- The unqualified “DL/T 662” reference needs a part and edition. The SF₆ recovery-equipment series includes DL/T 662.1-2021; confirm its applicability to this custom room-air capture system and the destination country. The gas recovery/refill/purification work procedure [DL/T 1553-2025](https://hbba.sacinfo.org.cn/stdDetail/fb44305c1e0563835676984a4453ecaf6261bab5fb90fa318e864e4b499b08e7) is also listed as current in China.
- SF₆ is heavier than air and can displace oxygen in confined areas; used gas may carry hazardous by-products. See the [utility handling procedure hosted by the US EPA](https://www.epa.gov/sites/production/files/2016-02/documents/sf6_northeast.pdf). Local entry and exposure limits govern the project; the owner's supplied 1,000 µL/L figure is not treated as a universal international rule.

## 10. Required project deliverables

Room/zone layout and sensor map; hazard and leak-scenario basis; ventilation and capture calculations; recovery process P&ID and SF₆ mass balance; instrument and I/O list; alarm and interlock cause-and-effect; DCS/SCADA interface schedule; equipment and receiver specification; factory and site acceptance plans; operating, emergency, maintenance and training procedures.
