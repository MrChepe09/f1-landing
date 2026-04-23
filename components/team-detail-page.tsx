import Image from "next/image";
import Link from "next/link";
import { ScrollProgressCar } from "@/components/scroll-progress-car";
import type { TeamData } from "@/lib/team-data";

type TeamDetailPageProps = {
  team: TeamData;
  oppositeTeamPath: string;
  reverseCar?: boolean;
};

export function TeamDetailPage({
  team,
  oppositeTeamPath,
  reverseCar,
}: TeamDetailPageProps) {
  const isFerrari = team.key === "ferrari";

  return (
    <main
      className="relative min-h-screen overflow-x-clip text-white"
      style={{
        background: `linear-gradient(160deg, ${team.colors.secondary} 0%, #070A0F 40%, #0B0E14 100%)`,
      }}
    >
      <ScrollProgressCar
        image={team.carImage}
        theme={team.key}
        reverse={reverseCar}
      />

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent_42%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:100%_40px] opacity-15" />

      <section className="relative mx-auto grid max-w-7xl gap-8 px-6 pb-10 pt-8 md:px-10 lg:grid-cols-[1.2fr_0.8fr] lg:pt-14">
        <div className="space-y-6">
          <div className="flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-[0.22em]">
            <Link
              href="/"
              className="rounded-full border border-white/25 bg-white/5 px-3 py-2 text-white/80 hover:bg-white/10"
            >
              Back to landing
            </Link>
            <Link
              href={oppositeTeamPath}
              className="rounded-full border border-white/25 bg-white/5 px-3 py-2 text-white/80 hover:bg-white/10"
            >
              Explore {isFerrari ? "Mercedes" : "Ferrari"}
            </Link>
          </div>

          <p
            className="inline-block rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.22em]"
            style={{
              color: team.colors.highlight,
              border: `1px solid ${team.colors.highlight}66`,
              backgroundColor: `${team.colors.primary}22`,
            }}
          >
            Team deep dive
          </p>

          <h1 className="text-4xl font-black leading-tight md:text-6xl">
            {team.name}
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">
            Full-page profile with team identity, technical architecture, current
            roster, and key moments that define the modern Formula 1 operation.
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["Base", team.base],
              ["Team Principal", team.teamPrincipal],
              ["Power Unit", team.powerUnit],
              ["First Entry", team.firstEntry],
            ].map(([label, value]) => (
              <div
                key={label}
                className="rounded-2xl border border-white/15 bg-white/5 p-4 backdrop-blur"
              >
                <p className="text-xs uppercase tracking-[0.18em] text-white/60">
                  {label}
                </p>
                <p className="mt-2 text-sm font-semibold leading-relaxed text-white/90">
                  {value}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="group relative overflow-hidden rounded-3xl border border-white/20 bg-white/5 p-3 backdrop-blur">
          <Image
            src={team.heroImage}
            alt={`${team.shortName} Formula 1 car on track`}
            // width={1280}
            // height={720}
            objectFit="cover"
            fill={true}
            className="h-full min-h-[320px] w-full rounded-2xl object-cover transition-transform duration-700 group-hover:scale-105"
            priority
          />
          <div className="pointer-events-none absolute inset-3 rounded-2xl ring-1 ring-white/20" />
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl space-y-12 px-6 pb-24 md:px-10">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {team.stats.map((stat) => (
            <article
              key={stat.label}
              className="rounded-2xl border border-white/15 bg-white/5 p-5 transition-transform hover:-translate-y-1"
            >
              <p className="text-sm uppercase tracking-[0.18em] text-white/60">
                {stat.label}
              </p>
              <p className="mt-3 text-2xl font-extrabold" style={{ color: team.colors.highlight }}>
                {stat.value}
              </p>
            </article>
          ))}
        </div>

        <section className="grid gap-8 lg:grid-cols-2">
          <article className="rounded-3xl border border-white/15 bg-white/5 p-6 md:p-8">
            <h2 className="text-2xl font-black">Technical architecture</h2>
            <div className="mt-6 space-y-3">
              {team.technicalSpecs.map((item) => (
                <div
                  key={item.label}
                  className="flex items-start justify-between gap-4 border-b border-white/10 pb-3 text-sm"
                >
                  <p className="font-semibold text-white/75">{item.label}</p>
                  <p className="max-w-[60%] text-right text-white/90">{item.value}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-3xl border border-white/15 bg-white/5 p-6 md:p-8">
            <h2 className="text-2xl font-black">Driver lineup</h2>
            <div className="mt-6 space-y-4">
              {team.drivers.map((driver) => (
                <div
                  key={driver.number}
                  className="flex items-center justify-between rounded-2xl border border-white/12 bg-black/20 px-4 py-3"
                >
                  <div>
                    <p className="font-bold">{driver.name}</p>
                    <p className="text-sm text-white/70">{driver.role}</p>
                  </div>
                  <p className="text-3xl font-black" style={{ color: team.colors.highlight }}>
                    {driver.number}
                  </p>
                </div>
              ))}
            </div>
          </article>
        </section>

        <section className="rounded-3xl border border-white/15 bg-white/5 p-6 md:p-8">
          <h2 className="text-2xl font-black">Milestones</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {team.milestones.map((item) => (
              <article
                key={item.year}
                className="rounded-2xl border border-white/12 bg-black/20 p-5"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
                  {item.year}
                </p>
                <h3 className="mt-2 text-lg font-bold">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/80">{item.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-black">Team atmosphere</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {team.gallery.map((image, idx) => (
              <div
                key={image}
                className="group overflow-hidden rounded-2xl border border-white/15 bg-white/5"
              >
                <Image
                  src={image}
                  alt={`${team.shortName} gallery image ${idx + 1}`}
                  width={1280}
                  height={720}
                  className="h-64 w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-white/20 bg-white/5 p-8 text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-white/65">
            Championship focus
          </p>
          <h2 className="mt-3 text-3xl font-black" style={{ color: team.colors.highlight }}>
            {team.championships}
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-white/75 md:text-base">
            This section is designed as an interview-grade frontend showcase: rich
            layout composition, animated interaction, theme consistency, and
            modular architecture suited for easy API integration later.
          </p>
        </section>
      </section>
    </main>
  );
}
