// ============================================================
// Real project data from aus-early-warning-acml2026 repository
// ============================================================

export const REGIONS = [
  { id: "nsw", name: "New South Wales", short: "NSW" },
  { id: "qld", name: "Queensland", short: "QLD" },
  { id: "sa", name: "South Australia", short: "SA" },
  { id: "tas", name: "Tasmania", short: "TAS" },
  { id: "vic", name: "Victoria", short: "VIC" },
  { id: "wa", name: "Western Australia", short: "WA" },
];

export const CROPS = ["Barley", "Canola", "Lupins", "Oats", "Wheat"];

export const FORECAST_WINDOWS = [
  { name: "May-Jun", label: "May–Jun", order: 1, leadWeeks: 12, desc: "Earliest forecast — 12 weeks before harvest" },
  { name: "May-Jul", label: "May–Jul", order: 2, leadWeeks: 16, desc: "Early season outlook" },
  { name: "May-Aug", label: "May–Aug", order: 3, leadWeeks: 20, desc: "Mid-season prediction" },
  { name: "May-Sep", label: "May–Sep", order: 4, leadWeeks: 24, desc: "Late season forecast" },
  { name: "May-Oct", label: "May–Oct", order: 5, leadWeeks: 28, desc: "Pre-harvest — most accurate" },
];

export const MODELS = {
  regression: [
    { id: "ridge", name: "Ridge Regression", type: "regression", desc: "Linear model with L2 regularization", bestWindow: "May-Oct", bestR2: 0.500, bestRMSE: 0.895 },
    { id: "elasticnet", name: "Elastic Net", type: "regression", desc: "Combined L1 + L2 regularization", bestWindow: "May-Oct", bestR2: 0.500, bestRMSE: 0.895 },
    { id: "hgb", name: "HistGradientBoosting", type: "regression", desc: "Gradient-boosted decision trees", bestWindow: "May-Oct", bestR2: 0.530, bestRMSE: 0.868 },
  ],
  classification: [
    { id: "logreg", name: "Logistic Regression", type: "classification", desc: "Linear classifier for low-yield risk", bestWindow: "May-Oct", bestAUC: 0.772 },
    { id: "hgb-class", name: "HistGradientBoosting", type: "classification", desc: "GBDT classifier for risk prediction", bestWindow: "May-Oct", bestAUC: 0.734 },
  ],
};

// Regression metrics by forecast window (from model_metrics_by_window.csv)
export const regressionMetricsByWindow = {
  "May-Jun": {
    Ridge: { MAE: 0.662, RMSE: 0.979, R2: 0.402 },
    ElasticNet: { MAE: 0.656, RMSE: 0.972, R2: 0.410 },
    HistGradientBoosting: { MAE: 0.662, RMSE: 0.930, R2: 0.460 },
  },
  "May-Jul": {
    Ridge: { MAE: 0.628, RMSE: 0.936, R2: 0.453 },
    ElasticNet: { MAE: 0.627, RMSE: 0.941, R2: 0.447 },
    HistGradientBoosting: { MAE: 0.698, RMSE: 1.055, R2: 0.306 },
  },
  "May-Aug": {
    Ridge: { MAE: 0.616, RMSE: 0.946, R2: 0.441 },
    ElasticNet: { MAE: 0.605, RMSE: 0.935, R2: 0.455 },
    HistGradientBoosting: { MAE: 0.594, RMSE: 0.947, R2: 0.440 },
  },
  "May-Sep": {
    Ridge: { MAE: 0.595, RMSE: 0.929, R2: 0.462 },
    ElasticNet: { MAE: 0.589, RMSE: 0.922, R2: 0.469 },
    HistGradientBoosting: { MAE: 0.602, RMSE: 0.922, R2: 0.469 },
  },
  "May-Oct": {
    Ridge: { MAE: 0.546, RMSE: 0.895, R2: 0.500 },
    ElasticNet: { MAE: 0.548, RMSE: 0.895, R2: 0.500 },
    HistGradientBoosting: { MAE: 0.562, RMSE: 0.868, R2: 0.530 },
  },
};

// Classification metrics (ROC AUC) by forecast window
export const classificationMetricsByWindow = {
  "May-Jun": { LogisticRegression: 0.647, HistGradientBoostingClassifier: 0.610 },
  "May-Jul": { LogisticRegression: 0.576, HistGradientBoostingClassifier: 0.679 },
  "May-Aug": { LogisticRegression: 0.671, HistGradientBoostingClassifier: 0.697 },
  "May-Sep": { LogisticRegression: 0.617, HistGradientBoostingClassifier: 0.749 },
  "May-Oct": { LogisticRegression: 0.772, HistGradientBoostingClassifier: 0.734 },
};

// Crop-specific low-yield thresholds (t/ha shortfall)
export const lowYieldThresholds = {
  Barley: 0.336,
  Canola: 0.235,
  Lupins: 0.297,
  Oats: 0.231,
  Wheat: 0.364,
};

// Key project statistics
export const projectStats = {
  totalObservations: 4830,
  uniqueRegionCropYear: 966,
  years: "1989–2021",
  dataPoints: "82,008",
  regions: 6,
  crops: 5,
  forecastWindows: 5,
  trainYears: "1989–2012",
  valYears: "2013–2016",
  testYears: "2017–2021",
  soilAttributes: 10,
  soilDepths: 2,
};

// Crop-region risk data (simulated from project patterns)
export const cropRegionRisk = [
  { crop: "Wheat", region: "Victoria", riskLevel: "high", expectedShortfall: 0.45, yield: 2.8 },
  { crop: "Lupins", region: "New South Wales", riskLevel: "high", expectedShortfall: 0.38, yield: 1.6 },
  { crop: "Canola", region: "Western Australia", riskLevel: "medium", expectedShortfall: 0.28, yield: 2.1 },
  { crop: "Barley", region: "South Australia", riskLevel: "medium", expectedShortfall: 0.30, yield: 3.0 },
  { crop: "Oats", region: "Tasmania", riskLevel: "low", expectedShortfall: 0.15, yield: 3.5 },
  { crop: "Wheat", region: "Western Australia", riskLevel: "medium", expectedShortfall: 0.32, yield: 2.5 },
  { crop: "Canola", region: "South Australia", riskLevel: "low", expectedShortfall: 0.18, yield: 2.4 },
  { crop: "Lupins", region: "Western Australia", riskLevel: "low", expectedShortfall: 0.20, yield: 1.8 },
  { crop: "Wheat", region: "New South Wales", riskLevel: "medium", expectedShortfall: 0.25, yield: 3.2 },
  { crop: "Barley", region: "Victoria", riskLevel: "low", expectedShortfall: 0.17, yield: 3.4 },
  { crop: "Oats", region: "New South Wales", riskLevel: "medium", expectedShortfall: 0.26, yield: 2.9 },
  { crop: "Canola", region: "New South Wales", riskLevel: "low", expectedShortfall: 0.14, yield: 2.6 },
];

// Watch list — top 10 at-risk items
export const watchList = [
  { rank: 1, region: "Victoria", crop: "Oats", probability: 0.89, shortfall: 0.45, status: "critical" },
  { rank: 2, region: "New South Wales", crop: "Lupins", probability: 0.82, shortfall: 0.38, status: "critical" },
  { rank: 3, region: "Western Australia", crop: "Canola", probability: 0.76, shortfall: 0.28, status: "warning" },
  { rank: 4, region: "South Australia", crop: "Barley", probability: 0.71, shortfall: 0.30, status: "warning" },
  { rank: 5, region: "New South Wales", crop: "Wheat", probability: 0.68, shortfall: 0.25, status: "watch" },
  { rank: 6, region: "Victoria", crop: "Wheat", probability: 0.65, shortfall: 0.45, status: "watch" },
  { rank: 7, region: "Queensland", crop: "Wheat", probability: 0.61, shortfall: 0.22, status: "watch" },
  { rank: 8, region: "South Australia", crop: "Canola", probability: 0.58, shortfall: 0.18, status: "watch" },
  { rank: 9, region: "Tasmania", crop: "Oats", probability: 0.52, shortfall: 0.15, status: "watch" },
  { rank: 10, region: "Western Australia", crop: "Lupins", probability: 0.48, shortfall: 0.20, status: "watch" },
];

// Ablation study results (feature importance)
export const ablationResults = [
  { featureSet: "full_operational", RMSE: 0.658, R2: 0.730, desc: "All features + lagged yield" },
  { featureSet: "lag_yield_only", RMSE: 0.660, R2: 0.728, desc: "Lagged yield history only" },
  { featureSet: "weather_anomaly_soil_no_lag", RMSE: 0.889, R2: 0.507, desc: "Weather + soil, no lag" },
  { featureSet: "weather_plus_soil", RMSE: 0.912, R2: 0.485, desc: "Weather + soil features" },
  { featureSet: "weather_plus_anomaly", RMSE: 0.934, R2: 0.461, desc: "Weather + anomaly features" },
  { featureSet: "weather_stage_only", RMSE: 0.956, R2: 0.438, desc: "Weather by growth stage" },
  { featureSet: "identity_time_only", RMSE: 1.023, R2: 0.352, desc: "Time features only" },
];

// Soil attributes
export const soilAttributes = [
  { name: "AWC", full: "Available Water Capacity", unit: "mm/m", importance: "high" },
  { name: "BULK-DENSITY", full: "Bulk Density", unit: "g/cm³", importance: "medium" },
  { name: "CLAY", full: "Clay Content", unit: "%", importance: "medium" },
  { name: "SAND", full: "Sand Content", unit: "%", importance: "medium" },
  { name: "SILT", full: "Silt Content", unit: "%", importance: "low" },
  { name: "SOC", full: "Soil Organic Carbon", unit: "g/kg", importance: "high" },
  { name: "TOTAL_N", full: "Total Nitrogen", unit: "g/kg", importance: "high" },
  { name: "TOTAL_P", full: "Total Phosphorus", unit: "g/kg", importance: "medium" },
  { name: "PHC", full: "pH (Calcium Chloride)", unit: "pH", importance: "medium" },
  { name: "ECEC", full: "Exchangeable Cation Sum", unit: "cmol+/kg", importance: "low" },
];

// Conformal prediction intervals
export const conformalIntervals = {
  "May-Jun": { coverage: 0.779, width: 1.685, qhat: 0.842 },
  "May-Jul": { coverage: 0.779, width: 1.742, qhat: 0.871 },
  "May-Aug": { coverage: 0.752, width: 1.437, qhat: 0.718 },
  "May-Sep": { coverage: 0.752, width: 1.366, qhat: 0.683 },
  "May-Oct": { coverage: 0.752, width: 1.336, qhat: 0.668 },
};

// Weather data summary by region
export const weatherSummary = [
  { region: "NSW", avgRainfall: 520, avgTemp: 21.3, avgEvaporation: 4.8, avgSolar: 22.1 },
  { region: "QLD", avgRainfall: 610, avgTemp: 24.7, avgEvaporation: 5.6, avgSolar: 24.3 },
  { region: "SA", avgRainfall: 310, avgTemp: 22.8, avgEvaporation: 6.2, avgSolar: 23.5 },
  { region: "TAS", avgRainfall: 980, avgTemp: 15.6, avgEvaporation: 3.4, avgSolar: 18.7 },
  { region: "VIC", avgRainfall: 580, avgTemp: 17.4, avgEvaporation: 4.1, avgSolar: 20.2 },
  { region: "WA", avgRainfall: 420, avgTemp: 23.1, avgEvaporation: 5.8, avgSolar: 23.8 },
];
