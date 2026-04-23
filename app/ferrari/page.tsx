import { TeamDetailPage } from "@/components/team-detail-page";
import { teamData } from "@/lib/team-data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ferrari | F1 Team Deep Dive",
  description: "Detailed Scuderia Ferrari page with history, tech specs, lineup, and animated storytelling.",
};

export default function FerrariPage() {
  return <TeamDetailPage team={teamData.ferrari} oppositeTeamPath="/mercedes" />;
}
