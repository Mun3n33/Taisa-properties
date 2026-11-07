export default function Home() {
  return (
    <main className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-4 py-8 text-white sm:px-6 sm:py-12">
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-0 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-emerald-400/15 blur-3xl sm:h-96 sm:w-96"
      />
      <section className="w-full max-w-3xl rounded-3xl border border-white/10 bg-white/5 px-5 py-12 text-center shadow-2xl shadow-black/20 backdrop-blur-sm sm:px-10 sm:py-16 md:px-16">
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.24em] text-emerald-300 sm:text-sm sm:tracking-[0.3em]">
          Land sales made simple
        </p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
          Taisa Properties
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-6 text-slate-300 sm:mt-6 sm:text-base sm:leading-7 md:text-lg">
          A new property experience is taking shape. This temporary page
          confirms that the project foundation is running successfully.
        </p>
      </section>
    </main>
  );
}
