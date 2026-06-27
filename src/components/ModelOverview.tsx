import { REGRESSION_MODELS, CLASSIFICATION_MODELS } from "@/data/models";
import { Code2, Target, TrendingUp } from "lucide-react";

const taskItems = [
  {
    icon: TrendingUp,
    title: "Regression — Yield Prediction",
    description: "Predict expected yield (t/ha) and yield shortfall (t/ha)",
    models: REGRESSION_MODELS,
  },
  {
    icon: Target,
    title: "Classification — Low-Yield Risk",
    description: "Classify whether yield will fall below crop-specific thresholds",
    models: CLASSIFICATION_MODELS,
  },
];

export default function ModelOverview() {
  return (
    <section className="bg-muted/30 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Model Families</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Two task types, multiple algorithms — all evaluated across 5 forecast windows with rolling-origin cross-validation.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {taskItems.map((task) => {
            const Icon = task.icon;
            return (
              <div key={task.title} className="rounded-xl bg-white p-6 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">{task.title}</h3>
                    <p className="text-sm text-muted-foreground">{task.description}</p>
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  {task.models.map((m) => (
                    <div key={m.id} className="flex items-start gap-3 rounded-lg border border-border p-3">
                      <Code2 className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                      <div>
                        <h4 className="text-sm font-semibold">{m.name}</h4>
                        <p className="text-xs text-muted-foreground">{m.desc}</p>
                        <div className="mt-1.5 flex gap-3 text-xs">
                          {"bestR2" in m && m.bestWindow && (
                            <span className="text-muted-foreground">
                              Best R²: <span className="font-semibold text-foreground">{m.bestR2}</span> at {m.bestWindow}
                            </span>
                          )}
                          {"bestAUC" in m && (
                            <span className="text-muted-foreground">
                              Best AUC: <span className="font-semibold text-foreground">{m.bestAUC}</span>
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
