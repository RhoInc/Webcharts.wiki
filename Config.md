<a name="config"></a>
# config
<code>object</code>

An object whose properties describe the chart's behavior and appearance. The object is passed to the [Webcharts.chart()](Webcharts#webCharts.chart) factory function and is attached to the returned chart object. A medium-complexity config object might look like this:

    var config = {
      x: {
        label: "Sites",
        sort: "alphabetical-ascending",
        type: "ordinal",
        column: "SITE", 
        behavior: "raw"
      },
      y: {
        sort: "alphabetical-descending",
        type: "linear",
        summary: "percent",
        domain: [0,null],
        behavior: "firstfilter", 
        label: "cheese"
      },
      marks:[
        {
          arrange: "stacked",
          split: "FORM_STATUS",
          type: "bar",
          per: ["SITE"],
          attributes: {"fill-opacity": 0.8},
          tooltip: "x: $x\ny: $y\nevery day my form status be [FORM_STATUS]"
        }
      ],
      resizable: true, 
      max_width: 600, 
      margin: {top: 30, bottom: 10},
      range_band: 22, 
      scale_text: false,
      color_by: "FORM_STATUS",
      colors: ["#fc8d59","#ffffbf","#91cf60"],
      legend: {
        label: "FORM_STATUS",
        mark: "square", 
        order: ["Received", "Outstanding < 60 days", "Outstanding >= 60 days"]
      }
    };

<br>
<a name="config.x"></a>
## config.x
<code>object</code>

An object whose properties describe the chart's x-axis: what type of scale it should represent, what values inform that scale, and the general appearance of the resulting axis.

<br>
<a name="config.x.type"></a>
### x.type
<code>string</code>

The type of scale to use. Possible values are:

<code>"linear"</code> **(default)** defines a straightforward numeric scale.

<code>"log"</code> defines a logarithmic numeric scale.

<code>"ordinal"</code> defines a non-numeric scale, such as the one used for the x-axis on traditional bar charts.

<code>"time"</code> defines a scale based on dates that are treated similarly to a linear numeric scale.

<br>
<a name="config.x.column"></a>
### x.column
<code>string</code>

A field from the chart's dataset whose values are used to define the x-scale.

<br>
<a name="config.x.summary"></a>
### x.summary
<code>string</code>

An operation that summarizes any values plotted on the axis. Possible values are:

<code>"mean"</code> **(default)**

<code>"median"</code>

<code>"min"</code>

<code>"max"</code>

<code>"sum"</code>

<code>"count"</code>

<code>"cumulative"</code>

<code>"percent"</code>

<br>
<a name="config.x.bins"></a>
### x.bins
<code>number</code>

The number of bins into which to divide the values along the axis. Useful for creating histograms or otherwise breaking continuous data into regular categories.

<br>
<a name="config.x.domain"></a>
### x.domain
<code>array</code>

A manually-defined domain that overwrites the domain derived from the extent of the data supplied by [x.column](#config.x.column). Defined as a two-member array where domain[0] is the lower extent of the domain and domain[1] is the upper extent. Either one or both values can be provided.

<br>
<a name="config.x.sort"></a>
### x.sort
<code>string</code>

Describes how the values in an ordinal scale should be sorted. Can be 'alphabetical-ascending', 'alphabetical-descending', 'total-ascending', or 'total-descending'.

<code>"alphabetical-ascending"</code> **(default)** values are sorted alphanumerically

<code>"alphabetical-descending"</code> values are sorted reverse-alphanumerically

<code>"total-ascending"</code> values are sorted in increasing order based on the total corresponding y-value

<code>"total-descending"</code> values are sorted in decreasing order based on the total corresponding y-value

<br>
<a name="config.x.order"></a>
### x.order
<code>array</code>

An explicit ordering of values in an ordinal scale, defined as an array of all possible axis values whose members are in the exact desired order. Takes precedence over [x.sort](#config.x.sort).

<br>
<a name="config.x.behavior"></a>
### x.behavior
<code>string</code>

Determines how the axis should behave when the chart's data is filtered. Possible values are:

<code>"raw"</code> **(default)** the axis represents the full range of values in the raw dataset

<code>"flex"</code> the axis represents only those values found in the current (filtered) dataset

<code>"firstfilter"</code> given the possible values in the first member of the chart's [filters]() array, the axis will fit itself to the maximum extent of any possible value for that filter

<br>
<a name="config.x.label"></a>
### x.label
<code>string</code>

Text that labels the axis, appearing between the tick marks and the outer margin of the chart.

<br>
<a name="config.x.format"></a>
### x.format
<code>string</code>

A string specifier for [d3.format]() that determines how numeric tick values on the axis should be formatted.

<br>
<a name="config.y"></a>
## config.y
<code>object</code>

An object whose properties describe the chart's y-axis. See [config.x](#config.x) above.

<br>
<a name="config.marks"></a>
## config.marks
<code>array</code>

An array of objects, each of which defines a set of marks to be plotted on the chart. Many charts will only need one object in this array, but more complicated charts may have many objects here; there is no limit!

<br>
<a name="config.marks.type"></a>
### mark.type
<code>string</code>

Determines what type of mark should be drawn. Possible values are:

<code>"circle"</code> you guessed it! these marks will be circles, typically used to plot points in scatter plots

<code>"line"</code> marks are lines (rendered as <code>&lt;path></code> elements), used for line charts of all types

<code>"bar"</code> marks are bars (rendered as <code>&lt;rect></code> elements), used for bar charts and histograms

<br>
<a name="config.marks.per"></a>
### mark.per
<code>array</code>

An array of strings that map to columns in the chart's dataset, which determines how data should be grouped to be represented by the set of marks.

<br>
<a name="config.marks.tooltip"></a>
### mark.tooltip
<code>string</code>

A string defining text that should appear in the tooltip that appears when a user hovers their mouse over a mark. Any text can be combined with some special identifiers that serve as placeholders for data tied to the mark:

<code>$x</code> will insert the mark's x-value

<code>$y</code> will insert the mark's y-value

<code>[COLUMN]</code> will insert the value of that dataset field associated with the current mark

<br>
<a name="config.marks.attributes"></a>
### mark.attributes
<code>object</code>

A set of attributes that will be assigned to each mark using standard [d3.attr]() functionality. Useful for tweaking specific element attributes like <code>"fill-opacity"</code>, <code>"stroke-width"</code>, etc.

<br>
<a name="config.marks.split"></a>
### mark.split
<code>string</code>

**Applies only when mark.type is set to** <code>"bar"</code>. A column in the chart's dataset which splits a set of marks into chunks, opposite to the way data is grouped by [per](#config.marks.per). In conjunction with [mark.arrange](#config.marks.arrange) this allows for more complex bar charts.

<br>
<a name="config.marks.arrange"></a>
### mark.arrange
<code>string</code>

**Applies only when mark.type is set to** <code>"bar"</code>. Determines how the chunks of a bar should appear. Possible values are:

<code>stacked</code> **(default)** chunks are stacked one on top of the other to create a stacked bar chart

<code>grouped</code> chunks share the same baseline and their width is scaled to fit into the space occupied by a single, unsplit bar

<code>nested</code> chunks share the same baseline and their width is scaled progressively so that each chunk appears "inside" another chunk. This is only sensible for certain types of data where certain categories are always inclusive of others.

<br>
<a name="config.resizable"></a>
## config.resizable
<code>boolean</code>

An boolean that determines whether the chart should adjust its dimensions based on its container. The **default** is <code>true</code>, but, if set to <code>false</code>, the chart will conform to a rigid rectangle based on its [width](#config.width) and [aspect ratio](#config.aspect) or, if height is set, its [width](#config.width) and [height](#config.height).

<br>
<a name="config.max_width"></a>
## config.max_width
<code>number</code>

A number that defines the maximum width of the chart, in pixels. Works in conjunction with [resizable](#config.resizable) so that, no matter how wide the chart's container element gets, the chart itself will not grow wider than this value.

<br>
<a name="config.margin"></a>
## config.margin
<code>object</code>

This option is <code>undefined</code> by **default** and margins are automatically determined based on axis tick values, labels, text size, etc. Following the d3 convention, this is an object with <code>top</code>, <code>bottom</code>, <code>left</code>, and <code>right</code> properties that represent the padding around the outside of the chart's plotting area. That is these values represent the space (in pixels) between a chart's y-axis and the left side of the SVG canvas, a chart's x-axis and the bottom of the SVG canvas, etc.

<br>
<a name="config.width"></a>
## config.width
<code>number</code>

A number that, if [resizable](#config.resizable) is <code>false</code>, defines the absolute width of the chart.

<br>
<a name="config.height"></a>
## config.height
<code>number</code>

A number that, if [resizable](#config.resizable) is <code>false</code>, defines the absolute height of the chart.

<br>
<a name="config.aspect"></a>
## config.aspect
<code>number</code>

A number that defines the aspect ratio of the chart. Works in conjunction with [max_width](#config.max_width) or [width](#config.width) to automatically decide the height of the chart. Is ignored if [height](#config.height) is set explicitly.

<br>
<a name="config.range_band"></a>
## config.range_band
<code>number</code>

Yet another way of determining a chart's dimensions. Manually sets the [rangeBand]() of an ordinal scale used in an x- or y-axis so that the chart's width or height (depending on which axis is ordinal) is adjusted to accommodate the necessary number of ordinal values.

<br>
<a name="config.scale_text"></a>
## config.scale_text
<code>boolean</code>

A boolean value that determines whether the text in the chart should automatically scale according to the chart's dimension. If <code>true</code> (the **default**), text in the chart will be smaller in smaller charts and bigger in bigger charts. If <code>false</code>, the text will be a static size based on whatever style rules are applied to parent elements.

<br>
<a name="config.color_by"></a>
## config.color_by
<code>string</code>

A column from the chart's dataset whose unique values are used to define a color scale for the marks in the chart (i.e. these values are used in the input domain of an ordinal scale used to assign colors).

<br>
<a name="config.colors"></a>
## config.colors
<code>array</code>

An array listing the color values used to color marks in the chart (i.e. these values are used in the output range of an ordinal scale used to assign colors). A [Color Brewer](http://colorbrewer2.org/) palette is used by default: 

    ['rgb(102,194,165)','rgb(252,141,98)','rgb(141,160,203)','rgb(231,138,195)','rgb(166,216,84)',
    'rgb(255,217,47)','rgb(229,196,148)','rgb(179,179,179)']

<br>
<a name="config.legend"></a>
## config.legend
<code>object</code>

An object whose properties describe the chart's legend. This set of options is entirely optional, as a legend will automatically be generated using information about the chart's marks and colors. If no value is provided to [color_by](#config.color_by), no legend is necessary and so a legend will not be rendered.

<br>
<a name="config.legend.mark"></a>
### legend.mark
<code>string</code>

Determines what type of mark should be used in the legend. Defaults to whatever type of mark is plotted in the chart itself, but can be overridden by setting this option to <code>"square"</code>, <code>"circle"</code>, or <code>"line"</code>.

<br>
<a name="config.legend.label"></a>
### legend.label
<code>string</code>

A label for the legend. The **default** is the dataset column provided to [color_by](#config.color_by), which is overridden by any value set here, including an empty string <code>""</code> (if no label is desired).

<br>
<a name="config.legend.order"></a>
### legend.order
<code>array</code>

An array of [color_by](#config.color_by) values whose members are in the exact desired order. This order determines the assignments of its values to the colors in the [colors](#config.colors) array.