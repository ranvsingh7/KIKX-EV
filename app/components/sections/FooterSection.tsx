export default function FooterSection() {
  return (
    <footer className="relative border-t border-white/10 py-16">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 md:flex-row md:items-start md:justify-between md:px-10">
        <div className="flex flex-col gap-4">
          <div className="text-lg font-semibold uppercase tracking-[0.5em] text-white">
            KIKX EV
          </div>
          <p className="max-w-sm text-sm leading-6 text-slate-400">
            Premium electric mobility designed for the future of urban motion.
          </p>
        </div>
        <div className="grid gap-6 text-sm text-slate-400 md:grid-cols-2 lg:grid-cols-3">
          <div className="flex flex-col gap-3">
            <span className="text-xs uppercase tracking-[0.3em] text-slate-300">
              Contact
            </span>
            <a href="mailto:kikxele@gmail.com" className="transition hover:text-white">
              kikxele@gmail.com
            </a>
            <a href="tel:+919910596636" className="transition hover:text-white">
              +91 99105 96636
            </a>
            <a href="tel:+917011264900" className="transition hover:text-white">
              +91 70112 64900
            </a>
            <span className="text-xs uppercase tracking-[0.3em] text-slate-300">
              Dealership
            </span>
            <span>Pan-India</span>
          </div>
          <div className="flex flex-col gap-3">
            <span className="text-xs uppercase tracking-[0.3em] text-slate-300">
              Office
            </span>
            <span>
              Ambika Inn Complex, Fire Station Road, Sector 5, Noida
            </span>
            <span>Near Metro Station, Sector 15, Noida - 201301</span>
          </div>
          <div className="flex flex-col gap-3">
            <span className="text-xs uppercase tracking-[0.3em] text-slate-300">
              Newsletter
            </span>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white placeholder:text-slate-500"
              />
              <button className="rounded-full border border-white/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-white">
                Join
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
