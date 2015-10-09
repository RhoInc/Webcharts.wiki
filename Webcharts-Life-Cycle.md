#Overview

***This page is under active development and is likely to change***

This page describes the life cycle of different webcharts objects, with special focus on when [callbacks](https://github.com/RhoInc/Webcharts/wiki/Chart#chartonevent-callback) are inserted in to the charting process. Broadly, there are X key phases in webcharts. 

1. Chart Creation
2. Initialization
3. Layout
4. Render
5. Resize

Details for different webchart objects including `chart`, `table` and `controls` are given below.

#Chart
Generally speaking, `chart` objects are created by calling [webcharts.createChart()](https://github.com/RhoInc/Webcharts/wiki/Webcharts-API#webchartscreatechartelement-config-controls) followed by [chart.init()](https://github.com/RhoInc/Webcharts/wiki/Chart#chartinitdata), and updated via linked [`controls`](https://github.com/RhoInc/Webcharts/wiki/Controls) objects. Five insertion points (`"init"`, `"layout"`, `"datatransform"`, `"draw"`, or `"resize"`) for custom code are provided via [callbacks](https://github.com/RhoInc/Webcharts/wiki/Chart#chartonevent-callback).

More detail about each part of this process is given below.
 
## Chart Creation
[webcharts.createChart()](https://github.com/RhoInc/Webcharts/wiki/Webcharts-API#webchartscreatechartelement-config-controls) is typically called as follows: `var myChart = webCharts.createChart('body', settings, controls) `. This triggers the following actions: 

1. A `chart` object is created
2. Basic parameters are bound to the `chart`
3. Placeholder events are created and bound to the `chart` for use in callbacks. 
4. The `chart` is returned. In the example above it is saved as `myChart`.

## Chart initialization
[chart.init()](https://github.com/RhoInc/Webcharts/wiki/Chart#chartinitdata) is typically called as follows: `myChart.init(myData)` triggering the following actions: 

1. Default settings are established via [chart.setDefault()]
 - more 
 - stuff
 - here
2. The raw `data` passed via `.init(data)` is bound to the chart object as `chart.raw_data`.
3. The "init" callback is called. **Tip** : No charting activity has happened at this point, so this often a good time to transform the raw chart data.
4. Any specified `controls` objects are initialized.
 - more
 - stuff 
 - here

After initializing the controls, chart.init() calls `chart.layout()` which is described below. 

##Layout
[chart.layout()]() does the following: 

1. Append an svg to the DOM hold the chart.
2. Add 'shell' chart components to the DOM including: 
 - axes
 - overlay
 - legend
3. **The "layout" callback is called.** 

**Tip** : Now there is an SVG and basic infrastucture for the chart, so now is a good time to tweak the appearance of those elements.

After chart.layout(), chart.init() calls `chart.draw()` which is described below. 

##Draw
[chart.draw(data)]() does the following: 

1. The raw data is processed using chart.consolidateData().
 - more
 - stuff
 - here
2. Colors for the chart are established using this.setColorScale()
 - more 
 - stuff
 - here
3.  Height and width for the chart are calculated based on user settings and applied to the svg and overlay as appropriate
4. Scales and Axes are intialized via xScaleAxis and yScaleAxis.
 - more
 - stuff
 - here
5. Smart resize behaviour is applied to the chart if the [resizable]() option is set to `true`.
6.  The "draw" callback is called.

After the draw callback, this.draw() calls this.resize() as described below. 

##Resize
[chart.resize()]() does the following: 
1. Sets text size via chart.textSize()
2. Sets margins via chart.setMargins()
3. Recalculates plot and svg height and width and applies them to the svg and overlay. 
4. Scales and Axes settings are updated via xScaleAxis and yScaleAxis.
5. The axes are draw/updated using chart.xAxis and chart.yAxis
6. Gridlines are drawn via this.drawGridlines()
7. The legend is drawn via this.makeLegend()
8. The charts' marks are drawn via chart.updateDataMarks()
9. The "resize" callback is called.

