<a name="webCharts"></a>
## webCharts : <code>object</code>
Everything in this library is scoped under the webCharts namespace:


  * [.objects](#webCharts.objects) : <code>object</code>
  * [.dataOps](#webCharts.dataOps) : <code>object</code>
    * [.getValType(data, variable)](#webCharts.dataOps.getValType) ⇒ <code>string</code>
    * [.lengthenRaw(data, columns)](#webCharts.dataOps.lengthenRaw) ⇒ <code>array</code>
    * [.naturalSorter(a, b)](#webCharts.dataOps.naturalSorter)
    * [.summarize(vals, operation)](#webCharts.dataOps.summarize) ⇒ <code>number</code>
  * [.multiply(chart, split_by, order)](#webCharts.multiply)
  * [.chart(element, filepath, config, controls)](#webCharts.chart) ⇒ <code>chart</code>
  * [.controls(element, data, config)](#webCharts.controls) ⇒ <code>controls</code>
  * [.table(element, filepath, config, controls)](#webCharts.table) ⇒ <code>table</code>

<a name="webCharts.objects"></a>
### webCharts.objects : <code>object</code>
An object containing references to the three main objects that Webcharts can create.

**Properties**

| Name | Type | Description |
| --- | --- | --- |
| chart | <code>object</code> | points to the base [chart](Chart) object |
| table | <code>object</code> | points to the base [table](Table) object |
| controls | <code>object</code> | points to the base [controls](Controls) object |

<a name="webCharts.dataOps"></a>
### webCharts.dataOps : <code>object</code>
An object containing several utility functions for working with data


  * [.getValType(data, variable)](#webCharts.dataOps.getValType) ⇒ <code>string</code>
  * [.lengthenRaw(data, columns)](#webCharts.dataOps.lengthenRaw) ⇒ <code>array</code>
  * [.naturalSorter(a, b)](#webCharts.dataOps.naturalSorter)
  * [.summarize(vals, operation)](#webCharts.dataOps.summarize) ⇒ <code>number</code>

<a name="webCharts.dataOps.getValType"></a>
#### dataOps.getValType(data, variable) ⇒ <code>string</code>
Determines what type of data is contained in a given column from a given dataset

**Returns**: <code>string</code> - <code>'continuous'</code> or <code>'categorical'</code>  

| Param | Type | Description |
| --- | --- | --- |
| data | <code>array</code> | a dataset to evaluate |
| variable | <code>string</code> | a column from the dataset |

<a name="webCharts.dataOps.lengthenRaw"></a>
#### dataOps.lengthenRaw(data, columns) ⇒ <code>array</code>
expands a dataset to include one record per each column in the given array of columns

**Returns**: <code>array</code> - a new, "longer" dataset  

| Param | Type | Description |
| --- | --- | --- |
| data | <code>array</code> | the dataset to be transformed, in the form of an array of object, such as the one returned by d3.csv |
| columns | <code>array</code> | an array of column names |

<a name="webCharts.dataOps.naturalSorter"></a>
#### dataOps.naturalSorter(a, b)
an alphanumeric sort function that can be passed to the native Array.sort() method
http://www.davekoelle.com/files/alphanum.js


| Param | Type | Description |
| --- | --- | --- |
| a | <code>String</code> &#124; <code>Number</code> | the first of a couplet of items to compare |
| b | <code>String</code> &#124; <code>Number</code> | the second of a couplet of items to compare |

<a name="webCharts.dataOps.summarize"></a>
#### dataOps.summarize(vals, operation) ⇒ <code>number</code>
performs a mathematic operation on a set of values


| Param | Type | Default | Description |
| --- | --- | --- | --- |
| vals | <code>array</code> |  | the values to be evaluated |
| operation | <code>string</code> | <code>&quot;mean&quot;</code> | the type of evaluation to perform |

<a name="webCharts.multiply"></a>
### webCharts.multiply(chart, split_by, order)
A shortcut for creating many charts at once. Given a [chart](webCharts~chart) object and a variable from its dataset, a new chart is created for each unique value of that variable. Each new chart rendered using a filtered version of the original dataset.


| Param | Type | Description |
| --- | --- | --- |
| chart | <code>chart</code> | the [chart](chart.md) object used as a template |
| split_by | <code>string</code> | a header from the chart's dataset, the values of which are used to panel the resulting charts |
| order | <code>array</code> | an array of the values defined by split_by, the order of which defines the order of the charts |

<a name="webCharts.chart"></a>
### webCharts.chart(element, filepath, config, controls) ⇒ <code>chart</code>
A factory to create [chart](Chart) objects


| Param | Type | Default | Description |
| --- | --- | --- | --- |
| element | <code>string</code> | <code>&quot;body&quot;</code> | CSS selector identifying the element in which to create the chart |
| filepath | <code>string</code> |  | path to the file containing data for the chart. Expected to be a text file of comma-separated values |
| config | <code>object</code> |  | [config](Config) object specifying all options for how the chart is to appear and behave |
| controls | <code>controls</code> |  | [controls](Controls) instance that will be linked to this chart instance |

<a name="webCharts.controls"></a>
### webCharts.controls(element, data, config) ⇒ <code>controls</code>
A factory to create [controls](Controls) objects


| Param | Type | Default | Description |
| --- | --- | --- | --- |
| element | <code>string</code> | <code>&quot;body&quot;</code> | CSS selector identifying the element in which to create the controls |
| data | <code>array</code> |  | path to the file containing data for the chart. Expected to be a text file of comma-separated values |
| config | <code>object</code> |  | configuration object describing the inputs to be rendered |

<a name="webCharts.table"></a>
### webCharts.table(element, filepath, config, controls) ⇒ <code>table</code>
A factory to create [table](Table) objects


| Param | Type | Default | Description |
| --- | --- | --- | --- |
| element | <code>string</code> | <code>&quot;body&quot;</code> | CSS selector identifying the element in which to create the table |
| filepath | <code>string</code> |  | path to the file containing data for the table. Expected to be a text file of comma-separated values |
| config | <code>object</code> |  | simple configuration object specifying all options for how the table is to appear and behave |
| controls | <code>controls</code> |  | [controls](Controls) instance that will be linked to this chart instance |

