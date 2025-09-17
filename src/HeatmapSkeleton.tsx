import { getColsClass } from "./utils/getColsClass";

export function HeatmapSkeleton() {
  const xLabels = Array.from({ length: 24 }, (_, i) => i.toString());
  const yLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const colsClass = getColsClass(xLabels.length, 24);

  return (
    <div className="heatmap-skeleton">
      <p className="heatmap-caption">Hour of the day (AM - PM)</p>
      <div className={`x-labels-skeleton ${colsClass}`}>
        <div className="axis-spacer" />
        {xLabels.map((_, index) => (
          <div key={index} className="skeleton skeleton--sm" />
        ))}
      </div>
      <div className="skeleton-grid">
        <div className="y-labels-skeleton">
          {yLabels.map((_, index) => (
            <div key={index} className="skeleton skeleton--label" />
          ))}
        </div>
        <div className="cells-skeleton">
          {Array.from({ length: yLabels.length }).map((_, rowIndex) => (
            <div key={rowIndex} className={`skeleton-row ${colsClass}`}>
              <div className="axis-spacer" />
              {Array.from({ length: xLabels.length }).map((_, colIndex) => (
                <div key={colIndex} className="skeleton skeleton--cell" />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
