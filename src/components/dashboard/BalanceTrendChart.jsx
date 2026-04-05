import { useContext, useMemo } from "react";
import { AppStateContext } from "../../context/appStateContext.js";
import { getBalanceTrend } from "../../utils/financeMetrics.js";
import "./BalanceTrendChart.css";

export function BalanceTrendChart() {
  const { transactions } = useContext(AppStateContext);
  const { labels, values } = useMemo(
    () => getBalanceTrend(transactions, 6),
    [transactions],
  );
  const hasData = values.some((v) => v !== 0);
  const w = 560;
  const h = 200;
  const padL = 48;
  const padR = 16;
  const padT = 12;
  const padB = 28;
  const innerW = w - padL - padR;
  const innerH = h - padT - padB;

  const minV = Math.min(0, ...values);
  const maxV = Math.max(0, ...values, 1);
  const span = maxV - minV || 1;

  const points = values.map((v, i) => {
    const x = padL + (innerW * i) / Math.max(values.length - 1, 1);
    const y = padT + innerH - ((v - minV) / span) * innerH;
    return { x, y, v };
  });

  const lineD = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`)
    .join(" ");
  const areaD =
    points.length > 0
      ? `${lineD} L ${points[points.length - 1].x} ${padT + innerH} L ${points[0].x} ${padT + innerH} Z`
      : "";

  return (
    <div className="chart-card">
      <h2 className="chart-card__title">Balance trend</h2>
      <p className="chart-card__subtitle">Cumulative net balance by month</p>
      {!hasData ? (
        <div className="trend-chart__empty">No data to chart yet.</div>
      ) : (
        <svg
          className="trend-chart"
          viewBox={`0 0 ${w} ${h}`}
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label="Balance trend line chart"
        >
          <defs>
            <linearGradient id="trendGradient" x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="0%"
                stopColor="var(--color-accent)"
                stopOpacity="0.45"
              />
              <stop
                offset="100%"
                stopColor="var(--color-accent)"
                stopOpacity="0"
              />
            </linearGradient>
          </defs>
          {[0, 0.25, 0.5, 0.75, 1].map((t) => {
            const y = padT + innerH * t;
            return (
              <line
                key={t}
                className="trend-chart__grid-line"
                x1={padL}
                y1={y}
                x2={w - padR}
                y2={y}
              />
            );
          })}
          <path className="trend-chart__area" d={areaD} />
          <path className="trend-chart__line" d={lineD} />
          {points.map((p, i) => (
            <g key={labels[i]}>
              <circle className="trend-chart__dot" cx={p.x} cy={p.y} r="4" />
              <text
                className="trend-chart__label"
                x={p.x}
                y={h - 6}
                textAnchor="middle"
              >
                {labels[i]}
              </text>
            </g>
          ))}
        </svg>
      )}
    </div>
  );
}
