import { Router } from "express";
import { getSummary } from "./services/summary.service";
import { getDrivers } from "./services/drivers.service";
import { getRiskFactors } from "./services/risk.service";
import { getRecommendations } from "./services/recommendations.service";

const router = Router();


router.get("/recommendations", (_, res) => {
  res.json(getRecommendations());
});

router.get("/risk-factors", (_, res) => {
  res.json(getRiskFactors());
});

router.get("/summary", (_, res) => {
  res.json(getSummary());
});

router.get("/drivers", (_, res) => {
  res.json(getDrivers());
});

export default router;
