import heroImage from "../../../assets/hero.jpg";

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden border-b border-[#262626] bg-[#070707] text-white"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-linear-to-b from-black/20 via-black/65 to-black/80"
        aria-hidden="true"
      />

      <div className="container relative z-10 mx-auto flex min-h-screen items-center px-6 pt-20">
        <div className="max-w-170 py-20">
          <p className="mb-8 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.42em] text-[#ff2a2a] sm:text-sm">
            <span className="h-px w-12 bg-[#ff2a2a]" />
            Portf&oacute;lio Autoral &middot; Vol. 01
          </p>

          <h1 className="font-bangers text-[clamp(4.5rem,10vw,9rem)] uppercase leading-[0.9] tracking-normal">
            <span className="block text-white">Tinta.</span>
            <span className="block text-[#ff2a2a]">Sangue.</span>
            <span className="block text-white">Narrativa.</span>
          </h1>

          <p className="mt-9 max-w-155 text-lg leading-relaxed text-zinc-300 sm:text-xl">
            Ilustra&ccedil;&otilde;es e hist&oacute;rias em quadrinhos que respiram sombra.
            <br />
            Cada p&aacute;gina &eacute; um assalto aos sentidos.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#quadrinhos"
              className="inline-flex h-14 items-center justify-center gap-3 bg-[#ff2a2a] px-7 text-sm font-black uppercase tracking-wide text-white transition-colors hover:bg-white hover:text-[#ff2a2a]"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 5.5h6.5A3.5 3.5 0 0 1 14 9v9.5a3.5 3.5 0 0 0-3.5-3.5H4V5.5Z"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <path
                  d="M20 5.5h-6.5A3.5 3.5 0 0 0 10 9v9.5a3.5 3.5 0 0 1 3.5-3.5H20V5.5Z"
                  stroke="currentColor"
                  strokeWidth="2"
                />
              </svg>
              Ler quadrinhos
              <span className="text-xl leading-none" aria-hidden="true">
                &rarr;
              </span>
            </a>

            <a
              href="#artes"
              className="inline-flex h-14 items-center justify-center gap-3 border-2 border-white/85 px-7 text-sm font-black uppercase tracking-wide text-white transition-colors hover:border-[#ff2a2a] hover:bg-[#ff2a2a]"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M12 3v3M12 18v3M3 12h3M18 12h3M5.64 5.64l2.12 2.12M16.24 16.24l2.12 2.12M18.36 5.64l-2.12 2.12M7.76 16.24l-2.12 2.12"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="2" />
              </svg>
              Ver portf&oacute;lio
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 right-6 z-10 hidden items-center gap-4 text-[10px] uppercase tracking-[0.28em] text-zinc-400 [writing-mode:vertical-rl] lg:flex">
        <span>Scroll</span>
        <span className="h-12 w-px bg-zinc-600" />
      </div>
    </section>
  );
}

export default Hero;
