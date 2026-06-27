import { FORECAST_WINDOWS } from "@/data/projectData";
import { Clock } from "lucide-react";

export default function ForecastWindows() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Forecast Windows</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Five lead-time windows from May, each providing progressively more information as the growing season advances.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {FORECAST_WINDOWS.map((w, i) => (
            <div
              key={w.name}
              className={`relative overflow-hidden rounded-xl border border-border p-5 transition-all hover:shadow-md ${
                i === FORECAST_WINDOWS.length - 1 ? "ring-2 ring-primary/20" : ""
              }`}
            >
              {i === FORECAST_WINDOWS.length - 1 && (
                <div className="absolute right-2 top-2 rounded-full bg-primary px-2 py-0.5 text-[10px] font-semibold text-white">
                  Best
                </div>
              )}
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" />
                <span className="text-xs font-medium text-muted-foreground">Order {w.order}</span>
              </div>
              <h3 className="mt-2 text-xl font-bold">{w.label}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{w.desc}</p>
              <div className="mt-3 rounded-lg bg-muted px-3 py-1.5 text-center text-sm font-semibold text-foreground">
                ~{w.leadWeeks} weeks lead
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
