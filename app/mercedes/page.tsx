import { TeamDetailPage } from "@/components/team-detail-page";
import { teamData } from "@/lib/team-data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mercedes | F1 Team Deep Dive",
  description:
    "Detailed Mercedes-AMG PETRONAS page with milestones, technical architecture, and animated interactions.",
};

export default function MercedesPage() {
  return (
    <TeamDetailPage team={teamData.mercedes} oppositeTeamPath="/ferrari" />
  );
}
