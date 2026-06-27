import { ShieldCheck, TrendingDown, Database, Brain } from "lucide-react";

const details = [
  {
    icon: ShieldCheck,
    title: "What We Predict",
    content:
      "The system forecasts Australian winter crop yield shortfalls — when actual yields fall below the expected linear trend. We predict both the continuous yield shortfall (t/ha) and classify the risk of low-yield events for 5 major crops across 6 states.",
  },
  {
    icon: TrendingDown,
    title: "Why It Matters",
    content:
      "Australian agriculture faces increasing climate variability. Early warnings of yield shortfalls give farmers, policymakers, and supply chain operators critical lead time (12–28 weeks before harvest) to make informed decisions about planting, irrigation, and market strategy.",
  },
  {
    icon: Database,
    title: "Data Sources",
    content:
      "Daily weather data from the Australia Silo network (1989–present, 82,008 records) combined with 10 soil attributes across 2 depth layers (topsoil 0–30cm, subsoil 30–100cm). Yield data from AustCropRrt covering 966 unique region-crop-year observations.",
  },
  {
    icon: Brain,
    title: "Methodology",
    content:
      "Stage-aware feature engineering captures weather conditions during critical crop growth stages. Two model families: history-free (weather + soil only) and operational (with lagged yield history). The operational model achieves R² = 0.730 for the May-Oct window.",
  },
];

export default function AboutSection() {
  return (
    <section className="bg-muted/30 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">About the Project</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A stage-aware early-warning system built for Australian winter crop management.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {details.map((d) => {
            const Icon = d.icon;
            return (
              <div key={d.title} className="rounded-xl bg-white p-6 shadow-sm">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{d.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d.content}</p>
              </div>
            );
          })}
        </div>

        {/* Data timeline */}
        <div className="mt-12 rounded-xl bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold">Data Timeline & Splits</h3>
          <div className="mt-4 flex items-center gap-1 overflow-x-auto">
            {Array.from({ length: 33 }, (_, i) => {
              const year = 1989 + i;
              let color = "bg-blue-200";
              let label = year.toString();
              if (year >= 2013 && year <= 2016) {
                color = "bg-amber-400";
                label = year.toString();
              } else if (year >= 2017 && year <= 2021) {
                color = "bg-red-300";
                label = year.toString();
              }
              return (
                <div
                  key={year}
                  className={`flex flex-1 flex-col items-center rounded-sm ${color} px-0.5 py-2 min-w-[28px]`}
                  title={`${year}: ${year <= 2012 ? "Training" : year <= 2016 ? "Validation" : "Test"}`}
                >
                  <span className="text-[8px] font-medium text-foreground/60">{label.slice(2)}</span>
                </div>
              );
            })}
          </div>
          <div className="mt-3 flex gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <span className="h-3 w-3 rounded-sm bg-blue-200" /> Train (1989–2012)
            </span>
            <span className="flex items-center gap-1">
              <span className="h-3 w-3 rounded-sm bg-amber-400" /> Validation (2013–2016)
            </span>
            <span className="flex items-center gap-1">
              <span className="h-3 w-3 rounded-sm bg-red-300" /> Test (2017–2021)
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
