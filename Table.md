<a name="table"></a>
## table : <code>object</code>
The chart object represents a chart with conventional x- and y-axes that is rendered with SVG. Customizable configuration options determine the appearance and behavior of the chart, and these options can be manipulated indirectly through a set of [controls](webCharts~controls). The chart has several lifecycle methods used to instantiate the object, render necessary elements, and adjust the rendered elements as needed. The chart can therefore be updated dynamically by changing some [config](webCharts~chart.config) options (or operating directly on the chart object's properties) or by feeding it new data and then calling its [draw](webCharts~chart.draw) method to trigger an animated re-render.

<a name="table.draw"></a>
### table.draw([raw_data])
does some stuff


| Param | Type | Default | Description |
| --- | --- | --- | --- |
| [raw_data] | <code>Array</code> | <code>{@link webCharts~chart.raw_data}</code> | raw data to be consumed by later chart functions |

