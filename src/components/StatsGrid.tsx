import { projectStats } from "@/data/projectData";
import { Database, Calendar, Layers, FileText } from "lucide-react";

const statItems = [
  {
    icon: Database,
    label: "Data Points",
    value: projectStats.dataPoints,
    desc: "Daily weather records",
    color: "text-blue-600 bg-blue-50",
  },
  {
    icon: Calendar,
    label: "Observations",
    value: projectStats.uniqueRegionCropYear.toString(),
    desc: "Region × Crop × Year",
    color: "text-green-600 bg-green-50",
  },
  {
    icon: Layers,
    label: "Forecast Windows",
    value: projectStats.forecastWindows.toString(),
    desc: "May-Jun through May-Oct",
    color: "text-amber-600 bg-amber-50",
  },
  {
    icon: FileText,
    label: "Total Rows",
    value: projectStats.totalObservations.toString(),
    desc: "Expanded panel dataset",
    color: "text-purple-600 bg-purple-50",
  },
];

export default function StatsGrid() {
  return (
    <section className="border-b border-border bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {statItems.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="rounded-xl border border-border p-5 transition-colors hover:border-primary/30 hover:shadow-sm">
                <div className={`inline-flex h-10 w-10 items-center justify-center rounded-lg ${stat.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <p className="mt-3 text-2xl font-bold tracking-tight">{stat.value}</p>
                <p className="text-sm font-medium text-foreground">{stat.label}</p>
                <p className="text-xs text-muted-foreground">{stat.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
