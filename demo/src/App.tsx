// demo/src/App.tsx
import * as React from "react";
import { Heatmap, HeatmapSkeleton } from "../../src";
import "../../src/styles.css";
// import { Heatmap, HeatmapSkeleton } from "@botanicalcoder/react-heatmap-grid";
// import "@botanicalcoder/react-heatmap-grid/styles.css";

type Cell = { bucket: string | number; total: number; id?: string };

const DEFAULT_X = ["Q1", "Q2", "Q3", "Q4"] as const;
const DEFAULT_Y = ["Africa", "Europe", "Asia", "Americas"] as const;

function randomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function makeRandomRows(
  yLabels: string[],
  xLabels: Array<string | number>,
  density = 0.5, // 0..1 — how many cells are filled
  maxValue = 30
) {
  const rows = yLabels.map((y) => {
    const data: Cell[] = [];
    for (const x of xLabels) {
      if (Math.random() < density) {
        data.push({
          bucket: x,
          total: randomInt(0, maxValue),
          id: `${y}-${x}-${Math.random().toString(36).slice(2, 7)}`,
        });
      }
    }
    return { y, data };
  });
  return rows;
}

export default function App() {
  const [loading, setLoading] = React.useState(false);

  const [xLabels, setXLabels] = React.useState<Array<string | number>>(
    Array.from(DEFAULT_X)
  );
  const [yLabels, setYLabels] = React.useState<string[]>(Array.from(DEFAULT_Y));

  const [rows, setRows] = React.useState(() =>
    makeRandomRows(yLabels, xLabels, 0.55, 28)
  );

  // Colors & thresholds
  const [colors, setColors] = React.useState({
    empty: "#f9f9f1",
    low: "#c7f9cc",
    medium: "#80ed99",
    high: "#38a3a5",
  });
  const [thresholds, setThresholds] = React.useState({
    low: 0,
    medium: 10,
    high: 20,
  });

  // Layout
  const [caption, setCaption] = React.useState("Sessions by quarter");
  const [showCaption, setShowCaption] = React.useState(true);
  const [firstCol, setFirstCol] = React.useState(60);
  const [cellMin, setCellMin] = React.useState(28);
  const [cellSize, setCellSize] = React.useState(22);
  const [cellGap, setCellGap] = React.useState(3);
  const [cellRadius, setCellRadius] = React.useState(6);
  const [border, setBorder] = React.useState("#e5e7eb");

  // Regenerate demo data
  const randomize = React.useCallback(() => {
    setRows(makeRandomRows(yLabels, xLabels, 0.55, 28));
  }, [xLabels, yLabels]);

  // Handlers
  const handleAddColumn = () => {
    const next = xLabels.length + 1;
    const label = `C${next}`;
    const x = [...xLabels, label];
    setXLabels(x);
    setRows(makeRandomRows(yLabels, x, 0.55, 28));
  };

  const handleRemoveColumn = () => {
    if (xLabels.length <= 1) return;
    const x = xLabels.slice(0, -1);
    setXLabels(x);
    setRows(makeRandomRows(yLabels, x, 0.55, 28));
  };

  const handleAddRow = () => {
    const label = `Group ${yLabels.length + 1}`;
    const y = [...yLabels, label];
    setYLabels(y);
    setRows(makeRandomRows(y, xLabels, 0.55, 28));
  };

  const handleRemoveRow = () => {
    if (yLabels.length <= 1) return;
    const y = yLabels.slice(0, -1);
    setYLabels(y);
    setRows(makeRandomRows(y, xLabels, 0.55, 28));
  };

  const clampThresholds = React.useCallback(
    (next: Partial<typeof thresholds>) => {
      const t = { ...thresholds, ...next };
      // ensure low <= medium <= high
      if (t.medium < t.low) t.medium = t.low;
      if (t.high < t.medium) t.high = t.medium;
      setThresholds(t);
    },
    [thresholds]
  );

  const panelStyle: React.CSSProperties = {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: "16px",
    margin: "16px 0 24px",
    padding: 12,
    border: "1px solid #e5e7eb",
    borderRadius: 12,
    background: "#fafafa",
  };

  return (
    <div
      style={{
        padding: 24,
        maxWidth: 1080,
        margin: "0 auto",
        fontFamily:
          "Inter, ui-sans-serif, system-ui, Segoe UI, Roboto, Helvetica, Arial",
      }}
    >
      <header style={{ marginBottom: 16 }}>
        <h1 style={{ margin: 0 }}>react-heatmap-grid — Demo</h1>
        <p style={{ color: "#6b7280", margin: "8px 0 0" }}>
          Data-agnostic heatmap with CSS variables. Tweak the controls below.
        </p>
      </header>

      {/* Controls */}
      <section style={panelStyle}>
        <div
          style={{
            width: "30%",
          }}
        >
          <label style={{ display: "block", fontWeight: 600, marginBottom: 6 }}>
            Caption
          </label>
          <input
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            style={{
              width: "100%",
              padding: 8,
              borderRadius: 8,
              border: "1px solid #e5e7eb",
            }}
          />
          <label
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginTop: 8,
            }}
          >
            <input
              type="checkbox"
              checked={showCaption}
              onChange={(e) => setShowCaption(e.target.checked)}
            />
            Show caption
          </label>
          <label
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginTop: 8,
            }}
          >
            <input
              type="checkbox"
              checked={loading}
              onChange={(e) => setLoading(e.target.checked)}
            />
            Show skeleton
          </label>
        </div>

        <div
          style={{
            width: "30%",
          }}
        >
          <div style={{ fontWeight: 600, marginBottom: 6 }}>Thresholds</div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 80px",
              gap: 8,
              alignItems: "center",
            }}
          >
            <span>Low (min)</span>
            <input
              type="number"
              value={thresholds.low}
              onChange={(e) => clampThresholds({ low: Number(e.target.value) })}
              style={{
                width: "100%",
                padding: 6,
                borderRadius: 8,
                border: "1px solid #e5e7eb",
              }}
            />
            <span>Medium</span>
            <input
              type="number"
              value={thresholds.medium}
              onChange={(e) =>
                clampThresholds({ medium: Number(e.target.value) })
              }
              style={{
                width: "100%",
                padding: 6,
                borderRadius: 8,
                border: "1px solid #e5e7eb",
              }}
            />
            <span>High</span>
            <input
              type="number"
              value={thresholds.high}
              onChange={(e) =>
                clampThresholds({ high: Number(e.target.value) })
              }
              style={{
                width: "100%",
                padding: 6,
                borderRadius: 8,
                border: "1px solid #e5e7eb",
              }}
            />
          </div>
        </div>

        <div>
          <div style={{ fontWeight: 600, marginBottom: 6 }}>Colors</div>
          {(["empty", "low", "medium", "high"] as const).map((k) => (
            <div
              key={k}
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 90px",
                gap: 8,
                alignItems: "center",
                marginBottom: 6,
              }}
            >
              <span style={{ textTransform: "capitalize" }}>{k}</span>
              <input
                type="color"
                value={colors[k]}
                onChange={(e) =>
                  setColors((c) => ({ ...c, [k]: e.target.value }))
                }
                style={{
                  width: "100%",
                  height: 36,
                  padding: 0,
                  border: "none",
                  background: "none",
                }}
              />
            </div>
          ))}
        </div>

        <div>
          <div style={{ fontWeight: 600, marginBottom: 6 }}>Layout</div>
          <LabelSlider
            label="Axis width"
            value={firstCol}
            min={40}
            max={120}
            step={2}
            onChange={setFirstCol}
          />
          <LabelSlider
            label="Cell min width"
            value={cellMin}
            min={20}
            max={80}
            step={2}
            onChange={setCellMin}
          />
          <LabelSlider
            label="Cell size"
            value={cellSize}
            min={14}
            max={40}
            step={1}
            onChange={setCellSize}
          />
          <LabelSlider
            label="Gap"
            value={cellGap}
            min={0}
            max={8}
            step={1}
            onChange={setCellGap}
          />
          <LabelSlider
            label="Radius"
            value={cellRadius}
            min={0}
            max={12}
            step={1}
            onChange={setCellRadius}
          />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 110px",
              gap: 8,
              alignItems: "center",
              marginTop: 8,
            }}
          >
            <span>Border</span>
            <input
              type="color"
              value={border}
              onChange={(e) => setBorder(e.target.value)}
              style={{
                width: "100%",
                height: 36,
                padding: 0,
                border: "none",
                background: "none",
              }}
            />
          </div>
        </div>

        <div>
          <div style={{ fontWeight: 600, marginBottom: 6 }}>Dataset</div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <button onClick={randomize} style={btnStyle}>
              Randomize
            </button>
            <button onClick={handleAddColumn} style={btnStyle}>
              + Column
            </button>
            <button
              onClick={handleRemoveColumn}
              style={btnStyle}
              disabled={xLabels.length <= 1}
            >
              − Column
            </button>
            <button onClick={handleAddRow} style={btnStyle}>
              + Row
            </button>
            <button
              onClick={handleRemoveRow}
              style={btnStyle}
              disabled={yLabels.length <= 1}
            >
              − Row
            </button>
          </div>
          <div style={{ fontSize: 12, color: "#6b7280", marginTop: 8 }}>
            X: [{xLabels.join(", ")}], Y: [{yLabels.join(", ")}]
          </div>
        </div>
      </section>

      {/* Demo */}
      <section>
        {loading ? (
          <HeatmapSkeleton />
        ) : (
          <Heatmap<Cell>
            caption={caption}
            showCaption={showCaption}
            xLabels={xLabels}
            yLabels={yLabels}
            rows={rows}
            getX={(d) => d.bucket}
            getValue={(d) => d.total}
            colorRange={colors}
            thresholds={thresholds}
            missingValue={0}
            firstColumnWidthPx={firstCol}
            cellMinWidthPx={cellMin}
            cellSizePx={cellSize}
            cellGapPx={cellGap}
            cellBorderRadiusPx={cellRadius}
            cellBorderColor={border}
            renderCell={({ value }) =>
              value ? (
                <span style={{ fontSize: 10, opacity: 0.9 }}>{value}</span>
              ) : null
            }
            onCellClick={({ yLabel, xLabel, value }) => {
              // eslint-disable-next-line no-alert
              alert(`${yLabel} – ${xLabel}: ${value}`);
            }}
            getTitle={({ yLabel, xLabel, value }) =>
              `${yLabel} – ${xLabel}: ${value}`
            }
          />
        )}
      </section>

      <footer style={{ color: "#6b7280", fontSize: 12, marginTop: 24 }}>
        Tip: tweak thresholds so “low &lt;= medium &lt;= high” for predictable
        tones.
      </footer>
    </div>
  );
}

function LabelSlider({
  label,
  value,
  min,
  max,
  step,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (v: number) => void;
}) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 70px",
        gap: 8,
        alignItems: "center",
        marginBottom: 6,
      }}
    >
      <span>{label}</span>
      <input
        type="number"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{
          width: "100%",
          padding: 6,
          borderRadius: 8,
          border: "1px solid #e5e7eb",
        }}
      />
      <input
        type="range"
        value={value}
        min={min}
        max={max}
        step={step ?? 1}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ gridColumn: "1 / span 2" }}
      />
    </div>
  );
}

const btnStyle: React.CSSProperties = {
  background: "#111827",
  color: "white",
  border: "none",
  borderRadius: 8,
  padding: "8px 12px",
  cursor: "pointer",
  fontSize: 14,
};
