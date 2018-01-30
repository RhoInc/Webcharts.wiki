This page describes the life cycle of different Webcharts objects, with special focus on when [callbacks](https://github.com/RhoInc/Webcharts/wiki/Chart#chartonevent-callback) are inserted in to the charting process. Broadly, there are **5** key phases in Webcharts. 

1. Chart Creation
2. Initialization
3. Layout
4. Render
5. Resize

Details for the different Webcharts objects (`chart`, `table` and `controls`) are given below.

# Chart

Generally speaking, `chart` objects are created by calling [webcharts.createChart()](https://github.com/RhoInc/Webcharts/wiki/Webcharts-API#webchartscreatechartelement-config-controls), followed by [chart.init()](https://github.com/RhoInc/Webcharts/wiki/Chart#chartinitdata), and then updated via linked [`controls`](https://github.com/RhoInc/Webcharts/wiki/Controls) objects. Six insertion points (`"init"`, `"layout"`, `"preprocess"`, `"datatransform"`, `"draw"`, `"resize"` and `"destroy"`) for custom code are provided via [callbacks](https://github.com/RhoInc/Webcharts/wiki/Chart#chartonevent-callback).

More detail about each part of this process is given below.
 
## Phase 1 - Chart Creation
[webcharts.createChart()](https://github.com/RhoInc/Webcharts/wiki/Webcharts-API#webchartscreatechartelement-config-controls) is typically called as follows: `var myChart = webCharts.createChart('body', settings, controls) `. This triggers the following actions: 

1. A `chart` object is created.
2. Basic parameters are bound to the `chart`.
3. Placeholder events are created and bound to the `chart` for use in callbacks. 
4. The `chart` is returned. In the example above it is saved as `myChart`.

## Phase 2 - Initialization
[chart.init()](https://github.com/RhoInc/Webcharts/wiki/Chart#chartinitdata) triggers the following actions: 

1. Default settings are established via `chart.setDefault()`.
2. The initial `data` array passed via `.init(data)` is bound to the chart object as `chart.initial_data`. This data set never changes from the initial copy. 
3. A second copy of the `data` array is saved as `raw` data. This data set can change during the charts lifecycle, and is eventually used to draw the chart. 
4. **The "init" callback is called.**
5. Any specified `controls` objects are initialized.

**Callback Tip** : No charting activity has happened when the "init" callback is run, so this is often a good time to transform the raw chart data using `chart.raw_data`.

After initializing the controls, chart.init() calls `chart.layout()` which is described below. 

## Phase 3 - Layout
[chart.layout()](Chart#chartlayout) does the following: 

1. Append an svg for the chart to the DOM.
2. Add 'shell' chart components to the DOM including: 
 - axes
 - overlay
 - legend
3. **The "layout" callback is called.**

**Callback Tip**: There is an SVG and basic infrastructure for the chart in place when the "layout" callback is run. It is a good time to tweak the appearance of those elements, or to add other elements to the DOM for use in later callbacks (e.g. a linked table or a custom form element).

After chart.layout(), chart.init() calls `chart.draw()`, which is described below. 

## Phase 4 - Draw
[chart.draw(data)](Chart#chartdrawraw_data) does the following: 

1. **The "preprocess" callback is called**
2. The `chart.raw_data` is processed for charting using `chart.consolidateData()` and then `chart.transformData()`. See the Chart Data Sets section below for more detail regarding data bound to the chart object. 
3. Colors for the chart are established using this.setColorScale().
4. Height and width for the chart are calculated based on user settings and applied to the svg and overlay as appropriate.
5. Scales and Axes are initialized via xScaleAxis and yScaleAxis.
6. Smart resize behavior is applied to the chart if the [resizable](Chart-Configuration#configresizable) option is set to `true`.
7.  **The "draw" callback is called.**

**Callback Tip**: All data manipulation is complete when the "draw" callback is run. If you want to modify any of the "processed" data before marks are drawn, do it in the "draw" callback. If you want to modify the chart's raw data _before_ the data is processed, do it in the "preprocess" callback.

After the draw callback, this.draw() calls this.resize() as described below. 

## Phase 5 - Resize
[chart.resize()](Chart#chartresize) does the following: 

1. Sets text size via chart.textSize().
2. Sets margins via chart.setMargins().
3. Recalculates plot and svg height and width and applies them to the svg and overlay. 
4. Scales and Axes settings are updated via xScaleAxis and yScaleAxis.
5. The axes are draw/updated using chart.xAxis and chart.yAxis.
6. Gridlines are drawn via this.drawGridlines().
7. The legend is drawn via this.makeLegend().
8. The charts' marks are drawn via chart.updateDataMarks().
9. **The "resize" callback is called.**

**Callback Tip**: The chart is fully rendered when the "resize" callback is run. If you want to change the appearance or attach custom event listeners to any marks, do it in the "resize" callback. 

## Destroying a chart
To fully remove a chart from a webpage call `chart.destroy()`. This method will trigger the `destroy` callback. 

## Chart Datasets
Several data sets are bound to the chart object:
- `chart.initial_data` - the data sent to `chart.init()`. Best practice is to leave this unchanged in callbacks. 
- `chart.raw_data` - the data sent to `chart.init()`, with any desired user modifications. 
- `chart.filtered_data` - `chart.raw_data` with any data removed as specified by `control` objects with `control.type == "subsetter"`
- `chart.marks[].data` - fully processed data used for drawing each set of marks specified in `config.marks`
- `chart.current_data` - fully processed data for the last mark specified in `config.marks`. Relying on `chart.current_data` in charts with multiple marks specified is likely to cause unexpected behavior and is *not* recommended. When in doubt, avoid `chart.current_data`.

# Controls
When a `control` object is modified, the chart data and config options are changed as described in the [controls API](Controls), and then chart.draw() is called and Phases [4](#phase-4---draw) and [5](#phase-5---resize) are re-run as described above. 

# Table
Events for `table` objects are implemented using a process similar to the one described above.  The following events are supported via `table.on("event", function(){})`: 
- `init`
- `layout`
- `datatransform`
- `draw`