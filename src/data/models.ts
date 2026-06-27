export const REGRESSION_MODELS = [
  {
    id: "ridge",
    name: "Ridge",
    desc: "Linear model with L2 regularization",
    bestWindow: "May-Oct",
    bestR2: 0.500,
    bestRMSE: 0.895,
  },
  {
    id: "elasticnet",
    name: "Elastic Net",
    desc: "Combined L1 + L2 regularization",
    bestWindow: "May-Oct",
    bestR2: 0.500,
    bestRMSE: 0.895,
  },
  {
    id: "hgb",
    name: "HistGradientBoosting",
    desc: "Gradient-boosted decision trees",
    bestWindow: "May-Oct",
    bestR2: 0.530,
    bestRMSE: 0.868,
  },
];

export const CLASSIFICATION_MODELS = [
  {
    id: "logreg",
    name: "Logistic Regression",
    desc: "Linear classifier for low-yield risk",
    bestWindow: "May-Oct",
    bestAUC: 0.772,
  },
  {
    id: "hgb-class",
    name: "HistGradientBoosting",
    desc: "GBDT classifier for risk prediction",
    bestWindow: "May-Oct",
    bestAUC: 0.734,
  },
];
