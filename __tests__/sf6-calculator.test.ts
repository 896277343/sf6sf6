import { describe, expect, it } from "vitest";
import { convertUnits, dewPointFromPpmv, leakEstimate, ppmvFromDewPoint, ppmwFromPpmv, pumpDownTimeWithLine, recoveryEstimate, saturationVaporPressureHpa, sf6DensityKgM3, sf6MassKg } from "@/app/sf6-calculator/sf6-calculator-client";

describe("SF6 engineering calculator", () => {
  it("uses absolute pressure and volume consistently for ideal-gas mass", () => {
    const density = sf6DensityKgM3(1, 20);
    expect(density).toBeCloseTo(5.99, 1);
    expect(sf6MassKg(1000, 1, 20)).toBeCloseTo(density, 8);
    expect(sf6MassKg(100, 1, 20)).toBeCloseTo(density / 10, 8);
    expect(sf6MassKg(1000, 2, 20)).toBeCloseTo(density * 2, 8);
  });

  it("round-trips dew point and frost point through ppmv", () => {
    for (const point of [-60, -40, -10, 0, 20]) {
      const ppmv = ppmvFromDewPoint(point, 6);
      expect(dewPointFromPpmv(ppmv, 6)).toBeCloseTo(point, 6);
    }
    expect(saturationVaporPressureHpa(0)).toBeCloseTo(6.1094, 4);
    expect(ppmvFromDewPoint(0, 1)).toBeCloseTo(6109.4, 1);
    expect(ppmwFromPpmv(100)).toBeCloseTo(12.334, 2);
  });

  it("keeps evacuation estimates responsive to pump and line capacity", () => {
    const base = { volumeLiters: 1200, initialPressureMbar: 1013, targetPressureMbar: 1, pumpSpeedM3h: 64, diameterMm: 19, lineLengthM: 3, fieldFactor: 2.8 };
    const standard = pumpDownTimeWithLine(base);
    expect(standard.timeHours).toBeGreaterThan(0);
    expect(standard.timeHours).toBeGreaterThan(standard.idealTimeHours);
    expect(pumpDownTimeWithLine({ ...base, volumeLiters: 2400 }).timeHours).toBeCloseTo(standard.timeHours * 2, 8);
    expect(pumpDownTimeWithLine({ ...base, diameterMm: 38 }).timeHours).toBeLessThan(standard.timeHours);
    expect(pumpDownTimeWithLine({ ...base, pumpSpeedM3h: 100 }).timeHours).toBeLessThan(standard.timeHours);
    expect(pumpDownTimeWithLine({ ...base, targetPressureMbar: 1200 }).timeHours).toBeNaN();
    expect(pumpDownTimeWithLine({ ...base, fieldFactor: 1 }).timeHours).toBeCloseTo(standard.idealTimeHours, 8);
  });

  it("calculates recovery consistently even when the initial mass is below one kilogram", () => {
    const result = recoveryEstimate(10, 1, 20, 100, 4);
    expect(result.initialMass).toBeLessThan(1);
    expect(result.recoveryRatio).toBeCloseTo(0.9, 10);
    expect(result.recoveredMass + result.residualMass).toBeCloseTo(result.initialMass, 10);
    expect(result.timeHours).toBeCloseTo(0.01 / 4 * Math.log(10), 10);
    expect(recoveryEstimate(10, 1, 20, 1000, 4).timeHours).toBeNaN();
  });

  it("converts a sealed-cover ppm rise into volumetric and mass leak rates", () => {
    const result = leakEstimate(10, 110, 1.2, 0.2, 2, 20);
    expect(result.leakMlH).toBeCloseTo(50, 8);
    expect(result.massGh).toBeCloseTo(0.05 * sf6DensityKgM3(1.01325, 20), 8);
    expect(result.massGYear).toBeCloseTo(result.massGh * 8760, 8);
    expect(leakEstimate(110, 10, 1.2, 0.2, 2, 20).leakMlH).toBeNaN();
  });

  it("uses standard pressure, temperature and volume conversions", () => {
    const result = convertUnits(1, 0, 1000);
    expect(result.kpa).toBe(100);
    expect(result.mbar).toBe(1000);
    expect(result.psi).toBeCloseTo(14.5038, 4);
    expect(result.f).toBe(32);
    expect(result.k).toBe(273.15);
    expect(result.m3).toBe(1);
    expect(result.ft3).toBeCloseTo(35.3147, 4);
    expect(result.gallons).toBeCloseTo(264.172, 3);
  });
});
