import { useEffect, useRef } from "react";
import * as d3 from "d3";

interface Props {
  data: {
    pipelineSize: number;
    winRatePercentage: number | null;
    averageDealSize: number;
    averageSalesCycleDays: number;
  };
}

export default function DriversChart({ data }: Props) {
  const ref = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;

    const metrics = [
      { label: "Pipeline", value: data.pipelineSize },
      { label: "Win Rate %", value: data.winRatePercentage ?? 0 },
      { label: "Avg Deal", value: data.averageDealSize },
      { label: "Cycle Days", value: data.averageSalesCycleDays }
    ];

    const svg = d3.select(ref.current);
    svg.selectAll("*").remove();

    const width = 500;
    const height = 250;

    svg.attr("width", width).attr("height", height);

    const x = d3
      .scaleBand()
      .domain(metrics.map(d => d.label))
      .range([40, width - 20])
      .padding(0.4);

    const y = d3
      .scaleLinear()
      .domain([0, d3.max(metrics, d => d.value)!])
      .nice()
      .range([height - 40, 20]);

    svg
      .append("g")
      .attr("transform", `translate(0, ${height - 40})`)
      .call(d3.axisBottom(x));

    svg
      .append("g")
      .attr("transform", `translate(40, 0)`)
      .call(d3.axisLeft(y));

    svg
      .selectAll("rect")
      .data(metrics)
      .enter()
      .append("rect")
      .attr("x", d => x(d.label)!)
      .attr("y", d => y(d.value))
      .attr("width", x.bandwidth())
      .attr("height", d => height - 40 - y(d.value))
      .attr("fill", "#1976d2");
  }, [data]);

  return <svg ref={ref} />;
}
