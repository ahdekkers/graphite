The frame around any chart: title, range control, a sunken well for the chart, legend and source line. The chart itself is whatever the app draws (TradingView Lightweight Charts, ECharts, SVG); the frame makes every chart look and behave alike.

**Provide** `title`, `subtitle` (units and basis), `ranges` + `range` + `onRangeChange` (a SegmentedControl), `actions`, `height`, `legend` `[{label, series}]` (series 1 to 5 maps to `chart-1` to `chart-5`), `source`, `children` (the chart).
**Chart colours:** series use `chart-1` to `chart-5` in order; up and down use `success` and `danger`; rule thresholds and markers use `warning`; gridlines `hairline`; chart background is the sunken well. Never rely on colour alone; label lines directly or in the legend.
**Rules:** every chart states its unit and source. Default to the range people use most. One message per chart.
