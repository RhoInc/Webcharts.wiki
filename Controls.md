# controls
`object`

The controls object represents a set of inputs that are rendered with standard HTML `<input>` and `<select>` elements. These inputs manipulate any charts associated with this control object by either assigning new values to the charts' [config](Chart-Configuration) properties (to change the charts' appearance or behavior) or changing the objects in the charts' [filters](Chart#chartfilters) array (to subset the data that is visualized in the chart).


## controls.div
`string`

CSS selector identifying the DOM element housing the rendered controls.


## controls.data
`array`

Raw (unfiltered, untransformed) dataset stored by the controls. This dataset is passed to the controls object from any associated chart object.


## controls.config
`object`

An object specifying controls settings.


### config.inputs
`array`

An array of objects, each of which defines an input that controls some aspect of any associated charts 


#### input.type
`string`

Determines what type of input is rendered. Types can be:

`"text"` renders a `<input type="text">` element whose value is assigned to a given option.

`"number"` renders a `<input type="number">` element whose value is assigned to a given option.

`"list"` renders a `<input type="text">` element whose comma-separated values are parsed into an `array` that is assigned to a given option.

`"dropdown"` renders a `<select>` element whose value is assigned to a given option.

`"btngroup"` renders a set of `<button>` elements. The value for the active button is assigned to a given option.

`"checkbox"` renders a `<input type="checkbox">` element that toggles the value assigned to a given option.

`"radio"` renders a set of `<input type="radio">` elements that toggle the value assigned to a given option.

`"subsetter"` renders a `<select>` element whose value is used to **filter** the data displayed in associated charts.

#### input.label
`string`

A label describing the input that appears above the `<input>` element itself.


#### input.option
`string`

**Applies only when [input.type](#inputtype) is not set to** `"subsetter"`. A string that references an option in the target charts' [config](Chart-Configuration) object that the input can manipulate. Nested options can be specified using dot notations, such as `"x.type"`.


#### input.values
`array`

**Applies only when [input.type](#inputtype) is not set to** `"text"`, `"number"`, `"list"`, or `"checkbox"`. An array of values to populate the input. These values are typically strings that map to possible values for the given option, such as `"linear"` and `"log"` for the [x.type](Chart-Configuration#xtype) option or dataset columns for the [x.column](Chart-Configuration#xcolumn) option. If this array is not explicitly defined, the values will default to all possible columns from the dataset.

**default:** automatic


#### input.value_col
`string`

**Applies only when [input.type](#inputtype) is set to** `"subsetter"`. A column from the dataset that will be used to filter any target charts.


## controls.targets
`array`

A list of chart objects that the controls object can manipulate.


## controls.wrap
`d3.selection`

A d3 selection of a `<div>` appended within the DOM element specified by [div](#controlsdiv).


## controls.changeOption(option, value)
Maniuplates the config objects for each associated chart and calls their [.draw()](Chart#chartdraw) methods to trigger re-rendering.

| Param | Type | Description |
| --- | --- | --- |
| option | `string` | property of the config object to change |
| value | any | the new value to assign to the given option |


## controls.init(raw)
Initializes the controls object by parsing the data provided by `raw` and triggering rendering of all inputs specified in [config](#controlsconfig).

| Param | Type | Description |
| --- | --- | --- |
| raw | `array` | raw data to be used to populate control inputs |


## controls.layout()
Clears the container div and triggers rendering of control inputs.


## controls.controlUpdate()
Triggers rendering of each input as defined by the `inputs` array in [config](#controlsconfig).


## controls.makeBtnGroupControl(control, control_wrap)
Renders a set of buttons. The value represented by the highlighted (clicked) button is assigned to the given option.

| Param | Type | Description |
| --- | --- | --- |
| control | `object` | an object describing the input from the `inputs` array from the config object |
| control_wrap | `d3.selection` | the selected element in which to append the rendered input |


## controls.makeCheckBoxControl(control, control_wrap)
Renders a checkbox that toggles the value assigned to a given option.

| Param | Type | Description |
| --- | --- | --- |
| control | `object` | an object describing the input from the `inputs` array from the config object |
| control_wrap | `d3.selection` | the selected element in which to append the rendered input |


## controls.makeDropdownControl(control, control_wrap)
Renders a `<select>` element whose value is assigned to a given option.

| Param | Type | Description |
| --- | --- | --- |
| control | `object` | an object describing the input from the `inputs` array from the config object |
| control_wrap | `d3.selection` | the selected element in which to append the rendered input |


## controls.makeNumberControl(control, control_wrap)
Renders a `<input type="number">` element whose value is assigned to a given option.

| Param | Type | Description |
| --- | --- | --- |
| control | `object` | an object describing the input from the `inputs` array from the config object |
| control_wrap | `d3.selection` | the selected element in which to append the rendered input |


## controls.makeRadioControl(control, control_wrap)
Renders a set of radio buttons that toggles the value assigned to a given option.

| Param | Type | Description |
| --- | --- | --- |
| control | `object` | an object describing the input from the `inputs` array from the config object |
| control_wrap | `d3.selection` | the selected element in which to append the rendered input |


## controls.makeSubsetterControl(control, control_wrap)
Renders a `<select>` element whose value is used to filter the data displayed in associated charts.

| Param | Type | Description |
| --- | --- | --- |
| control | `object` | an object describing the input from the `inputs` array from the config object |
| control_wrap | `d3.selection` | the selected element in which to append the rendered input |


## controls.makeTextControl(control, control_wrap)
Renders a `<input type="text">` element whose value is assigned to a given option.

| Param | Type | Description |
| --- | --- | --- |
| control | `object` | an object describing the input from the `inputs` array from the config object |
| control_wrap | `d3.selection` | the selected element in which to append the rendered input |

