import Image from "next/image";
import Link from "next/link";
import { ScrollProgressCar } from "@/components/scroll-progress-car";
import { teamData } from "@/lib/team-data";

const teams = [teamData.ferrari, teamData.mercedes] as const;
const performanceStats = [
  { label: "Grand Prix Weekends", value: "24" },
  { label: "Average Pit Stop", value: "2.3s" },
  { label: "Top Speed", value: "360+ km/h" },
  { label: "Global Audience", value: "1.5B+" },
] as const;

export default function Home() {
  return (
    <main className="relative min-h-screen snap-y snap-mandatory overflow-x-clip overflow-y-auto bg-[#04060A] text-white">
      {/* <ScrollProgressCar
        image="/Mercedes-F1-Car-Cockpit-Layout-Innovative-Design-PNG.png"
        theme="mercedes"
      /> */}

      <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#04060A]/70 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
          <p className="text-xs font-black uppercase tracking-[0.28em] text-white/90 md:text-sm">
            Formula 1 Showcase
          </p>
          <div className="flex gap-2 text-[11px] font-bold uppercase tracking-[0.18em] md:text-xs">
            <a href="#home" className="rounded-full border border-white/20 px-3 py-2 hover:bg-white/10">
              Home
            </a>
            <a href="#teams" className="rounded-full border border-white/20 px-3 py-2 hover:bg-white/10">
              Teams
            </a>
            <a href="#performance" className="rounded-full border border-white/20 px-3 py-2 hover:bg-white/10">
              Performance
            </a>
          </div>
        </nav>
      </header>

      <section
        id="home"
        className="relative isolate flex min-h-screen snap-start items-center justify-center overflow-hidden px-6 pt-24 md:px-10"
      >
        <video
          className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/ferrari-car.png"
        >
          <source src="/Lewis%20Absolutely%20FLEW!.mp4" type="video/mp4" />
        </video>
        <div className="pointer-events-none absolute inset-0 -z-10 bg-black/65" />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1),transparent_40%)]" />

        <div className="absolute left-1/2 top-1/3 h-72 w-72 -translate-x-[40%] rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="absolute left-1/2 top-1/3 h-72 w-72 -translate-x-[65%] rounded-full bg-red-500/20 blur-3xl" />

        <div className="relative mx-auto max-w-5xl text-center">
          {/* <p className="mx-auto inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/85 backdrop-blur">
            Motorsport platform
          </p> */}
          <h1 className="mt-6 bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-5xl font-black leading-tight text-transparent md:text-8xl">
            Formula 1
            <br />
            Team Dynamics
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-zinc-200 md:text-lg">
            A high-end digital experience focused on speed, engineering, and team
            identity across the grid’s two most iconic manufacturers.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/ferrari"
              className="rounded-full bg-[#DC0000] px-6 py-3 text-sm font-bold uppercase tracking-[0.18em] transition hover:-translate-y-0.5 hover:bg-[#ff2d2d]"
            >
              Explore Ferrari
            </Link>
            <Link
              href="/mercedes"
              className="rounded-full bg-[#00D2BE] px-6 py-3 text-sm font-bold uppercase tracking-[0.18em] text-[#032225] transition hover:-translate-y-0.5 hover:bg-[#3cf3e0]"
            >
              Explore Mercedes
            </Link>
          </div>
        </div>
      </section>

      <section
        id="teams"
        className="relative grid min-h-screen snap-start grid-rows-2 border-y border-white/10 md:grid-rows-1 md:grid-cols-2"
      >
        {teams.map((team) => (
          <article key={team.key} className="group relative isolate overflow-hidden">
            <Image
              src={team.heroImage}
              alt={`${team.shortName} F1 team section`}
              fill
              className="object-cover transition duration-700 group-hover:scale-105"
            />
            <div
              className={`absolute inset-0 ${team.key === "ferrari" ? "bg-[#1B0505]/65" : "bg-[#021619]/65"}`}
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.22),transparent_46%)]" />

            <div className="relative z-10 flex h-full flex-col justify-end p-8 md:p-12">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/75">
                {team.base}
              </p>
              <h2 className="mt-3 text-4xl font-black md:text-5xl">{team.shortName}</h2>
              <p className="mt-3 max-w-md text-sm text-white/80 md:text-base">
                {team.championships}
              </p>
              <Link
                href={`/${team.key}`}
                className="mt-6 inline-flex w-fit rounded-full border border-white/35 bg-white/10 px-5 py-3 text-xs font-bold uppercase tracking-[0.18em] backdrop-blur transition hover:bg-white/20"
              >
                Open Team Profile
              </Link>
            </div>
          </article>
        ))}
      </section>

      <section
        id="performance"
        className="relative flex min-h-screen snap-start items-center border-b border-white/10 bg-[linear-gradient(140deg,#0A0E14_0%,#05070A_55%,#10131C_100%)] px-6 py-20 md:px-10"
      >
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:100%_34px] opacity-20" />
        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/65">
              Performance intelligence
            </p>
            <h3 className="mt-4 text-4xl font-black leading-tight md:text-6xl">
              Data-driven racing,
              <br />
              engineered execution.
            </h3>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-zinc-300 md:text-base">
              Modern Formula 1 teams operate as high-frequency engineering systems.
              Aerodynamics, simulation, strategy, and pit operations converge to
              convert milliseconds into championship results.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {performanceStats.map((item) => (
              <article
                key={item.label}
                className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur"
              >
                <p className="text-xs uppercase tracking-[0.2em] text-white/60">
                  {item.label}
                </p>
                <p className="mt-3 text-3xl font-black text-white">{item.value}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
