export type HeatmapColorRange = {
  empty: string;
  low: string;
  medium: string;
  high: string;
};

export type HeatmapThresholds = {
  low: number;
  medium: number;
  high: number;
};

export type HeatmapClassNames = {
  container?: string;
  caption?: string;
  rowGrid?: string;
  xLabel?: string;
  yLabelCell?: string;
  cell?: string;
};

export type HeatmapRow<T> = {
  y: string; // e.g. "Mon" (must match an entry in yLabels to render on that row)
  data: T[]; // items for that row
};

export type HeatmapProps<T> = {
  /** Labels for X buckets (columns). Can be strings or numbers. */
  xLabels?: Array<string | number>;
  /** Labels for Y axis (rows). The order here defines row order. */
  yLabels?: string[];

  /** New, flexible data inputs (pick either one): */
  rows?: Array<HeatmapRow<T>>; // preferred: rows tagged by y value
  dataByIndex?: T[][]; // legacy: per yLabels index

  /** Accessors for your arbitrary item shape */
  getX: (item: T) => string | number;
  getValue: (item: T) => number;

  /** Optional title for a cell (hover tooltip) */
  getTitle?: (args: {
    yLabel: string;
    xLabel: string | number;
    item: T | undefined;
    value: number;
  }) => string;

  /** Caption / UI copy */
  caption?: string;
  showCaption?: boolean;

  /** Colors + thresholds */
  colorRange?: HeatmapColorRange;
  thresholds?: HeatmapThresholds;

  /** Layout/sizing (CSS variables) */
  firstColumnWidthPx?: number;
  cellMinWidthPx?: number;
  cellSizePx?: number;
  cellGapPx?: number;
  cellBorderColor?: string;
  cellBorderRadiusPx?: number;

  /** Clamp columns (still uses the pure CSS cols-N grid classes) */
  maxColumns?: number;

  /** ClassName overrides */
  classNames?: HeatmapClassNames;
};
