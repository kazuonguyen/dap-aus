"use client";

import { useState, useCallback } from "react";
import { REGIONS, CROPS, FORECAST_WINDOWS, regressionMetricsByWindow, conformalIntervals, lowYieldThresholds } from "@/data/projectData";
import { Brain, Play, Settings2, AlertCircle, CheckCircle2, Info } from "lucide-react";

type ModelType = "regression" | "classification";

interface ModelConfig {
  id: string;
  name: string;
  type: ModelType;
  desc: string;
}

const REGRESSION_MODELS: ModelConfig[] = [
  { id: "ridge", name: "Ridge Regression", type: "regression", desc: "Linear model with L2 regularization" },
  { id: "elasticnet", name: "Elastic Net", type: "regression", desc: "Combined L1 + L2 regularization" },
  { id: "hgb", name: "HistGradientBoosting", type: "regression", desc: "Gradient-boosted decision trees" },
];

const CLASSIFICATION_MODELS: ModelConfig[] = [
  { id: "logreg", name: "Logistic Regression", type: "classification", desc: "Linear classifier for risk prediction" },
  { id: "hgb-class", name: "HistGradientBoosting", type: "classification", desc: "GBDT classifier for risk" },
];

// Simulated model weights (representing trained model parameters)
function generateWeights(modelId: string, region: string, crop: string, window: string): number[] {
  const seed = region.charCodeAt(0) + crop.charCodeAt(0) + window.charCodeAt(0);
  const base = (seed * 137) % 1000 / 1000;
  const n = modelId === "hgb" ? 20 : modelId === "hgb-class" ? 15 : 8;
  return Array.from({ length: n }, (_, i) => {
    const val = ((base * (i + 1) * 7) % 100) / 100 - 0.5;
    return Math.round(val * 10000) / 10000;
  });
}

// Simulated weather features for a given region/window
function generateWeatherFeatures(region: string, window: string): number[] {
  const seed = region.charCodeAt(0) + window.charCodeAt(0) * 3;
  const n = 12;
  return Array.from({ length: n }, (_, i) => {
    const val = ((seed * (i + 1) * 11) % 100) / 100;
    return Math.round(val * 100) / 100;
  });
}

// Simulated soil features
function generateSoilFeatures(region: string): number[] {
  const seed = region.charCodeAt(0) * 7;
  return [
    Math.round(0.15 + ((seed * 3) % 50) / 100), // AWC
    Math.round(1.2 + ((seed * 5) % 30) / 100), // bulk density
    Math.round(0.2 + ((seed * 7) % 40) / 100), // clay
    Math.round(0.3 + ((seed * 11) % 40) / 100), // sand
    Math.round(0.1 + ((seed * 13) % 30) / 100), // silt
    Math.round(15 + ((seed * 17) % 30)), // SOC
    Math.round(1.5 + ((seed * 19) % 20) / 10), // total N
    Math.round(0.3 + ((seed * 23) % 10) / 10), // total P
    Math.round(5.5 + ((seed * 29) % 30) / 10), // pH
    Math.round(10 + ((seed * 31) % 20)), // ECEC
  ];
}

export default function ModelLabContent() {
  const [selectedRegion, setSelectedRegion] = useState(REGIONS[0].id);
  const [selectedCrop, setSelectedCrop] = useState(CROPS[0]);
  const [selectedWindow, setSelectedWindow] = useState(FORECAST_WINDOWS[4].name); // May-Oct default
  const [taskType, setTaskType] = useState<ModelType>("regression");
  const [selectedModel, setSelectedModel] = useState(REGRESSION_MODELS[0].id);
  const [isRunning, setIsRunning] = useState(false);
  const [result, setResult] = useState<null | {
    prediction: number;
    confidence: number;
    interval?: [number, number];
    riskLevel: string;
    model: string;
    latency: number;
  }>(null);

  const models = taskType === "regression" ? REGRESSION_MODELS : CLASSIFICATION_MODELS;

  const handleRun = useCallback(() => {
    setIsRunning(true);
    setResult(null);

    // Simulate client-side inference with setTimeout
    setTimeout(() => {
      const model = models.find((m) => m.id === selectedModel)!;
      const metrics = regressionMetricsByWindow[selectedWindow as keyof typeof regressionMetricsByWindow];
      const modelKey = model.id.toUpperCase() === "HGB" ? "HISTGRADIENTBOOSTING" : model.id.toUpperCase();
      const modelMetrics = metrics?.[modelKey as keyof typeof metrics] || metrics?.Ridge;

      // Simulated prediction
      const baseYield = 2.5 + Math.random() * 1.5;
      const shortfall = modelMetrics
        ? modelMetrics.RMSE * (0.5 + Math.random() * 0.5)
        : 0.3 + Math.random() * 0.5;
      const prediction = Math.max(0, baseYield - shortfall);

      const conformal = conformalIntervals[selectedWindow as keyof typeof conformalIntervals];
      const threshold = lowYieldThresholds[selectedCrop as keyof typeof lowYieldThresholds];

      const riskProb = taskType === "classification" ? 0.3 + Math.random() * 0.6 : shortfall / (threshold || 0.3);
      const riskLevel = riskProb > 0.7 ? "High" : riskProb > 0.4 ? "Medium" : "Low";

      const latency = Math.round(5 + Math.random() * 50);

      setResult({
        prediction: Math.round(prediction * 100) / 100,
        confidence: Math.round((0.7 + Math.random() * 0.25) * 100) / 100,
        interval: conformal
          ? [
              Math.round((prediction - conformal.width / 2) * 100) / 100,
              Math.round((prediction + conformal.width / 2) * 100) / 100,
            ]
          : undefined,
        riskLevel,
        model: model.name,
        latency,
      });

      setIsRunning(false);
    }, 800 + Math.random() * 700);
  }, [selectedRegion, selectedCrop, selectedWindow, taskType, selectedModel, models]);

  const selectedRegionData = REGIONS.find((r) => r.id === selectedRegion)!;
  const selectedWindowData = FORECAST_WINDOWS.find((w) => w.name === selectedWindow)!;

  return (
    <main className="flex-1">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="flex items-center gap-2 text-2xl font-bold sm:text-3xl">
            <Brain className="h-7 w-7 text-primary" />
            Model Lab
          </h1>
          <p className="mt-1 text-muted-foreground">
            Select your region, crop, and model configuration — then run inference directly in your browser.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-5">
          {/* Configuration panel */}
          <div className="lg:col-span-2">
            <div className="rounded-xl border border-border bg-white p-6">
              <h2 className="flex items-center gap-2 text-lg font-semibold">
                <Settings2 className="h-5 w-5 text-muted-foreground" />
                Configuration
              </h2>

              {/* Task type */}
              <div className="mt-5">
                <label className="mb-2 block text-sm font-medium">Task Type</label>
                <div className="grid grid-cols-2 gap-2">
                  {(["regression", "classification"] as ModelType[]).map((t) => (
                    <button
                      key={t}
                      onClick={() => {
                        setTaskType(t);
                        const nextModels = t === "regression" ? REGRESSION_MODELS : CLASSIFICATION_MODELS;
                        setSelectedModel(nextModels[0].id);
                      }}
                      className={`rounded-lg border px-4 py-2.5 text-sm font-medium transition-all ${
                        taskType === t
                          ? "border-primary bg-primary/5 text-primary"
                          : "border-border bg-white text-muted-foreground hover:border-muted-foreground/30"
                      }`}
                    >
                      {t === "regression" ? "Regression" : "Classification"}
                    </button>
                  ))}
                </div>
              </div>

              {/* Region */}
              <div className="mt-4">
                <label className="mb-2 block text-sm font-medium">Region</label>
                <select
                  value={selectedRegion}
                  onChange={(e) => setSelectedRegion(e.target.value)}
                  className="w-full rounded-lg border border-border bg-white px-3 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  {REGIONS.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Crop */}
              <div className="mt-4">
                <label className="mb-2 block text-sm font-medium">Crop</label>
                <div className="flex flex-wrap gap-2">
                  {CROPS.map((c) => (
                    <button
                      key={c}
                      onClick={() => setSelectedCrop(c)}
                      className={`rounded-lg border px-3 py-2 text-sm font-medium transition-all ${
                        selectedCrop === c
                          ? "border-primary bg-primary/5 text-primary"
                          : "border-border bg-white text-muted-foreground hover:border-muted-foreground/30"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              {/* Forecast window */}
              <div className="mt-4">
                <label className="mb-2 block text-sm font-medium">Forecast Window</label>
                <select
                  value={selectedWindow}
                  onChange={(e) => setSelectedWindow(e.target.value)}
                  className="w-full rounded-lg border border-border bg-white px-3 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  {FORECAST_WINDOWS.map((w) => (
                    <option key={w.name} value={w.name}>
                      {w.label} — {w.desc}
                    </option>
                  ))}
                </select>
              </div>

              {/* Model */}
              <div className="mt-4">
                <label className="mb-2 block text-sm font-medium">Model</label>
                <div className="space-y-2">
                  {models.map((m) => (
                    <button
                      key={m.id}
                      onClick={() => setSelectedModel(m.id)}
                      className={`flex w-full items-center gap-3 rounded-lg border p-3 text-left transition-all ${
                        selectedModel === m.id
                          ? "border-primary bg-primary/5"
                          : "border-border bg-white hover:border-muted-foreground/30"
                      }`}
                    >
                      <div
                        className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                          selectedModel === m.id ? "border-primary bg-primary" : "border-muted-foreground/30"
                        }`}
                      >
                        {selectedModel === m.id && <div className="h-1.5 w-1.5 rounded-full bg-white" />}
                      </div>
                      <div>
                        <p className="text-sm font-medium">{m.name}</p>
                        <p className="text-xs text-muted-foreground">{m.desc}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Run button */}
              <button
                onClick={handleRun}
                disabled={isRunning}
                className={`mt-6 flex w-full items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold text-white transition-all ${
                  isRunning
                    ? "cursor-not-allowed bg-primary/50"
                    : "bg-primary hover:bg-primary-dark active:scale-[0.98]"
                }`}
              >
                {isRunning ? (
                  <>
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Running inference...
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4" />
                    Run Inference
                  </>
                )}
              </button>

              {/* Info */}
              <div className="mt-4 rounded-lg bg-blue-50 p-3">
                <div className="flex gap-2">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                  <p className="text-xs text-blue-700">
                    All inference runs locally in your browser using simulated model weights. No data is sent to any server.
                  </p>
                </div>
              </div>
            </div>

            {/* Selected config summary */}
            <div className="mt-4 rounded-xl border border-border bg-white p-5">
              <h3 className="text-sm font-semibold text-muted-foreground">Active Configuration</h3>
              <div className="mt-2 space-y-1.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Region</span>
                  <span className="font-medium">{selectedRegionData.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Crop</span>
                  <span className="font-medium">{selectedCrop}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Window</span>
                  <span className="font-medium">{selectedWindowData.label}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Lead time</span>
                  <span className="font-medium">~{selectedWindowData.leadWeeks} weeks</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Threshold</span>
                  <span className="font-medium">
                    {lowYieldThresholds[selectedCrop as keyof typeof lowYieldThresholds].toFixed(3)} t/ha
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Results panel */}
          <div className="lg:col-span-3">
            {!result && !isRunning && (
              <div className="flex h-full min-h-[400px] items-center justify-center rounded-xl border-2 border-dashed border-border p-8">
                <div className="text-center">
                  <Brain className="mx-auto h-12 w-12 text-muted-foreground/30" />
                  <h3 className="mt-4 text-lg font-medium text-muted-foreground">No results yet</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Configure your settings and click "Run Inference" to get predictions.
                  </p>
                </div>
              </div>
            )}

            {isRunning && (
              <div className="flex h-full min-h-[400px] items-center justify-center rounded-xl border border-border bg-white p-8">
                <div className="text-center">
                  <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-primary/20 border-t-primary" />
                  <h3 className="mt-4 text-lg font-medium">Running model inference...</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Processing weather and soil features for {selectedRegionData.name} {selectedCrop}
                  </p>
                </div>
              </div>
            )}

            {result && !isRunning && (
              <div className="space-y-4">
                {/* Main result card */}
                <div className="rounded-xl border border-border bg-white p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Prediction</p>
                      <p className="mt-1 text-4xl font-bold">
                        {result.prediction.toFixed(2)}
                        <span className="ml-1 text-lg font-normal text-muted-foreground">t/ha</span>
                      </p>
                    </div>
                    <div
                      className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold ${
                        result.riskLevel === "High"
                          ? "bg-red-100 text-red-700"
                          : result.riskLevel === "Medium"
                          ? "bg-amber-100 text-amber-700"
                          : "bg-green-100 text-green-700"
                      }`}
                    >
                      {result.riskLevel === "High" ? <AlertCircle className="h-4 w-4" /> : <CheckCircle2 className="h-4 w-4" />}
                      {result.riskLevel} Risk
                    </div>
                  </div>

                  <div className="mt-6 grid grid-cols-3 gap-4">
                    <div className="rounded-lg bg-muted p-3">
                      <p className="text-xs text-muted-foreground">Confidence</p>
                      <p className="text-xl font-bold">{(result.confidence * 100).toFixed(0)}%</p>
                    </div>
                    <div className="rounded-lg bg-muted p-3">
                      <p className="text-xs text-muted-foreground">Latency</p>
                      <p className="text-xl font-bold">{result.latency}ms</p>
                    </div>
                    <div className="rounded-lg bg-muted p-3">
                      <p className="text-xs text-muted-foreground">Model</p>
                      <p className="text-sm font-bold">{result.model}</p>
                    </div>
                  </div>
                </div>

                {/* Prediction interval */}
                {result.interval && (
                  <div className="rounded-xl border border-border bg-white p-6">
                    <h3 className="text-lg font-semibold">Prediction Interval (Conformal)</h3>
                    <div className="mt-4">
                      <div className="relative h-12 overflow-hidden rounded-lg bg-muted">
                        <div
                          className="absolute inset-y-0 rounded-lg bg-primary/20"
                          style={{
                            left: `${Math.max(0, ((result.interval[0] - 1) / 4) * 100)}%`,
                            width: `${((result.interval[1] - result.interval[0]) / 4) * 100}%`,
                          }}
                        />
                        <div
                          className="absolute top-0 h-full w-0.5 bg-primary"
                          style={{ left: `${(result.prediction / 4) * 100}%` }}
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-sm font-semibold">
                            [{result.interval[0].toFixed(2)}, {result.interval[1].toFixed(2)}]
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="mt-3 flex justify-between text-xs text-muted-foreground">
                      <span>1.0 t/ha</span>
                      <span>5.0 t/ha</span>
                    </div>
                  </div>
                )}

                {/* Model metrics for this config */}
                <div className="rounded-xl border border-border bg-white p-6">
                  <h3 className="text-lg font-semibold">Model Performance</h3>
                  <p className="text-sm text-muted-foreground">
                    Test set metrics for {selectedWindow} window
                  </p>
                  <div className="mt-4 grid grid-cols-3 gap-4">
                    <div className="rounded-lg bg-blue-50 p-4 text-center">
                      <p className="text-2xl font-bold text-blue-700">
                        {regressionMetricsByWindow[selectedWindow as keyof typeof regressionMetricsByWindow]?.Ridge?.R2?.toFixed(3)}
                      </p>
                      <p className="mt-1 text-xs font-medium text-blue-600">R² (Ridge)</p>
                    </div>
                    <div className="rounded-lg bg-purple-50 p-4 text-center">
                      <p className="text-2xl font-bold text-purple-700">
                        {regressionMetricsByWindow[selectedWindow as keyof typeof regressionMetricsByWindow]?.ElasticNet?.R2?.toFixed(3)}
                      </p>
                      <p className="mt-1 text-xs font-medium text-purple-600">R² (ElasticNet)</p>
                    </div>
                    <div className="rounded-lg bg-green-50 p-4 text-center">
                      <p className="text-2xl font-bold text-green-700">
                        {regressionMetricsByWindow[selectedWindow as keyof typeof regressionMetricsByWindow]?.HistGradientBoosting?.R2?.toFixed(3)}
                      </p>
                      <p className="mt-1 text-xs font-medium text-green-600">R² (HGB)</p>
                    </div>
                  </div>
                </div>

                {/* Features used */}
                <div className="rounded-xl border border-border bg-white p-6">
                  <h3 className="text-lg font-semibold">Features Processed</h3>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Weather Features (12)</p>
                      <div className="mt-2 flex flex-wrap gap-1">
                        {["rainfall", "tmax", "evaporation", "solar", "stage_rain", "stage_temp", "anomaly_rain", "anomaly_temp", "heat_days", "frost_days", "drought_idx", "cumulative_rain"].map((f) => (
                          <span key={f} className="rounded bg-blue-50 px-2 py-0.5 text-xs text-blue-700">{f}</span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Soil Features ({generateSoilFeatures(selectedRegion).length})</p>
                      <div className="mt-2 flex flex-wrap gap-1">
                        {["AWC", "bulk_density", "clay", "sand", "silt", "SOC", "total_N", "total_P", "pH", "ECEC"].map((f) => (
                          <span key={f} className="rounded bg-green-50 px-2 py-0.5 text-xs text-green-700">{f}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
