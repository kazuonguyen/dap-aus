import Link from "next/link";
import { ArrowRight, Sprout, Globe, ShieldCheck, Brain } from "lucide-react";

const features = [
  { icon: Globe, title: "6 Australian Regions", desc: "NSW, QLD, SA, TAS, VIC, WA" },
  { icon: Sprout, title: "5 Major Crops", desc: "Wheat, Barley, Canola, Oats, Lupins" },
  { icon: Brain, title: "ML-Powered Models", desc: "Ridge, ElasticNet, HistGradientBoosting" },
  { icon: ShieldCheck, title: "Uncertainty Quantified", desc: "Conformal prediction intervals" },
];

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="gradient-hero px-4 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="animate-fade-in-up">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm text-white/90 backdrop-blur-sm">
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-300" />
              ACML 2026 Research Project
            </div>
          </div>

          <h1 className="mt-6 max-w-3xl animate-fade-in-up delay-100 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Stage-Aware Early Warning for
            <span className="block text-green-200">Australian Winter Crop Yield</span>
          </h1>

          <p className="mt-6 max-w-2xl animate-fade-in-up delay-200 text-lg text-green-100 sm:text-xl">
            Forecast yield shortfalls using 38 years of daily weather data (1989–present) and soil properties across 6 Australian regions. Run models directly in your browser.
          </p>

          <div className="mt-8 flex flex-wrap gap-4 animate-fade-in-up delay-300">
            <Link
              href="/model"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-primary-dark transition-colors hover:bg-green-50"
            >
              Try Model Lab
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
            >
              View Dashboard
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4 animate-fade-in-up delay-400">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="rounded-xl bg-white/10 p-4 backdrop-blur-sm">
                  <Icon className="h-6 w-6 text-green-200" />
                  <h3 className="mt-2 text-sm font-semibold text-white">{f.title}</h3>
                  <p className="mt-1 text-xs text-green-200">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
