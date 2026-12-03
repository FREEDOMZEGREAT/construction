import Image from "next/image";
import Link from "next/link";

const features = [
  {
    number: "01",
    icon: "▤",
    title: "Know your numbers",
    description:
      "Keep BOQs, budgets and actual costs connected, so every decision is based on the latest numbers.",
  },
  {
    number: "02",
    icon: "⌁",
    title: "Keep work moving",
    description:
      "Coordinate procurement, materials and approvals without chasing updates across spreadsheets.",
  },
  {
    number: "03",
    icon: "↗",
    title: "See the whole site",
    description:
      "Track progress, site reports and project health in one clear view, wherever work takes you.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-slate-900">
      <header className="relative z-10 border-b border-slate-200/80 bg-white/95">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          <Link href="/" aria-label="Simbatech Construct home" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-green text-lg font-black text-white shadow-sm shadow-brand-green/20">
              S
            </span>
            <span className="font-display text-base font-extrabold tracking-tight sm:text-lg">
              Simbatech <span className="text-brand-green">Construct</span>
            </span>
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
            <a href="#platform" className="text-sm font-medium text-slate-600 transition hover:text-brand-green">
              Platform
            </a>
            <a href="#how-it-works" className="text-sm font-medium text-slate-600 transition hover:text-brand-green">
              How it works
            </a>
            <a href="#about" className="text-sm font-medium text-slate-600 transition hover:text-brand-green">
              About
            </a>
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-4">
            <Link
              href="/login"
              className="rounded-lg px-2 py-2 text-sm font-semibold text-slate-700 transition hover:text-brand-green sm:px-3"
            >
              Sign in
            </Link>
            <Link
              href="/register"
              className="rounded-lg bg-brand-green px-3.5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-brand-green-700 sm:px-5 sm:text-sm"
            >
              Get started
            </Link>
          </div>
        </div>
      </header>

      <section className="relative isolate">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -right-36 -top-32 h-[540px] w-[540px] rounded-full bg-brand-green-50/80 blur-3xl" />
          <div className="absolute left-0 top-24 h-80 w-80 rounded-full bg-amber-50/70 blur-3xl" />
        </div>
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 pb-14 pt-12 sm:px-8 sm:pb-20 sm:pt-16 lg:grid-cols-[0.92fr_1.08fr] lg:gap-8 lg:px-10 lg:pb-24 lg:pt-20">
          <div className="relative z-10 max-w-xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-green-100 bg-white/80 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.13em] text-brand-green-700 shadow-sm sm:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-green" />
              Built for the way you build
            </div>
            <h1 className="font-display text-[2.75rem] font-black leading-[1.04] tracking-[-0.045em] text-slate-950 sm:text-6xl lg:text-[4.15rem]">
              Build with
              <br />
              <span className="text-brand-green">confidence.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              One clear view of every project. Bring budgets, materials, teams and site progress together—and keep the
              work moving forward.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/register"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand-green px-6 text-sm font-bold text-white shadow-lg shadow-brand-green/20 transition hover:-translate-y-0.5 hover:bg-brand-green-700"
              >
                Start building better <span aria-hidden="true">→</span>
              </Link>
              <a
                href="#platform"
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-slate-200 bg-white/80 px-6 text-sm font-bold text-slate-700 transition hover:border-brand-green-100 hover:text-brand-green"
              >
                Explore the platform
              </a>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-500 sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <span className="text-brand-green">✓</span> Project-first
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="text-brand-green">✓</span> Made for construction teams
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[650px] lg:-mr-8 lg:max-w-none">
            <div aria-hidden="true" className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-brand-green-100/60 via-white to-amber-100/50 blur-2xl" />
            <div className="relative overflow-hidden rounded-[1.5rem] border border-white bg-[#eef4ef] shadow-[0_30px_90px_-35px_rgba(15,35,27,0.35)] sm:rounded-[2rem]">
              <Image
                src="/construction-hero.svg"
                alt="Illustration of a construction site with a tower crane and project dashboard"
                width={1200}
                height={900}
                priority
                className="h-auto w-full"
                sizes="(max-width: 1024px) 100vw, 55vw"
              />
            </div>
            <div className="absolute -bottom-4 left-3 flex items-center gap-3 rounded-xl border border-slate-100 bg-white px-3.5 py-3 shadow-xl shadow-slate-900/10 sm:bottom-7 sm:-left-5 sm:gap-3.5 sm:rounded-2xl sm:px-4 sm:py-3.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-green-50 text-lg text-brand-green sm:h-11 sm:w-11">
                ↗
              </span>
              <span>
                <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400 sm:text-[11px]">
                  Project progress
                </span>
                <span className="mt-0.5 block text-sm font-extrabold text-slate-900 sm:text-base">Moving forward</span>
              </span>
              <span className="ml-1 rounded-full bg-brand-green-50 px-2 py-1 text-[10px] font-bold text-brand-green-700 sm:text-xs">
                On track
              </span>
            </div>
          </div>
        </div>
      </section>

      <section id="platform" className="border-y border-slate-100 bg-slate-50/80">
        <div className="mx-auto grid max-w-7xl gap-5 px-5 py-9 sm:grid-cols-3 sm:gap-8 sm:px-8 sm:py-11 lg:px-10">
          <div className="sm:border-r sm:border-slate-200">
            <p className="font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">One workspace</p>
            <p className="mt-1 text-sm text-slate-500">From the first estimate to the final handover.</p>
          </div>
          <div className="sm:border-r sm:border-slate-200 sm:pl-5">
            <p className="font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">Every team</p>
            <p className="mt-1 text-sm text-slate-500">Office, procurement and site—working from the same plan.</p>
          </div>
          <div className="sm:pl-5">
            <p className="font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">Clear next steps</p>
            <p className="mt-1 text-sm text-slate-500">Spot what needs attention before it slows the project down.</p>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-green">The whole job, in view</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Less chasing. More building.
          </h2>
          <p className="mt-4 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
            Construction has enough moving parts. Simbatech Construct gives your team one practical place to plan work,
            follow costs and stay in sync.
          </p>
        </div>
        <div className="mt-9 grid gap-4 sm:mt-12 sm:grid-cols-3 sm:gap-5">
          {features.map((feature) => (
            <article key={feature.number} className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:border-brand-green-100 hover:shadow-lg hover:shadow-slate-900/5 sm:p-6">
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-green-50 text-xl font-bold text-brand-green">
                  {feature.icon}
                </span>
                <span className="font-mono text-xs font-semibold tracking-widest text-slate-300">{feature.number}</span>
              </div>
              <h3 className="mt-5 font-display text-lg font-extrabold text-slate-900">{feature.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="px-5 pb-16 sm:px-8 sm:pb-20 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 overflow-hidden rounded-3xl bg-slate-950 px-6 py-9 text-white sm:px-10 sm:py-12 lg:flex-row lg:items-center lg:justify-between lg:px-14">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-green-100">Your next project starts here</p>
            <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
              Make every project easier to manage.
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              Give your team the clarity to plan well, work together and deliver with confidence.
            </p>
          </div>
          <Link
            href="/register"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-brand-green px-6 text-sm font-bold text-white transition hover:bg-brand-green-500"
          >
            Get started <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <Link href="/" className="flex items-center gap-2 font-display text-sm font-extrabold text-slate-900">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-green text-xs font-black text-white">S</span>
            Simbatech Construct
          </Link>
          <p className="text-xs text-slate-500">Tools for the people who build what’s next.</p>
          <div className="flex items-center gap-5 text-xs font-semibold text-slate-600">
            <Link href="/login" className="transition hover:text-brand-green">Sign in</Link>
            <Link href="/register" className="transition hover:text-brand-green">Create an account</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
