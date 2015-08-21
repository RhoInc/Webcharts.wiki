
# chart
`object`

The chart object represents a chart with conventional x- and y-axes that is rendered with SVG. Customizable configuration options determine the appearance and behavior of the chart, and these options can be manipulated indirectly through a set of [controls](Controld). The chart has several lifecycle methods used to instantiate the object, render necessary elements, and adjust the rendered elements as needed. The chart can therefore be updated dynamically by changing some [config](Chart-Configuratoin) options (or operating directly on the chart object's properties) or by feeding it new data and then calling its [draw](#chartdraw) method to trigger an animated re-render.


## chart.div
`string`
CSS selector identifying the DOM element housing the rendered chart


## chart.config
`object`
A reference to the [config](Chart-Configuration) object that specifies chart settings


## chart.controls
`controls`
A [controls](Controls) object associated with this chart


## chart.raw_data
`array`
Raw (unfiltered, untransformed) dataset stored by the chart. This dataset is either parsed from the file retreived from the provided [filepath](webCharts~chart.filepath) or provided directly as an argument to [chart.init](webCharts~chart.init).


## chart.filters
`array`
A list of objects describing the state of any data filters currently associated with the chart. This property is manipulated by controls with type='subsetter'.


## chart.marks
`array`
A list of objects describing each set of marks rendered by the chart. Essentially a copy of the [marks](Chart-Configuration#configmarks) property of the configuration object, but with the mark-specfic transformed data attached.


## chart.wrap
`d3.selection`
A d3 selection of a `<div>` appended within the DOM element specified by [chart.div](#chartdiv)


## chart.id
`number`
A unique identifier for this chart instance; assigned automatically.


## chart.on(event, callback)
A method for attaching a callback function to be called at a given point in the chart's lifecycle. The `this` context of the callback is automatically assigned to the current chart object, so that its properties can be accessed like so:
```javascript
this.svg.selectAll('.bar');
\\maniuplate bars
```

| Param | Type | Description |
| --- | --- | --- |
| event | `string` | Point in the chart lifecycle at which to fire the associated callback. Can be `"layout"`, `"datatransform"`, `"draw"`, or `"resize"` |
| callback | `function` | Function to run at the specified point in the chart lifecycle. |


## chart.checkRequired()
Checks raw dataset against the configuration object for the chart and throws errors if the configuration references values that are not present. Called once upon initialization of chart.


## chart.init(data)
Kicks off the lifecycle of the chart.

| Param | Type | Description |
| --- | --- | --- |
| [data] | `array` | raw data to be used in the initial rendering of the chart |


## chart.setDefaults()
Fills in default values for [config](Chart-Configuration) object


## chart.layout()
Sets up the SVG that serves as the chart "canvas" and its static child elements. Happens once immediately after [chart.init](#chartinit)


## chart.setColorScale()
Sets up the color scale for the chart, which is an ordinal d3.scale with a domain based on unique values determined by config.color_by and a range determined by config.colors


## chart.makeLegend([scale], [label])
Draws legend for the chart.

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| [scale] | `d3.scale` | scale returned by [chart.setColorScale](#chartsetcolorscale) | color scale to use in the legend |
| [label] | `string` |  | label for the legend |


## chart.draw([raw_data])
Parses config object, triggers data transformation and chart rendering methods. If `raw_data` is provided, it will be used when rendering the chart instead of the chart's current raw data.

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| [raw_data] | `array` | [chart.raw_data](#chartraw_data) | raw data to be consumed by later chart functions |


## chart.transformData(raw, mark)
Transforms raw data into an appropriately nested format for each mark

| Param | Type | Description |
| --- | --- | --- |
| raw | `array` | raw dataset to be transformed |
| mark | `mark` | object describing the set of marks |


## chart.consolidateData(raw)
Pools data for each set of marks and determines comprehensive domains for x- and y-axes.

| Param | Type | Description |
| --- | --- | --- |
| raw | `array` | raw dataset to be transformed and then consolidated |


## chart.xScaleAxis(max_range, [domain], [type])
Sets up x-scale and x-axis functions

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| max_range | `number` |  | Maximum SVG x-coordinate that can be used. Typically set to the width of the chart's plotting area. |
| [domain] | `array` | [chart.x_dom](#chartxdom) | Domain passed to the scale function |
| [type] | `string` | [config.x.type](Chart-Configuration#xtype) | Type of scale to define |


## chart.yScaleAxis(max_range, [domain], [type])
Sets up y-scale and y-axis functions

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| max_range | `number` |  | Maximum SVG x-coordinate that can be used. Typically set to the height of the chart's plotting area. |
| [domain] | `array` | [chart.y_dom](#chartydom) | Domain passed to the scale function |
| [type] | `string` | [config.y.type](Chart-Configuration#ytype) | Type of scale to define |


## chart.drawBars(marks)
Function that handles drawing bars (`<rect>` elements) as defined by marks with `type: "bar"`

| Param | Type | Description |
| --- | --- | --- |
| marks | `array` | the members of [chart.marks](#chartmarks) with `type: "bar"` |


## chart.drawLines(marks)
Function that handles drawing lines (`<path>` elements) as defined by marks with `type: "line"`

| Param | Type | Description |
| --- | --- | --- |
| marks | `array` | the members of [chart.marks](#chartmarks) with `type: "line"` |


## chart.drawPoints(marks)
Function that handles drawing points (`<circle>` elements) as defined by marks with `type: "circle"`

| Param | Type | Description |
| --- | --- | --- |
| marks | `array` | the members of [chart.marks](#chartmarks) with `type: "circle"` |


## chart.resize()
Handles final arrangement of all chart components. Determines final chart dimensions and triggers rendering of axes and marks


## chart.updateDataMarks()
Triages rendering functions for the chart's currently-defined marks


## chart.drawGridlines()
Draws gridlines at x and or y tick mark locations, as defined by the `gridlines` property in the [configuration object](Chart-Configuration)


## chart.setMargins()
Automatically determines margins for the chart based on axis ticks, labels, etc.


## chart.textSize(width)
Automatically determines text size for the chart based on certain breakpoints

| Param | Type | Description |
| --- | --- | --- |
| width | `number` | width of the chart container |



