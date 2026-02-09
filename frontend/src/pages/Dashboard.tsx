import { Container, Typography, Grid } from "@mui/material";
import { useEffect, useState } from "react";
import SummaryCard from "../components/SummaryCard";
import { fetchSummary, fetchDrivers } from "../api";
import DriversChart from "../components/DriversChart";

interface Summary {
  currentQuarterRevenue: number;
  target: number;
  gapPercentage: number | null;
  qoqChangePercentage: number | null;
}

export default function Dashboard() {
  const [summary, setSummary] = useState<Summary | null>(null);
  const [drivers, setDrivers] = useState<any>(null);

  useEffect(() => {
    fetchSummary().then(res => setSummary(res.data));
    fetchDrivers().then(res => setDrivers(res.data));
  }, []);

  return (
    <Container maxWidth="xl" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Revenue Intelligence Console
      </Typography>

      <Grid container spacing={3}>
        {summary && (
          <>
            <Grid item xs={12} md={3}>
              <SummaryCard
                title="Revenue (QTD)"
                value={`₹${summary.currentQuarterRevenue.toLocaleString()}`}
              />
            </Grid>

            <Grid item xs={12} md={3}>
              <SummaryCard
                title="Target"
                value={`₹${summary.target.toLocaleString()}`}
              />
            </Grid>

            <Grid item xs={12} md={3}>
              <SummaryCard
                title="Gap"
                value={
                  summary.gapPercentage !== null
                    ? `${summary.gapPercentage.toFixed(1)}%`
                    : "—"
                }
                color={
                  summary.gapPercentage !== null && summary.gapPercentage < 0
                    ? "red"
                    : "green"
                }
              />
            </Grid>

            <Grid item xs={12} md={3}>
              <SummaryCard
                title="QoQ Change"
                value={
                  summary.qoqChangePercentage !== null
                    ? `${summary.qoqChangePercentage.toFixed(1)}%`
                    : "—"
                }
              />
            </Grid>
          </>
        )}

        {drivers && (
          <Grid item xs={12}>
            <Typography variant="h5" sx={{ mt: 4 }}>
              Revenue Drivers
            </Typography>
            <DriversChart data={drivers} />
          </Grid>
        )}
      </Grid>
    </Container>
  );
}
