"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Calculator, Droplets, Gauge, Ruler, ShieldAlert, Timer } from "lucide-react";

type CalculatorMode = "recovery" | "vacuum" | "density" | "humidity" | "leak" | "units";

const SF6_MOLAR_MASS_KG_PER_MOL = 0.146055;
const WATER_MOLAR_MASS_KG_PER_MOL = 0.01801528;
const GAS_CONSTANT = 8.314462618;

const modes: { id: CalculatorMode; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "recovery", label: "Recovery", icon: Timer },
  { id: "vacuum", label: "Vacuum", icon: Gauge },
  { id: "density", label: "Density", icon: Gauge },
  { id: "humidity", label: "Humidity", icon: Droplets },
  { id: "leak", label: "Leak Rate", icon: ShieldAlert },
  { id: "units", label: "Units", icon: Ruler },
];

const recoveryPresets = [
  { label: "Mini 4", flow: "4", note: "Compact maintenance work" },
  { label: "Standard 15", flow: "15", note: "Routine GIS servicing" },
  { label: "Pro 38", flow: "38", note: "Medium gas compartments" },
  { label: "Max 60", flow: "60", note: "Large recovery projects" },
];

const vacuumPumpPresets = [
  { label: "Leybold 16", speed: "16", note: "Small pump-down work" },
  { label: "Leybold 64", speed: "64", note: "Standard service vacuum" },
  { label: "Leybold 300", speed: "300", note: "High-capacity evacuation" },
  { label: "Busch 100", speed: "100", note: "Industrial rotary vane pump" },
];

const vacuumLinePresets = [
  { label: "DN20", diameterMm: 19, note: "19 mm actual bore" },
  { label: "DN40", diameterMm: 38, note: "38 mm actual bore" },
];

const vacuumConditionPresets = [
  { label: "Dry / short line", factor: "1.6", note: "Clean tank, few fittings" },
  { label: "Normal field", factor: "2.8", note: "Hose, valves, self-sealing coupling" },
  { label: "Wet / complex", factor: "4.5", note: "Moisture, dead volume, many bends" },
];

const AIR_DYNAMIC_VISCOSITY_PA_S = 18.5e-6;

function toNumber(value: string, fallback = 0) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function clampPositive(value: number, fallback = 0) {
  return Number.isFinite(value) && value > 0 ? value : fallback;
}

function format(value: number, digits = 2) {
  if (!Number.isFinite(value)) return "—";
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: digits,
    minimumFractionDigits: value >= 10 ? 0 : Math.min(digits, 2),
  }).format(value);
}

export function sf6DensityKgM3(pressureBarAbs: number, temperatureC: number) {
  if (pressureBarAbs <= 0 || temperatureC <= -273.15) return Number.NaN;
  const pressurePa = pressureBarAbs * 100000;
  const temperatureK = temperatureC + 273.15;
  return (pressurePa * SF6_MOLAR_MASS_KG_PER_MOL) / (GAS_CONSTANT * temperatureK);
}

export function sf6MassKg(volumeLiters: number, pressureBarAbs: number, temperatureC: number) {
  return sf6DensityKgM3(pressureBarAbs, temperatureC) * (volumeLiters / 1000);
}

export function saturationVaporPressureHpa(temperatureC: number) {
  const overIce = temperatureC < 0;
  const a = overIce ? 22.587 : 17.625;
  const b = overIce ? 273.86 : 243.04;
  return 6.1094 * Math.exp((a * temperatureC) / (b + temperatureC));
}

export function dewPointFromVaporPressureHpa(vaporPressureHpa: number) {
  if (vaporPressureHpa <= 0) return Number.NaN;
  const ratio = Math.log(vaporPressureHpa / 6.1094);
  const overIce = vaporPressureHpa < 6.1094;
  const a = overIce ? 22.587 : 17.625;
  const b = overIce ? 273.86 : 243.04;
  return (b * ratio) / (a - ratio);
}

export function ppmvFromDewPoint(dewPointC: number, pressureBarAbs: number) {
  const vaporPressureHpa = saturationVaporPressureHpa(dewPointC);
  const pressureHpa = pressureBarAbs * 1000;
  if (pressureHpa <= vaporPressureHpa) return Number.NaN;
  return (vaporPressureHpa / pressureHpa) * 1000000;
}

export function dewPointFromPpmv(ppmv: number, pressureBarAbs: number) {
  if (ppmv <= 0 || ppmv >= 1000000 || pressureBarAbs <= 0) return Number.NaN;
  const pressureHpa = pressureBarAbs * 1000;
  const vaporPressureHpa = (pressureHpa * ppmv) / 1000000;
  return dewPointFromVaporPressureHpa(vaporPressureHpa);
}

export function ppmwFromPpmv(ppmv: number) {
  if (!Number.isFinite(ppmv) || ppmv < 0 || ppmv >= 1000000) return Number.NaN;
  const waterMoleFraction = ppmv / 1000000;
  return 1000000 * waterMoleFraction * WATER_MOLAR_MASS_KG_PER_MOL /
    (waterMoleFraction * WATER_MOLAR_MASS_KG_PER_MOL + (1 - waterMoleFraction) * SF6_MOLAR_MASS_KG_PER_MOL);
}

export function recoveryEstimate(volumeLiters: number, pressureBarAbs: number, temperatureC: number, finalVacuumMbarAbs: number, nominalFlowM3h: number) {
  if (volumeLiters <= 0 || pressureBarAbs <= 0 || temperatureC <= -273.15 || finalVacuumMbarAbs <= 0 || finalVacuumMbarAbs >= pressureBarAbs * 1000 || nominalFlowM3h <= 0) {
    return { initialMass: Number.NaN, residualMass: Number.NaN, recoveredMass: Number.NaN, recoveryRatio: Number.NaN, timeHours: Number.NaN };
  }
  const initialMass = sf6MassKg(volumeLiters, pressureBarAbs, temperatureC);
  const residualMass = sf6MassKg(volumeLiters, finalVacuumMbarAbs / 1000, temperatureC);
  const recoveredMass = initialMass - residualMass;
  return {
    initialMass, residualMass, recoveredMass,
    recoveryRatio: recoveredMass / initialMass,
    timeHours: (volumeLiters / 1000 / nominalFlowM3h) * Math.log((pressureBarAbs * 1000) / finalVacuumMbarAbs),
  };
}

export function leakEstimate(initialPpm: number, finalPpm: number, coverVolumeM3: number, objectVolumeM3: number, hours: number, temperatureC: number) {
  if (initialPpm < 0 || finalPpm < initialPpm || coverVolumeM3 <= objectVolumeM3 || objectVolumeM3 < 0 || hours <= 0 || temperatureC <= -273.15) {
    return { deltaPpm: Number.NaN, leakMlH: Number.NaN, massGh: Number.NaN, massGYear: Number.NaN };
  }
  const deltaPpm = finalPpm - initialPpm;
  const leakM3h = deltaPpm / 1000000 * (coverVolumeM3 - objectVolumeM3) / hours;
  const massGh = leakM3h * sf6DensityKgM3(1.01325, temperatureC) * 1000;
  return { deltaPpm, leakMlH: leakM3h * 1000000, massGh, massGYear: massGh * 24 * 365 };
}

export function convertUnits(bar: number, temperatureC: number, liters: number) {
  if (bar < 0 || temperatureC <= -273.15 || liters < 0) return { kpa: Number.NaN, psi: Number.NaN, mbar: Number.NaN, f: Number.NaN, k: Number.NaN, m3: Number.NaN, ft3: Number.NaN, gallons: Number.NaN };
  return { kpa: bar * 100, psi: bar * 14.5038, mbar: bar * 1000, f: temperatureC * 1.8 + 32, k: temperatureC + 273.15, m3: liters / 1000, ft3: liters * 0.0353147, gallons: liters * 0.264172 };
}

function pipeConductanceM3h(diameterMm: number, lengthM: number, averagePressureMbar: number) {
  const radiusM = (diameterMm / 1000) / 2;
  const pressurePa = Math.max(averagePressureMbar * 100, 0.001);
  const lineLengthM = clampPositive(lengthM, 0.1);
  const viscousM3s =
    (Math.PI * Math.pow(radiusM, 4) * pressurePa) /
    (8 * AIR_DYNAMIC_VISCOSITY_PA_S * lineLengthM);
  const diameterCm = diameterMm / 10;
  const lengthCm = lineLengthM * 100;
  const molecularLs = (12.1 * Math.pow(diameterCm, 3)) / lengthCm;
  const molecularM3h = molecularLs * 3.6;

  return viscousM3s * 3600 + molecularM3h;
}

function effectiveSpeedM3h(pumpSpeedM3h: number, lineConductanceM3h: number) {
  const pump = clampPositive(pumpSpeedM3h, 1);
  const conductance = clampPositive(lineConductanceM3h, 0.001);
  return 1 / (1 / pump + 1 / conductance);
}

export function pumpDownTimeWithLine({
  volumeLiters,
  initialPressureMbar,
  targetPressureMbar,
  pumpSpeedM3h,
  diameterMm,
  lineLengthM,
  fieldFactor,
}: {
  volumeLiters: number;
  initialPressureMbar: number;
  targetPressureMbar: number;
  pumpSpeedM3h: number;
  diameterMm: number;
  lineLengthM: number;
  fieldFactor: number;
}) {
  if (![volumeLiters, initialPressureMbar, targetPressureMbar, pumpSpeedM3h, diameterMm, lineLengthM, fieldFactor].every(Number.isFinite) ||
      volumeLiters <= 0 || initialPressureMbar <= 0 || targetPressureMbar <= 0 || targetPressureMbar >= initialPressureMbar ||
      pumpSpeedM3h <= 0 || diameterMm <= 0 || lineLengthM <= 0 || fieldFactor < 1) {
    return { timeHours: Number.NaN, idealTimeHours: Number.NaN, averageEffectiveSpeed: Number.NaN, minEffectiveSpeed: Number.NaN, startConductance: Number.NaN, finalConductance: Number.NaN, correctionFactor: Number.NaN, pumpdownFactor: Number.NaN, pressureReduction: Number.NaN };
  }
  const volumeM3 = volumeLiters / 1000;
  const pStart = initialPressureMbar;
  const pEnd = targetPressureMbar;
  const correctionFactor = fieldFactor;
  const steps = 48;
  let idealTimeHours = 0;
  let minEffectiveSpeed = Number.POSITIVE_INFINITY;
  let finalConductance = 0;

  for (let index = 0; index < steps; index += 1) {
    const upper = pStart * Math.pow(pEnd / pStart, index / steps);
    const lower = pStart * Math.pow(pEnd / pStart, (index + 1) / steps);
    const averagePressure = (upper + lower) / 2;
    const conductance = pipeConductanceM3h(diameterMm, lineLengthM, averagePressure);
    const speed = effectiveSpeedM3h(pumpSpeedM3h, conductance);
    idealTimeHours += (volumeM3 / speed) * Math.log(upper / lower);
    minEffectiveSpeed = Math.min(minEffectiveSpeed, speed);
    finalConductance = conductance;
  }

  const startConductance = pipeConductanceM3h(diameterMm, lineLengthM, (pStart + pEnd) / 2);
  const timeHours = idealTimeHours * correctionFactor;
  const averageEffectiveSpeed = (volumeM3 * Math.log(pStart / pEnd)) / Math.max(timeHours, 0.000001);

  return {
    timeHours,
    idealTimeHours,
    averageEffectiveSpeed,
    minEffectiveSpeed,
    startConductance,
    finalConductance,
    correctionFactor,
    pumpdownFactor: pStart / pEnd,
    pressureReduction: (1 - pEnd / pStart) * 100,
  };
}

function Field({
  label,
  value,
  onChange,
  suffix,
  step = "any",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  suffix?: string;
  step?: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-700">{label}</span>
      <div className="flex overflow-hidden rounded-md border border-slate-300 bg-white focus-within:border-blue-700 focus-within:ring-2 focus-within:ring-blue-100">
        <input
          type="number"
          step={step}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="min-h-11 w-full min-w-0 px-3 text-sm outline-none"
        />
        {suffix ? (
          <span className="flex min-h-11 items-center border-l bg-slate-50 px-3 text-sm text-slate-500">
            {suffix}
          </span>
        ) : null}
      </div>
    </label>
  );
}

function ResultCard({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div className="rounded-md border border-slate-200 bg-white p-4">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-1 text-2xl font-semibold text-slate-950">{value}</p>
      {note ? <p className="mt-2 text-xs leading-5 text-slate-500">{note}</p> : null}
    </div>
  );
}

function FormulaNote({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-md border border-blue-100 bg-blue-50 p-4 text-sm leading-6 text-blue-950">
      <p className="font-semibold">{title}</p>
      <div className="mt-1 text-blue-900">{children}</div>
    </div>
  );
}

function selectionHref(message: string) {
  return `/contact?message=${encodeURIComponent(message)}`;
}

function RecoveryCalculator() {
  const [volume, setVolume] = useState("1200");
  const [pressure, setPressure] = useState("6");
  const [temperature, setTemperature] = useState("20");
  const [vacuum, setVacuum] = useState("5");
  const [flow, setFlow] = useState("35");

  const result = useMemo(() => {
    return recoveryEstimate(Number(volume), Number(pressure), Number(temperature), Number(vacuum), Number(flow));
  }, [flow, pressure, temperature, vacuum, volume]);

  const selectionMessage = [
    "I would like help selecting SF6 recovery equipment based on these calculator values:",
    `Gas compartment volume: ${volume} L`,
    `Initial pressure: ${pressure} bar abs`,
    `Gas temperature: ${temperature} C`,
    `Final recovery vacuum: ${vacuum} mbar abs`,
    `Nominal recovery flow: ${flow} m3/h`,
    `Estimated recovery time: ${format(result.timeHours * 60, 1)} min`,
    `Recoverable SF6 mass: ${format(result.recoveredMass, 2)} kg`,
    `Residual SF6: ${format(result.residualMass * 1000, 2)} g`,
  ].join("\n");

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <div className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Gas compartment volume" value={volume} onChange={setVolume} suffix="L" />
            <Field label="Initial pressure" value={pressure} onChange={setPressure} suffix="bar abs" />
            <Field label="Gas temperature" value={temperature} onChange={setTemperature} suffix="C" />
            <Field label="Final recovery vacuum" value={vacuum} onChange={setVacuum} suffix="mbar abs" />
            <Field label="Nominal recovery flow" value={flow} onChange={setFlow} suffix="m3/h" />
          </div>
          <div>
            <p className="mb-3 text-sm font-medium text-slate-700">Equipment flow presets</p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {recoveryPresets.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setFlow(preset.flow)}
                  className={`rounded-md border p-3 text-left transition ${
                    flow === preset.flow
                      ? "border-blue-800 bg-blue-50"
                      : "border-slate-200 bg-white hover:border-blue-200 hover:bg-blue-50"
                  }`}
                >
                  <span className="block text-sm font-semibold text-slate-950">{preset.label}</span>
                  <span className="mt-1 block text-xs text-slate-500">{preset.flow} m3/h</span>
                  <span className="mt-1 block text-xs text-slate-500">{preset.note}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="grid gap-4">
          <ResultCard label="Estimated recovery time" value={`${format(result.timeHours * 60, 1)} min`} note="Guide value based on an idealized flow model." />
          <ResultCard label="Recoverable SF6 mass" value={`${format(result.recoveredMass, 2)} kg`} />
          <ResultCard label="Residual SF6 at final vacuum" value={`${format(result.residualMass * 1000, 2)} g`} />
          <ResultCard label="Recovery ratio" value={`${format(result.recoveryRatio * 100, 2)}%`} />
        </div>
      </div>
      <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end">
        <FormulaNote title="Formula used">
          <p>
            Recovery time is estimated as <code>t = (V / Q) x ln(P1 / P2)</code>, where volume and flow
            define the base exchange time and the pressure ratio defines how far the recovery process must go.
            SF6 mass is estimated from the ideal gas relation <code>m = PVM / RT</code>.
          </p>
        </FormulaNote>
        <Link
          href={selectionHref(selectionMessage)}
          className="inline-flex min-h-12 items-center justify-center rounded-md bg-blue-800 px-5 py-3 text-sm font-medium text-white hover:bg-blue-700"
        >
          Send these values for equipment selection
        </Link>
      </div>
    </div>
  );
}

function VacuumCalculator() {
  const [volume, setVolume] = useState("1200");
  const [initialPressure, setInitialPressure] = useState("1013");
  const [targetPressure, setTargetPressure] = useState("1");
  const [pumpSpeed, setPumpSpeed] = useState("64");
  const [lineDiameter, setLineDiameter] = useState("19");
  const [lineLength, setLineLength] = useState("3");
  const [fieldFactor, setFieldFactor] = useState("2.8");

  const result = useMemo(() => {
    const valid = Number(volume) > 0 && Number(initialPressure) > 0 && Number(targetPressure) > 0 && Number(targetPressure) < Number(initialPressure) && Number(pumpSpeed) > 0 && Number(lineDiameter) > 0 && Number(lineLength) > 0 && Number(fieldFactor) >= 1;
    if (!valid) return { timeHours: Number.NaN, idealTimeHours: Number.NaN, averageEffectiveSpeed: Number.NaN, minEffectiveSpeed: Number.NaN, startConductance: Number.NaN, finalConductance: Number.NaN, correctionFactor: Number.NaN, pumpdownFactor: Number.NaN, pressureReduction: Number.NaN };
    return pumpDownTimeWithLine({
      volumeLiters: clampPositive(toNumber(volume), 1),
      initialPressureMbar: clampPositive(toNumber(initialPressure), 1013),
      targetPressureMbar: clampPositive(toNumber(targetPressure), 1),
      pumpSpeedM3h: clampPositive(toNumber(pumpSpeed), 1),
      diameterMm: clampPositive(toNumber(lineDiameter), 19),
      lineLengthM: clampPositive(toNumber(lineLength), 0.1),
      fieldFactor: clampPositive(toNumber(fieldFactor), 2.8),
    });
  }, [fieldFactor, initialPressure, lineDiameter, lineLength, pumpSpeed, targetPressure, volume]);

  const selectionMessage = [
    "I would like help selecting a vacuum pump for SF6 equipment service:",
    `Gas compartment volume: ${volume} L`,
    `Initial pressure: ${initialPressure} mbar abs`,
    `Target pressure: ${targetPressure} mbar abs`,
    `Nominal pump speed: ${pumpSpeed} m3/h`,
    `Connection and line bore: ${lineDiameter} mm`,
    `Line length: ${lineLength} m`,
    `Field correction factor: ${fieldFactor}x`,
    `Average effective speed: ${format(result.averageEffectiveSpeed, 1)} m3/h`,
    `Estimated evacuation time: ${format(result.timeHours * 60, 1)} min`,
  ].join("\n");

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <div className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Gas compartment volume" value={volume} onChange={setVolume} suffix="L" />
            <Field label="Initial pressure" value={initialPressure} onChange={setInitialPressure} suffix="mbar abs" />
            <Field label="Target vacuum" value={targetPressure} onChange={setTargetPressure} suffix="mbar abs" />
            <Field label="Nominal pump speed" value={pumpSpeed} onChange={setPumpSpeed} suffix="m3/h" />
            <Field label="Line length" value={lineLength} onChange={setLineLength} suffix="m" />
            <Field label="Field correction" value={fieldFactor} onChange={setFieldFactor} suffix="x" />
          </div>
          <div>
            <p className="mb-3 text-sm font-medium text-slate-700">Vacuum pump presets</p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {vacuumPumpPresets.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setPumpSpeed(preset.speed)}
                  className={`rounded-md border p-3 text-left transition ${
                    pumpSpeed === preset.speed
                      ? "border-blue-800 bg-blue-50"
                      : "border-slate-200 bg-white hover:border-blue-200 hover:bg-blue-50"
                  }`}
                >
                  <span className="block text-sm font-semibold text-slate-950">{preset.label}</span>
                  <span className="mt-1 block text-xs text-slate-500">{preset.speed} m3/h</span>
                  <span className="mt-1 block text-xs text-slate-500">{preset.note}</span>
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-3 text-sm font-medium text-slate-700">Self-sealing connector and line bore</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {vacuumLinePresets.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setLineDiameter(String(preset.diameterMm))}
                  className={`rounded-md border p-3 text-left transition ${
                    lineDiameter === String(preset.diameterMm)
                      ? "border-blue-800 bg-blue-50"
                      : "border-slate-200 bg-white hover:border-blue-200 hover:bg-blue-50"
                  }`}
                >
                  <span className="block text-sm font-semibold text-slate-950">{preset.label}</span>
                  <span className="mt-1 block text-xs text-slate-500">{preset.note}</span>
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-3 text-sm font-medium text-slate-700">Field condition</p>
            <div className="grid gap-3 sm:grid-cols-3">
              {vacuumConditionPresets.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setFieldFactor(preset.factor)}
                  className={`rounded-md border p-3 text-left transition ${
                    fieldFactor === preset.factor
                      ? "border-blue-800 bg-blue-50"
                      : "border-slate-200 bg-white hover:border-blue-200 hover:bg-blue-50"
                  }`}
                >
                  <span className="block text-sm font-semibold text-slate-950">{preset.label}</span>
                  <span className="mt-1 block text-xs text-slate-500">{preset.factor}x</span>
                  <span className="mt-1 block text-xs text-slate-500">{preset.note}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="grid gap-4">
          <ResultCard label="Scenario-adjusted evacuation time" value={`${format(result.timeHours * 60, 1)} min`} note="Line model multiplied by the selected field factor." />
          <ResultCard label="Line-model baseline time" value={`${format(result.idealTimeHours * 60, 1)} min`} note="Assumes constant rated pump speed and a clean, tight system." />
          <ResultCard label="Average effective pumping speed" value={`${format(result.averageEffectiveSpeed, 1)} m3/h`} note="Scenario-adjusted average, including the field factor." />
          <ResultCard label="Lowest modeled effective speed" value={`${format(result.minEffectiveSpeed, 1)} m3/h`} note="Limited by rated pump speed and estimated hose conductance." />
          <ResultCard label="Line conductance near target" value={`${format(result.finalConductance, 1)} m3/h`} />
          <ResultCard label="Field correction" value={`${format(result.correctionFactor, 1)} x`} />
          <ResultCard label="Pressure reduction" value={`${format(result.pressureReduction, 2)}%`} />
          <ResultCard label="Pump-down factor" value={`${format(result.pumpdownFactor, 1)} x`} />
        </div>
      </div>
      <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end">
        <FormulaNote title="Formula used">
          <p>
            Evacuation is calculated in pressure steps with <code>t = (V / S_eff) x ln(P1 / P2)</code>.
            Effective speed uses the series relation <code>1 / S_eff = 1 / S_pump + 1 / C_line</code>.
            The baseline assumes constant rated pump speed and estimates straight-hose conductance using air properties.
            The field factor is a user-selected scenario allowance for couplings, valves, moisture and dead volume;
            its presets are illustrative, not a measured pump curve. Use manufacturer speed curves and measured
            system conductance for equipment selection.
          </p>
        </FormulaNote>
        <Link
          href={selectionHref(selectionMessage)}
          className="inline-flex min-h-12 items-center justify-center rounded-md bg-blue-800 px-5 py-3 text-sm font-medium text-white hover:bg-blue-700"
        >
          Send vacuum values for pump selection
        </Link>
      </div>
    </div>
  );
}

function DensityCalculator() {
  const [pressure, setPressure] = useState("6");
  const [temperature, setTemperature] = useState("20");
  const [volume, setVolume] = useState("1000");

  const result = useMemo(() => {
    if (Number(pressure) <= 0 || Number(volume) <= 0 || Number(temperature) <= -273.15) return { density: Number.NaN, mass: Number.NaN };
    const density = sf6DensityKgM3(clampPositive(toNumber(pressure), 1), toNumber(temperature, 20));
    const mass = density * (clampPositive(toNumber(volume), 1) / 1000);
    return { density, mass };
  }, [pressure, temperature, volume]);

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Absolute pressure" value={pressure} onChange={setPressure} suffix="bar abs" />
          <Field label="Temperature" value={temperature} onChange={setTemperature} suffix="C" />
          <Field label="Compartment volume" value={volume} onChange={setVolume} suffix="L" />
        </div>
        <div className="grid gap-4">
          <ResultCard label="SF6 density" value={`${format(result.density, 3)} kg/m3`} />
          <ResultCard label="Estimated SF6 mass" value={`${format(result.mass, 2)} kg`} />
        </div>
      </div>
      <FormulaNote title="Formula used">
        <p>
          Density is calculated with the ideal gas equation <code>rho = PM / RT</code>. The mass estimate
          multiplies density by compartment volume.
        </p>
      </FormulaNote>
    </div>
  );
}

function HumidityCalculator() {
  const [pressure, setPressure] = useState("6");
  const [dewPoint, setDewPoint] = useState("-40");
  const [ppmv, setPpmv] = useState("100");

  const result = useMemo(() => {
    if (Number(pressure) <= 0 || Number(dewPoint) < -100 || Number(dewPoint) > 100 || Number(ppmv) <= 0 || Number(ppmv) >= 1000000) return { ppmvFromDew: Number.NaN, ppmwFromDew: Number.NaN, dewFromPpmv: Number.NaN, ppmw: Number.NaN };
    const pressureBar = clampPositive(toNumber(pressure), 1);
    const dew = toNumber(dewPoint, -40);
    const concentration = clampPositive(toNumber(ppmv), 1);
    const calculatedPpmv = ppmvFromDewPoint(dew, pressureBar);
    return {
      ppmvFromDew: calculatedPpmv,
      ppmwFromDew: ppmwFromPpmv(calculatedPpmv),
      dewFromPpmv: dewPointFromPpmv(concentration, pressureBar),
      ppmw: ppmwFromPpmv(concentration),
    };
  }, [dewPoint, ppmv, pressure]);

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Absolute pressure" value={pressure} onChange={setPressure} suffix="bar abs" />
          <Field label="Dew point / frost point" value={dewPoint} onChange={setDewPoint} suffix="C" />
          <Field label="Moisture concentration" value={ppmv} onChange={setPpmv} suffix="ppmv" />
        </div>
        <div className="grid gap-4">
          <ResultCard label="Dew point to ppmv" value={`${format(result.ppmvFromDew, 1)} ppmv`} />
          <ResultCard label="Dew point to ppmw" value={`${format(result.ppmwFromDew, 1)} ppmw`} note="Calculated from water and SF6 molar masses." />
          <ResultCard label="ppmv to dew point" value={`${format(result.dewFromPpmv, 1)} C`} />
          <ResultCard label="ppmv to ppmw" value={`${format(result.ppmw, 1)} ppmw`} />
        </div>
      </div>
      <FormulaNote title="Formula used">
        <p>
          Dew point conversion uses saturation water vapor pressure and absolute gas pressure. Below 0 C,
          the saturation relation is over ice (frost point). ppmw is calculated as a water mass fraction
          using the molar masses of water and SF6.
        </p>
      </FormulaNote>
    </div>
  );
}

function LeakCalculator() {
  const [initial, setInitial] = useState("0");
  const [final, setFinal] = useState("25");
  const [coverVolume, setCoverVolume] = useState("1.5");
  const [objectVolume, setObjectVolume] = useState("0.2");
  const [duration, setDuration] = useState("2");
  const [temperature, setTemperature] = useState("20");

  const result = useMemo(() => {
    return leakEstimate(Number(initial), Number(final), Number(coverVolume), Number(objectVolume), Number(duration), Number(temperature));
  }, [coverVolume, duration, final, initial, objectVolume, temperature]);

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Initial SF6 concentration" value={initial} onChange={setInitial} suffix="ppm" />
          <Field label="Final SF6 concentration" value={final} onChange={setFinal} suffix="ppm" />
          <Field label="Covering volume" value={coverVolume} onChange={setCoverVolume} suffix="m3" />
          <Field label="Test object volume" value={objectVolume} onChange={setObjectVolume} suffix="m3" />
          <Field label="Measurement duration" value={duration} onChange={setDuration} suffix="h" />
          <Field label="Ambient temperature" value={temperature} onChange={setTemperature} suffix="C" />
        </div>
        <div className="grid gap-4">
          <ResultCard label="Concentration increase" value={`${format(result.deltaPpm, 1)} ppm`} />
          <ResultCard label="Volumetric leak rate" value={`${format(result.leakMlH, 2)} mL/h`} />
          <ResultCard label="SF6 mass flow" value={`${format(result.massGh, 4)} g/h`} />
          <ResultCard label="Annualized mass loss" value={`${format(result.massGYear, 1)} g/year`} />
        </div>
      </div>
      <FormulaNote title="Formula used">
        <p>
          The concentration rise is converted into leaked gas volume by <code>Vleak = delta ppm / 1,000,000 x Vfree</code>.
          The mass flow is then estimated from ideal-gas SF6 density at 1.01325 bar absolute and the entered
          temperature. This assumes a sealed, well-mixed cover with no background exchange; annual loss
          assumes the measured rate continues for 8,760 hours.
        </p>
      </FormulaNote>
    </div>
  );
}

function UnitConverter() {
  const [pressureBar, setPressureBar] = useState("1");
  const [temperatureC, setTemperatureC] = useState("20");
  const [volumeL, setVolumeL] = useState("1000");

  const result = useMemo(() => {
    return convertUnits(Number(pressureBar), Number(temperatureC), Number(volumeL));
  }, [pressureBar, temperatureC, volumeL]);

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Pressure" value={pressureBar} onChange={setPressureBar} suffix="bar" />
          <Field label="Temperature" value={temperatureC} onChange={setTemperatureC} suffix="C" />
          <Field label="Volume" value={volumeL} onChange={setVolumeL} suffix="L" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <ResultCard label="Pressure" value={`${format(result.kpa, 2)} kPa`} note={`${format(result.psi, 2)} psi, ${format(result.mbar, 1)} mbar`} />
          <ResultCard label="Temperature" value={`${format(result.f, 1)} F`} note={`${format(result.k, 2)} K`} />
          <ResultCard label="Volume" value={`${format(result.m3, 3)} m3`} note={`${format(result.ft3, 2)} ft3, ${format(result.gallons, 2)} US gal`} />
        </div>
      </div>
      <FormulaNote title="Formula used">
        <p>
          Unit conversion uses fixed engineering factors, including <code>1 bar = 100 kPa</code>,
          <code>1 bar = 14.5038 psi</code>, and <code>1 L = 0.001 m3</code>.
        </p>
      </FormulaNote>
    </div>
  );
}

export function Sf6CalculatorClient() {
  const [mode, setMode] = useState<CalculatorMode>("recovery");

  return (
    <section className="bg-slate-50 py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap gap-2">
          {modes.map((item) => {
            const Icon = item.icon;
            const active = mode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setMode(item.id)}
                className={`inline-flex min-h-11 items-center gap-2 rounded-md border px-4 py-2 text-sm font-medium transition ${
                  active
                    ? "border-blue-800 bg-blue-800 text-white"
                    : "border-slate-200 bg-white text-slate-700 hover:border-blue-200 hover:bg-blue-50"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-6 flex items-start gap-3 border-b border-slate-200 pb-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-blue-800 text-white">
              <Calculator className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-slate-950">SF6 engineering calculator</h2>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
                Use these guide calculations for SF6 recovery planning, vacuum pump-down, mass estimation,
                humidity conversion, leak testing, and common unit conversions.
              </p>
              <p className="mt-2 max-w-3xl text-sm font-medium leading-6 text-amber-700">
                Calculation results are for reference only. Please confirm with actual equipment parameters and site conditions.
              </p>
            </div>
          </div>

          {mode === "recovery" ? <RecoveryCalculator /> : null}
          {mode === "vacuum" ? <VacuumCalculator /> : null}
          {mode === "density" ? <DensityCalculator /> : null}
          {mode === "humidity" ? <HumidityCalculator /> : null}
          {mode === "leak" ? <LeakCalculator /> : null}
          {mode === "units" ? <UnitConverter /> : null}
        </div>

        <div className="mt-6 rounded-md border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
          Calculation results are for reference only. Real recovery and evacuation time depends on service cart
          capacity, pump condition, hose type and length, connector bore, gas temperature, filter
          condition, compartment geometry, moisture release, and site operating conditions. Please confirm final
          specifications before maintenance or quotation decisions.
        </div>
      </div>
    </section>
  );
}
