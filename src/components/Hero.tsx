import { BUSINESS } from '@/data/business';

export default function Hero() {
  return (
    <section className="w-full bg-slate-50 px-4 sm:px-6 pt-8 pb-8 sm:pt-14 sm:pb-12 text-center">
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        <h1 className="max-w-[20ch] sm:max-w-3xl text-balance text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight text-slate-900">
          {BUSINESS.tagline}
        </h1>

        <p className="mt-4 text-base sm:text-lg font-semibold text-green-800">
          Washington State E-Cycle Partner
        </p>

        <p className="mt-1 max-w-xl text-sm sm:text-base text-slate-600 leading-relaxed">
          Serving Olympia, Lacey, Tumwater &amp; Thurston County
        </p>

        <a
          href="#location-hours"
          className="mt-6 w-full max-w-sm sm:w-auto inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-green-600 hover:bg-green-700 px-8 py-3.5 text-base sm:text-lg font-bold text-white shadow-sm focus-visible:ring-2 focus-visible:ring-green-700 focus-visible:ring-offset-2 transition-colors"
        >
          Get Directions &amp; Hours
          <span aria-hidden="true">&darr;</span>
        </a>

        <p className="mt-3 text-sm sm:text-base font-semibold text-slate-700">
          {BUSINESS.dropOffBadge}
        </p>

        <p className="mt-5 max-w-lg text-xs sm:text-sm leading-relaxed text-slate-600">
          {BUSINESS.postcardHeadline}
        </p>
      </div>
    </section>
  );
}
