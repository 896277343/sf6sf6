import type { Metadata } from "next";
import { siteConfig } from "@/site.config";
import TimelineContent from "./timeline-content";

export const metadata: Metadata = {
  title: "SF6 Gas-Insulated Switchgear Maintenance Process | Recovery and Refilling",
  description: "A seven-step SF6 gas handling process for gas-insulated switchgear maintenance, from analysis and recovery through repair, new or regenerated gas, refilling and completion.",
  alternates: { canonical: `${siteConfig.site_domain}/applications/gis-maintenance-process` },
};

export default function GisMaintenanceProcessPage() {
  return <TimelineContent />;
}
