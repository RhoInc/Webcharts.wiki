<a name="controls"></a>
## controls : <code>object</code>
The controls object represents a set of inputs that are rendered with standard HTML <code>\<input\></code> and <code>\<select\></code> elements. These inputs manipulate any charts associated with this control object by either assigning new values to the charts' [config](webCharts~chart.config) properties (to change the charts' appearance or behavior) or changing the objects in the charts' [filters](webCharts~chart.filters) array (to subset the data that is visualized in the chart).


  * [.div](#controls.div) : <code>string</code>
  * [.data](#controls.data) : <code>array</code>
  * [.config](#controls.config) : <code>object</code>
  * [.targets](#controls.targets) : <code>array</code>
  * [.wrap](#controls.wrap) : <code>d3.selection</code>
  * [.changeOption(option, value)](#controls.changeOption)
  * [.init([raw])](#controls.init)
  * [.layout()](#controls.layout)
  * [.controlUpdate()](#controls.controlUpdate)
  * [.makeBtnGroupControl(control, control_wrap)](#controls.makeBtnGroupControl)
  * [.makeCheckBoxControl(control, control_wrap)](#controls.makeCheckBoxControl)
  * [.makeDropdownControl(control, control_wrap)](#controls.makeDropdownControl)
  * [.makeNumberControl(control, control_wrap)](#controls.makeNumberControl)
  * [.makeRadioControl(control, control_wrap)](#controls.makeRadioControl)
  * [.makeSubsetterControl(control, control_wrap)](#controls.makeSubsetterControl)
  * [.makeTextControl(control, control_wrap)](#controls.makeTextControl)

<a name="controls.div"></a>
### controls.div : <code>string</code>
CSS selector identifying the DOM element housing the rendered controls

<a name="controls.data"></a>
### controls.data : <code>array</code>
Raw (unfiltered, untransformed) dataset stored by the controls. This dataset is passed to the controls object from any associated chart object

<a name="controls.config"></a>
### controls.config : <code>object</code>
An object specifying controls settings

<a name="controls.targets"></a>
### controls.targets : <code>array</code>
A list of chart objects that the controls object can manipulate

<a name="controls.wrap"></a>
### controls.wrap : <code>d3.selection</code>
A d3 selection of a \<div\> appended within the DOM element specified by [div](webCharts~controls.div)

<a name="controls.changeOption"></a>
### controls.changeOption(option, value)
Maniuplates the config objects for each associated chart and calls their .draw() methods to trigger re-rendering


| Param | Type | Description |
| --- | --- | --- |
| option | <code>string</code> | property of the config object to change |
| value | <code>\*</code> | the new value to assign to the given option |

<a name="controls.init"></a>
### controls.init([raw])
Begins


| Param | Type | Description |
| --- | --- | --- |
| [raw] | <code>Array</code> | raw data to be used to populate control inputs |

<a name="controls.layout"></a>
### controls.layout()
Clears container div and triggers rendering of control inputs

<a name="controls.controlUpdate"></a>
### controls.controlUpdate()
Triggers rendering of each input as defined by the <code>inputs</code> array in [config](webCharts~controls.config)

<a name="controls.makeBtnGroupControl"></a>
### controls.makeBtnGroupControl(control, control_wrap)
Renders a set of buttons. The value represented by the highlighted button is assigned to the given option


| Param | Type | Description |
| --- | --- | --- |
| control | <code>object</code> | an object describing the input from the <code>inputs</code> array from the config object |
| control_wrap | <code>d3.selection</code> | the selected element in which to append the rendered input |

<a name="controls.makeCheckBoxControl"></a>
### controls.makeCheckBoxControl(control, control_wrap)
Renders a checkbox that toggles the value assigned to a given option


| Param | Type | Description |
| --- | --- | --- |
| control | <code>object</code> | an object describing the input from the <code>inputs</code> array from the config object |
| control_wrap | <code>d3.selection</code> | the selected element in which to append the rendered input |

<a name="controls.makeDropdownControl"></a>
### controls.makeDropdownControl(control, control_wrap)
Renders a <code>\<select\></code> element whose value is assigned to a given option


| Param | Type | Description |
| --- | --- | --- |
| control | <code>object</code> | an object describing the input from the <code>inputs</code> array from the config object |
| control_wrap | <code>d3.selection</code> | the selected element in which to append the rendered input |

<a name="controls.makeNumberControl"></a>
### controls.makeNumberControl(control, control_wrap)
Renders a <code>\<input type="number"\></code> element whose value is assigned to a given option


| Param | Type | Description |
| --- | --- | --- |
| control | <code>object</code> | an object describing the input from the <code>inputs</code> array from the config object |
| control_wrap | <code>d3.selection</code> | the selected element in which to append the rendered input |

<a name="controls.makeRadioControl"></a>
### controls.makeRadioControl(control, control_wrap)
Renders a set of radio buttons that toggles the value assigned to a given option


| Param | Type | Description |
| --- | --- | --- |
| control | <code>object</code> | an object describing the input from the <code>inputs</code> array from the config object |
| control_wrap | <code>d3.selection</code> | the selected element in which to append the rendered input |

<a name="controls.makeSubsetterControl"></a>
### controls.makeSubsetterControl(control, control_wrap)
Renders a <code>\<select\></code> element whose value is used to filter the data displayed in associated charts


| Param | Type | Description |
| --- | --- | --- |
| control | <code>object</code> | an object describing the input from the <code>inputs</code> array from the config object |
| control_wrap | <code>d3.selection</code> | the selected element in which to append the rendered input |

<a name="controls.makeTextControl"></a>
### controls.makeTextControl(control, control_wrap)
Renders a <code>\<input type="text"\></code> element whose value is assigned to a given option


| Param | Type | Description |
| --- | --- | --- |
| control | <code>object</code> | an object describing the input from the <code>inputs</code> array from the config object |
| control_wrap | <code>d3.selection</code> | the selected element in which to append the rendered input |

