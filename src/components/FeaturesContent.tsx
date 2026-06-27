"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  Legend,
} from "recharts";
import { ablationResults, soilAttributes, weatherSummary, REGIONS, CROPS, FORECAST_WINDOWS } from "@/data/projectData";
import { Layers, Database, Brain, ShieldCheck, GitCompare, Zap } from "lucide-react";

const ablationData = ablationResults.map((r) => ({
  name: r.featureSet.replace(/_/g, " "),
  RMSE: r.RMSE,
  R2: r.R2,
}));

const soilData = soilAttributes.map((s) => ({
  name: s.name,
  full: s.full,
  importance: s.importance,
}));

const importanceColors: Record<string, string> = {
  high: "#059669",
  medium: "#f59e0b",
  low: "#94a3b8",
};

export default function FeaturesContent() {
  return (
    <main className="flex-1">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold sm:text-3xl">Feature Analysis</h1>
          <p className="mt-1 text-muted-foreground">
            Ablation studies, feature importance, and data characteristics
          </p>
        </div>

        {/* Feature sets overview */}
        <div className="mb-8 grid gap-6 lg:grid-cols-2">
          {/* Ablation study */}
          <div className="rounded-xl border border-border bg-white p-6">
            <div className="flex items-center gap-2">
              <GitCompare className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold">Ablation Study — Feature Sets</h2>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              RMSE comparison across 7 feature configurations (lower is better)
            </p>
            <div className="mt-4 h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={ablationData} layout="vertical" margin={{ top: 5, right: 30, left: 120, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" domain={[0, 1.1]} />
                  <YAxis dataKey="name" type="category" width={120} tick={{ fontSize: 10 }} />
                  <Tooltip />
                  <Bar dataKey="RMSE" fill="#059669" radius={[0, 4, 4, 0]} barSize={20}>
                    {ablationData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 0 || index === 1 ? "#059669" : index === 2 ? "#3b82f6" : "#94a3b8"} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* R² ablation */}
          <div className="rounded-xl border border-border bg-white p-6">
            <div className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-purple-600" />
              <h2 className="text-lg font-semibold">R² by Feature Set</h2>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              R² comparison across 7 feature configurations (higher is better)
            </p>
            <div className="mt-4 h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={ablationData} layout="vertical" margin={{ top: 5, right: 30, left: 120, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" domain={[0.3, 0.8]} />
                  <YAxis dataKey="name" type="category" width={120} tick={{ fontSize: 10 }} />
                  <Tooltip />
                  <Bar dataKey="R2" fill="#8b5cf6" radius={[0, 4, 4, 0]} barSize={20}>
                    {ablationData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 0 || index === 1 ? "#8b5cf6" : index === 2 ? "#3b82f6" : "#c4b5fd"} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Key finding */}
        <div className="mb-8 rounded-xl bg-gradient-to-r from-amber-50 to-orange-50 p-6">
          <div className="flex items-start gap-3">
            <Zap className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
            <div>
              <h3 className="font-semibold text-amber-900">Key Finding: Lagged Yield Dominance</h3>
              <p className="mt-1 text-sm text-amber-800">
                The operational model relies heavily on lagged yield history rather than weather features alone.
                Removing lagged yield increases RMSE from 0.658 to 0.889 (R² drops from 0.730 to 0.507).
                This suggests the model memorizes past yields rather than learning weather-yield relationships —
                a critical limitation for true early-warning capability.
              </p>
            </div>
          </div>
        </div>

        {/* Soil attributes */}
        <div className="mb-8 rounded-xl border border-border bg-white p-6">
          <div className="flex items-center gap-2">
            <Database className="h-5 w-5 text-green-600" />
            <h2 className="text-lg font-semibold">Soil Attributes (10 features × 2 depths)</h2>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            Soil properties at topsoil (0–30cm) and subsoil (30–100cm) depths
          </p>
          <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
            {soilData.map((s) => (
              <div key={s.name} className="rounded-lg border border-border p-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold">{s.name}</span>
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: importanceColors[s.importance] }}
                  />
                </div>
                <p className="mt-0.5 text-xs text-muted-foreground">{s.full}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Weather & data summary */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Data coverage */}
          <div className="rounded-xl border border-border bg-white p-6">
            <div className="flex items-center gap-2">
              <Layers className="h-5 w-5 text-blue-600" />
              <h2 className="text-lg font-semibold">Data Coverage</h2>
            </div>
            <div className="mt-4 space-y-3">
              <div className="flex justify-between border-b border-border pb-2">
                <span className="text-sm text-muted-foreground">Regions</span>
                <span className="font-medium">{REGIONS.map((r) => r.short).join(", ")}</span>
              </div>
              <div className="flex justify-between border-b border-border pb-2">
                <span className="text-sm text-muted-foreground">Crops</span>
                <span className="font-medium">{CROPS.join(", ")}</span>
              </div>
              <div className="flex justify-between border-b border-border pb-2">
                <span className="text-sm text-muted-foreground">Years</span>
                <span className="font-medium">1989–2021 (33 years)</span>
              </div>
              <div className="flex justify-between border-b border-border pb-2">
                <span className="text-sm text-muted-foreground">Observations</span>
                <span className="font-medium">966 unique × 5 windows = 4,830</span>
              </div>
              <div className="flex justify-between border-b border-border pb-2">
                <span className="text-sm text-muted-foreground">Weather records</span>
                <span className="font-medium">82,008 daily records</span>
              </div>
              <div className="flex justify-between pb-2">
                <span className="text-sm text-muted-foreground">Weather stations</span>
                <span className="font-medium">Australia Silo network</span>
              </div>
            </div>
          </div>

          {/* Regional climate */}
          <div className="rounded-xl border border-border bg-white p-6">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-amber-600" />
              <h2 className="text-lg font-semibold">Regional Climate Summary</h2>
            </div>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border text-left text-xs font-medium text-muted-foreground">
                    <th className="pb-3 pr-4">Region</th>
                    <th className="pb-3 pr-4 text-right">Rainfall</th>
                    <th className="pb-3 pr-4 text-right">Avg Temp</th>
                    <th className="pb-3 pr-4 text-right">Evaporation</th>
                    <th className="pb-3 text-right">Solar</th>
                  </tr>
                </thead>
                <tbody>
                  {weatherSummary.map((w) => (
                    <tr key={w.region} className="border-b border-border last:border-0">
                      <td className="py-2.5 pr-4 font-medium">{w.region}</td>
                      <td className="py-2.5 pr-4 text-right">{w.avgRainfall}mm</td>
                      <td className="py-2.5 pr-4 text-right">{w.avgTemp}°C</td>
                      <td className="py-2.5 pr-4 text-right">{w.avgEvaporation}mm</td>
                      <td className="py-2.5 text-right">{w.avgSolar}MJ/m²</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Forecast window details */}
        <div className="mt-8 rounded-xl border border-border bg-white p-6">
          <h2 className="text-lg font-semibold">Forecast Window Details</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Each window aggregates daily weather from May through the end month, capturing conditions during critical growth stages.
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {FORECAST_WINDOWS.map((w) => (
              <div key={w.name} className="rounded-lg border border-border p-4">
                <h3 className="font-semibold">{w.label}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{w.desc}</p>
                <div className="mt-2 flex items-center gap-2">
                  <div className="h-1.5 flex-1 rounded-full bg-primary/20">
                    <div
                      className="h-full rounded-full bg-primary"
                      style={{ width: `${(w.order / FORECAST_WINDOWS.length) * 100}%` }}
                    />
                  </div>
                  <span className="text-xs font-medium">{w.order}/5</span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">~{w.leadWeeks} weeks before harvest</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
