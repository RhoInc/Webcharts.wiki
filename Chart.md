<a name="chart"></a>
## chart : <code>object</code>
The chart object represents a chart with conventional x- and y-axes that is rendered with SVG. Customizable configuration options determine the appearance and behavior of the chart, and these options can be manipulated indirectly through a set of [controls](controls.md). The chart has several lifecycle methods used to instantiate the object, render necessary elements, and adjust the rendered elements as needed. The chart can therefore be updated dynamically by changing some [config](config) options (or operating directly on the chart object's properties) or by feeding it new data and then calling its [draw](#chart.draw) method to trigger an animated re-render.


  * [.div](#chart.div) : <code>string</code>
  * [.filepath](#chart.filepath) : <code>string</code>
  * [.config](#chart.config) : <code>object</code>
  * [.controls](#chart.controls) : <code>controls</code>
  * [.raw_data](#chart.raw_data) : <code>array</code>
  * [.filters](#chart.filters) : <code>array</code>
  * [.marks](#chart.marks) : <code>array</code>
  * [.wrap](#chart.wrap) : <code>d3.selection</code>
  * [.id](#chart.id) : <code>number</code>
  * [.on(event, callback)](#chart.on)
  * [.checkRequired()](#chart.checkRequired)
  * [.consolidateData(raw)](#chart.consolidateData)
  * [.draw([raw_data])](#chart.draw)
  * [.drawBars(marks)](#chart.drawBars)
  * [.drawGridlines()](#chart.drawGridlines)
  * [.drawLines(marks)](#chart.drawLines)
  * [.drawPoints(marks)](#chart.drawPoints)
  * [.init([data])](#chart.init)
  * [.layout()](#chart.layout)
  * [.makeLegend([scale], [label])](#chart.makeLegend)
  * [.onDataError()](#chart.onDataError)
  * [.resize()](#chart.resize)
  * [.setColorScale()](#chart.setColorScale)
  * [.setDefaults()](#chart.setDefaults)
  * [.setMargins()](#chart.setMargins)
  * [.textSize(width)](#chart.textSize)
  * [.transformData(raw, mark)](#chart.transformData)
  * [.updateDataMarks()](#chart.updateDataMarks)
  * [.xScaleAxis(max_range, [domain], [type])](#chart.xScaleAxis)
  * [.yScaleAxis(max_range, [domain], [type])](#chart.yScaleAxis)

<a name="chart.div"></a>
### chart.div : <code>string</code>
CSS selector identifying the DOM element housing the rendered chart

<a name="chart.filepath"></a>
### chart.filepath : <code>string</code>
The path to a data file (.csv) that provides the raw data to the chart

<a name="chart.config"></a>
### chart.config : <code>object</code>
A reference to the [config](Config) object that specifies chart settings

<a name="chart.controls"></a>
### chart.controls : <code>controls</code>
A [controls](Controls) object associated with this chart

<a name="chart.raw_data"></a>
### chart.raw_data : <code>array</code>
Raw (unfiltered, untransformed) dataset stored by the chart. This dataset is either parsed from the file retreived from the provided [filepath](webCharts~chart.filepath) or provided directly as an argument to [chart.init](webCharts~chart.init).

<a name="chart.filters"></a>
### chart.filters : <code>array</code>
A list of objects describing the state of any data filters currently associated with the chart. This property is manipulated by controls with type='subsetter'.

<a name="chart.marks"></a>
### chart.marks : <code>array</code>
A list of objects describing each set of marks rendered by the chart. Maps to the 'marks' property of the configuration object, but with the mark-specfic transformed data attached

<a name="chart.wrap"></a>
### chart.wrap : <code>d3.selection</code>
A d3 selection of a \<div\> appended within the DOM element specified by [div](webCharts~chart.div)

<a name="chart.id"></a>
### chart.id : <code>number</code>
A unique identifier for this chart instance

<a name="chart.on"></a>
### chart.on(event, callback)
run the supplied callback function at the specified time in the Chart lifecycle


| Param | Type | Description |
| --- | --- | --- |
| event | <code>string</code> | point in Chart lifecycle at which to fire the associated callback |
| callback | <code>function</code> | function to run |

<a name="chart.checkRequired"></a>
### chart.checkRequired()
Checks raw dataset against the configuration object for the chart and throws errors if the configuration references values that are not present. Called once upon initialization of chart.

<a name="chart.consolidateData"></a>
### chart.consolidateData(raw)
Pools data for each set of marks and determines comprehensive domains for x- and y-axes


| Param | Type | Description |
| --- | --- | --- |
| raw | <code>Array</code> | raw dataset to be transformed and then consolidated |

<a name="chart.draw"></a>
### chart.draw([raw_data])
Parses config object, triggers data transformation and chart rendering methods


| Param | Type | Default | Description |
| --- | --- | --- | --- |
| [raw_data] | <code>Array</code> | <code>{@link webCharts~chart.raw_data}</code> | raw data to be consumed by later chart functions |

<a name="chart.drawBars"></a>
### chart.drawBars(marks)
Function that handles drawing bars (<rect> elements) as defined by marks with type='bar'


| Param | Type | Description |
| --- | --- | --- |
| marks | <code>array</code> | the members of [chart.marks](webCharts~chart.marks) with type='bar' |

<a name="chart.drawGridlines"></a>
### chart.drawGridlines()
Draws gridlines at x and or y tick mark locations, as defined by the 'gridlines' property in the configuration object

<a name="chart.drawLines"></a>
### chart.drawLines(marks)
Function that handles drawing lines (<path> elements) as defined by marks with type='line'


| Param | Type | Description |
| --- | --- | --- |
| marks | <code>array</code> | the members of [chart.marks](webCharts~chart.marks) with type='line' |

<a name="chart.drawPoints"></a>
### chart.drawPoints(marks)
Function that handles drawing points (<circle> elements) as defined by marks with type='circle'


| Param | Type | Description |
| --- | --- | --- |
| marks | <code>array</code> | the members of [chart.marks](webCharts~chart.marks) with type='circle' |

<a name="chart.init"></a>
### chart.init([data])
Begins


| Param | Type | Description |
| --- | --- | --- |
| [data] | <code>Array</code> | raw data to be used in the place of dataset parsed from [filepath](webCharts~chart.filepath) |

<a name="chart.layout"></a>
### chart.layout()
Sets up the SVG that serves as the chart "canvas" and its static child elements. Happens once immediately after [chart.init](webCharts~chart.init)

<a name="chart.makeLegend"></a>
### chart.makeLegend([scale], [label])
Draws legend for the chart


| Param | Type | Default | Description |
| --- | --- | --- | --- |
| [scale] | <code>d3.scale</code> | <code>scale returned by {@link webCharts~chart~setColorScale chart.setColorScale}</code> | color scale to use in the legend |
| [label] | <code>string</code> |  | label for the legend |

<a name="chart.onDataError"></a>
### chart.onDataError()
Throws an error and prints a message if the [filepath](webCharts~chart.filepath) cannot be resolved to a valid file

<a name="chart.resize"></a>
### chart.resize()
Handles final arrangement of all chart components. Determines final chart dimensions and triggers rendering of axes and marks

<a name="chart.setColorScale"></a>
### chart.setColorScale()
Sets up the color scale for the chart, which is an ordinal d3.scale with a domain based on unique values determined by config.color_by and a range determined by config.colors

<a name="chart.setDefaults"></a>
### chart.setDefaults()
Fills in default values for [config](webCharts~chart.config) object

<a name="chart.setMargins"></a>
### chart.setMargins()
Automatically determines margins for the chart based on axis ticks, labels, etc.

<a name="chart.textSize"></a>
### chart.textSize(width)
Automatically determines text size for the chart based on certain breakpoints


| Param | Type | Description |
| --- | --- | --- |
| width | <code>number</code> | width of the chart container |

<a name="chart.transformData"></a>
### chart.transformData(raw, mark)
Transforms raw data into an appropriately nested format for each mark


| Param | Type | Description |
| --- | --- | --- |
| raw | <code>array</code> | raw dataset to be transformed |
| mark | <code>mark</code> | object describing the set of marks |

<a name="chart.updateDataMarks"></a>
### chart.updateDataMarks()
Triages rendering functions for the chart's currently-defined marks

<a name="chart.xScaleAxis"></a>
### chart.xScaleAxis(max_range, [domain], [type])
Sets up x-scale and x-axis functions


| Param | Type | Default | Description |
| --- | --- | --- | --- |
| max_range | <code>number</code> |  | Maximum SVG x-coordinate that can be used. Typically set to the width of the chart's plotting area. |
| [domain] | <code>array</code> | <code>{@link webCharts~chart.x_dom}</code> | Domain passed to the scale function |
| [type] | <code>string</code> | <code>&quot;{@link webCharts~chart.config.x.type}&quot;</code> | Type of scale to define. Can be 'linear', 'log', 'ordinal' or 'time'. |

<a name="chart.yScaleAxis"></a>
### chart.yScaleAxis(max_range, [domain], [type])
Sets up y-scale and y-axis functions


| Param | Type | Default | Description |
| --- | --- | --- | --- |
| max_range | <code>number</code> |  | Maximum SVG x-coordinate that can be used. Typically set to the height of the chart's plotting area. |
| [domain] | <code>array</code> | <code>{@link webCharts~chart.y_dom}</code> | Domain passed to the scale function |
| [type] | <code>string</code> | <code>&quot;{@link webCharts~chart.config.y.type}&quot;</code> | Type of scale to define. Can be 'linear', 'log', 'ordinal' or 'time'. |

