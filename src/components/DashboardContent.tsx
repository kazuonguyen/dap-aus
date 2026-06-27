"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { regressionMetricsByWindow, cropRegionRisk, watchList, conformalIntervals, weatherSummary, REGIONS } from "@/data/projectData";
import { TrendingDown, AlertTriangle, Eye, CloudRain, Thermometer } from "lucide-react";

const R2_DATA = Object.entries(regressionMetricsByWindow).map(([window, models]) => ({
  window,
  Ridge: models.Ridge.R2,
  ElasticNet: models.ElasticNet.R2,
  HistGradientBoosting: models.HistGradientBoosting.R2,
}));

const RMSE_DATA = Object.entries(regressionMetricsByWindow).map(([window, models]) => ({
  window,
  Ridge: models.Ridge.RMSE,
  ElasticNet: models.ElasticNet.RMSE,
  HistGradientBoosting: models.HistGradientBoosting.RMSE,
}));

const RISK_DATA = cropRegionRisk.map((r) => ({
  name: `${r.crop} (${r.region})`,
  risk: r.riskLevel === "high" ? 3 : r.riskLevel === "medium" ? 2 : 1,
  shortfall: r.expectedShortfall,
}));

const RISK_PIE = [
  { name: "High Risk", value: cropRegionRisk.filter((r) => r.riskLevel === "high").length },
  { name: "Medium Risk", value: cropRegionRisk.filter((r) => r.riskLevel === "medium").length },
  { name: "Low Risk", value: cropRegionRisk.filter((r) => r.riskLevel === "low").length },
];

const CONFORMAL_DATA = Object.entries(conformalIntervals).map(([window, data]) => ({
  window,
  coverage: data.coverage,
  width: data.width,
}));

const WEATHER_DATA = weatherSummary.map((w) => ({
  region: w.region,
  rainfall: w.avgRainfall,
  temp: w.avgTemp,
}));

const COLORS = ["#ef4444", "#f59e0b", "#22c55e"];

function MetricCard({ icon: Icon, label, value, sub, color }: { icon: any; label: string; value: string; sub?: string; color: string }) {
  return (
    <div className="rounded-xl border border-border bg-white p-5">
      <div className="flex items-center gap-2">
        <Icon className={`h-4 w-4 ${color}`} />
        <span className="text-xs font-medium text-muted-foreground">{label}</span>
      </div>
      <p className="mt-2 text-2xl font-bold">{value}</p>
      {sub && <p className="mt-0.5 text-xs text-muted-foreground">{sub}</p>}
    </div>
  );
}

export default function DashboardContent() {
  return (
    <main className="flex-1">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold sm:text-3xl">Dashboard</h1>
          <p className="mt-1 text-muted-foreground">Model performance, risk assessment, and weather overview</p>
        </div>

        {/* Metric cards */}
        <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <MetricCard icon={TrendingDown} label="Best R²" value="0.730" sub="Operational model (May-Oct)" color="text-green-600" />
          <MetricCard icon={AlertTriangle} label="Highest Risk" value="Victoria / Oats" sub="Probability: 89%" color="text-red-600" />
          <MetricCard icon={Eye} label="Watch List" value="10 items" sub="Crop-region combinations" color="text-amber-600" />
          <MetricCard icon={CloudRain} label="Coverage" value="75.2%" sub="Conformal prediction (α=0.2)" color="text-blue-600" />
        </div>

        {/* Charts row 1 */}
        <div className="mb-8 grid gap-6 lg:grid-cols-2">
          {/* R² by window */}
          <div className="rounded-xl border border-border bg-white p-6">
            <h3 className="text-lg font-semibold">R² by Forecast Window</h3>
            <p className="text-sm text-muted-foreground">Model performance improves with more lead time</p>
            <div className="mt-4 h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={R2_DATA} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="window" />
                  <YAxis domain={[0, 0.8]} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="Ridge" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="ElasticNet" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="HistGradientBoosting" fill="#059669" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* RMSE by window */}
          <div className="rounded-xl border border-border bg-white p-6">
            <h3 className="text-lg font-semibold">RMSE by Forecast Window</h3>
            <p className="text-sm text-muted-foreground">Lower is better — error decreases with more lead time</p>
            <div className="mt-4 h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={RMSE_DATA} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="window" />
                  <YAxis domain={[0, 1.1]} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="Ridge" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="ElasticNet" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="HistGradientBoosting" fill="#059669" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Charts row 2 */}
        <div className="mb-8 grid gap-6 lg:grid-cols-3">
          {/* Risk distribution */}
          <div className="rounded-xl border border-border bg-white p-6">
            <h3 className="text-lg font-semibold">Risk Distribution</h3>
            <div className="mt-4 h-56">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={RISK_PIE} cx="50%" cy="50%" innerRadius={50} outerRadius={70} paddingAngle={3} dataKey="value">
                    {RISK_PIE.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-2 flex justify-center gap-4 text-xs">
              {RISK_PIE.map((d, i) => (
                <span key={d.name} className="flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                  {d.name}: {d.value}
                </span>
              ))}
            </div>
          </div>

          {/* Conformal intervals */}
          <div className="rounded-xl border border-border bg-white p-6">
            <h3 className="text-lg font-semibold">Conformal Prediction</h3>
            <p className="text-sm text-muted-foreground">Prediction interval coverage & width</p>
            <div className="mt-4 h-56">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={CONFORMAL_DATA}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="window" />
                  <YAxis yAxisId="left" domain={[0.7, 0.82]} />
                  <YAxis yAxisId="right" orientation="right" domain={[1, 1.8]} />
                  <Tooltip />
                  <Legend />
                  <Line yAxisId="left" type="monotone" dataKey="coverage" stroke="#059669" strokeWidth={2} dot={{ r: 4 }} name="Coverage" />
                  <Line yAxisId="right" type="monotone" dataKey="width" stroke="#f59e0b" strokeWidth={2} dot={{ r: 4 }} name="Width" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Weather overview */}
          <div className="rounded-xl border border-border bg-white p-6">
            <h3 className="text-lg font-semibold">Regional Climate</h3>
            <p className="text-sm text-muted-foreground">Avg rainfall & temperature by region</p>
            <div className="mt-4 h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={WEATHER_DATA}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="region" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" domain={[10, 30]} />
                  <Tooltip />
                  <Legend />
                  <Bar yAxisId="left" dataKey="rainfall" fill="#3b82f6" name="Rainfall (mm)" radius={[4, 4, 0, 0]} />
                  <Bar yAxisId="right" dataKey="temp" fill="#ef4444" name="Temp (°C)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Watch list table */}
        <div className="rounded-xl border border-border bg-white p-6">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Eye className="h-5 w-5 text-amber-600" />
            Watch List — Top 10 At-Risk Combinations
          </h3>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs font-medium text-muted-foreground">
                  <th className="pb-3 pr-4">#</th>
                  <th className="pb-3 pr-4">Region</th>
                  <th className="pb-3 pr-4">Crop</th>
                  <th className="pb-3 pr-4 text-right">Probability</th>
                  <th className="pb-3 pr-4 text-right">Shortfall (t/ha)</th>
                  <th className="pb-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {watchList.map((item) => (
                  <tr key={item.rank} className="border-b border-border last:border-0">
                    <td className="py-3 pr-4 font-mono text-muted-foreground">{item.rank}</td>
                    <td className="py-3 pr-4 font-medium">{item.region}</td>
                    <td className="py-3 pr-4">{item.crop}</td>
                    <td className="py-3 pr-4 text-right font-mono">{(item.probability * 100).toFixed(0)}%</td>
                    <td className="py-3 pr-4 text-right font-mono">{item.shortfall.toFixed(2)}</td>
                    <td className="py-3">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          item.status === "critical"
                            ? "bg-red-100 text-red-700"
                            : item.status === "warning"
                            ? "bg-amber-100 text-amber-700"
                            : "bg-blue-100 text-blue-700"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}
