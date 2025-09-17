import { getColsClass } from "./utils/getColsClass";
import { getTone } from "./utils/getTone";
import type {
  HeatmapProps,
  // HeatmapThresholds,
  // TitleArgs,
  // RenderArgs,
  // Tone,
} from "./types";

export function Heatmap<T = unknown>({
  // axes
  xLabels = Array.from({ length: 24 }, (_, i) => i),
  yLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],

  // data
  rows,
  dataByIndex,

  // accessors (required)
  getX,
  getValue,

  // title
  getTitle = ({ yLabel, xLabel, value }) =>
    `Row: ${yLabel}, Col: ${xLabel}, Value: ${value}`,

  // copy
  caption = "Heatmap",
  showCaption = true,

  // colors + thresholds
  colorRange = {
    empty: "#f9f9f1",
    low: "#fcf2a5",
    medium: "#fbd057",
    high: "#d89218",
  },
  thresholds = { low: 0, medium: 10, high: 20 },

  // layout
  firstColumnWidthPx = 50,
  cellMinWidthPx = 30,
  cellSizePx = 24,
  cellGapPx = 2,
  cellBorderColor = "#f3f4f6",
  cellBorderRadiusPx = 4,

  // columns
  maxColumns = 24,

  // classes
  classNames = {},
}: HeatmapProps<T>) {
  // build a fast lookup: y -> Map<xLabelString, item>
  const rowMap: Record<string, Map<string, T>> = {};

  // Helper to normalize label to string for Map keys but keep original for display
  const keyOf = (x: string | number) => String(x);

  if (rows && rows.length) {
    for (const row of rows) {
      const map = new Map<string, T>();
      for (const item of row.data) {
        map.set(keyOf(getX(item)), item);
      }
      rowMap[row.y] = map;
    }
  } else if (dataByIndex && dataByIndex.length) {
    // fallback: align arrays with yLabels by index
    yLabels.forEach((y, idx) => {
      const items = dataByIndex[idx] || [];
      const map = new Map<string, T>();
      for (const item of items) {
        map.set(keyOf(getX(item)), item);
      }
      rowMap[y] = map;
    });
  } else {
    // no data: initialize empty maps so we still render grid
    yLabels.forEach((y) => (rowMap[y] = new Map()));
  }

  const colsClass = getColsClass(xLabels.length, maxColumns);

  return (
    <div
      className={`heatmap-container ${classNames.container || ""}`}
      style={{
        // palette
        ["--color-empty" as string]: colorRange.empty,
        ["--color-low" as string]: colorRange.low,
        ["--color-medium" as string]: colorRange.medium,
        ["--color-high" as string]: colorRange.high,
        // layout
        ["--axis-width" as string]: `${firstColumnWidthPx}px`,
        ["--cell-min" as string]: `${cellMinWidthPx}px`,
        ["--cell-size" as string]: `${cellSizePx}px`,
        ["--cell-gap" as string]: `${cellGapPx}px`,
        ["--cell-radius" as string]: `${cellBorderRadiusPx}px`,
        ["--cell-border" as string]: cellBorderColor,
        ["--cols" as string]: xLabels.length,
      }}
    >
      {showCaption && (
        <p className={`heatmap-caption ${classNames.caption || ""}`}>
          {caption}
        </p>
      )}

      {/* X-axis */}
      <div className={`row-grid ${colsClass} ${classNames.rowGrid || ""}`}>
        <div className="axis-spacer" />
        {xLabels.map((x, i) => (
          <div
            key={i}
            className={`x-label grid-cell-label ${classNames.xLabel || ""}`}
          >
            {String(x)}
          </div>
        ))}
      </div>

      {/* Rows */}
      {yLabels.map((yLabel) => {
        const map = rowMap[yLabel] || new Map<string, T>();
        return (
          <div
            key={yLabel}
            className={`row-grid ${colsClass} ${classNames.rowGrid || ""}`}
          >
            <div className={`y-label-cell ${classNames.yLabelCell || ""}`}>
              {yLabel}
            </div>
            {xLabels.map((xLabel, i) => {
              const item = map.get(keyOf(xLabel));
              const value = item ? getValue(item) : 0;
              const tone = getTone(value, thresholds);
              const title = getTitle({ yLabel, xLabel, item, value });
              return (
                <div
                  key={i}
                  className={`grid-cell cell-${tone} ${classNames.cell || ""}`}
                  title={title}
                />
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
