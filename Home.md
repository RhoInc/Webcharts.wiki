# **THIS DOCUMENTATION IS UNDER CONSTRUCTION**
<hr>

Webcharts is a charting library built on top of <a href="https://github.com/mbostock/d3">D3.js</a> that offers a simple way to create reusable, flexible, interactive charts with JavaScript. Charts can be customized with a handful of settings and extended through callback functions. Webcharts can also create sets of controls that are tied to charts to dynamically manipulate chart data, appearance, or behavior.

# How to Use
Like D3, Webcharts can be used modern browsers (IE9+, Chrome, Firefox, etc.) either in the global namespace:

```html
<!--include d3 first-->
<script type='text/javascript' src='http://d3js.org/d3.v3.min.js'></script>
<script type='text/javascript' src='webcharts.js'></script>
```

or with an AMD module loader like [Require.js](http://requirejs.org/):

```javascript
require.config({paths: {webCharts: "webcharts"}});

require(["webCharts"], function(webCharts) {
  console.log(webCharts.version);
});
```

Webcharts also exports itself as a CommonJS module for compatibility with Node. First, install Webcharts with npm:

```bash
npm install webCharts
```
	
Then, use it in your modules:

```javascript
var webCharts = require('webCharts');
```

# Making a Chart
Let's get right to it. A chart is created with a call to [webCharts.chart](Webcharts#webCharts.chart), a function that, passed a few arguments, returns an object that represents a chart:

```javascript	
var settings = {
  "max_width":"500",
  "x":{
    "label":"Protein (g)",
    "type":"linear",
    "column":"Protein (g)"
  },
  "y":{
    "label":"Carbs (g)",
    "type":"linear",
    "column":"Carbo(g)"
  },
  "marks":[
    {
      "type":"circle",
      "per":["Food"],
      "tooltip":"[Food]"
    }
  ],
  "aspect":"1",
  "gridlines":"xy"
};
    
var calChart = webCharts.createChart('body', settings);

d3.csv('calories.csv', function(error, data){
  calChart.init(data);
});
```

The first argument, `"body"`, tells the function where to draw the chart. This is a simple CSS selector, so it may reference a DOM element name (like in this example) or target and id or class attribute, like `".chart-wrapper"`.

The second argument is a JavaScript object that sets a number of options for the chart. All of these possible options are described [here](Chart-Configuration). The config object in this example sets some basic options like what dataset fields should be mapped to the `x` and `y` axes, what type of `marks` should be drawn, how wide the chart can get (`max_width`, its `aspect` ratio, and where `gridlines` should be drawn.

The chart object returned by `webCharts.createChart()` can then be initialized by calling its `init()` method, which is passed some data and triggers a set of other methods which set up the components of the chart, transform the data, and render the chart as an SVG based on the given data and settings from the `config` object.

The data passed to `webCharts.createChart()` in this case is pulled from a .csv file using [d3.csv](https://github.com/mbostock/d3/wiki/CSV). The source of the data doesn't matter, as long as it is represented as an array of JavaScript objects (d3.csv conveniently does this for us!).

Behold! The code above will produce a chart like this:

![Example](https://github.com/RhoInc/Webcharts/wiki/example.png)

To see the real thing and look more closely at the code, [check out this gist](http://bl.ocks.org/nbryant/aeaf8d734d7600ca3afa). There are plenty more examples below.

# Documentation
API documentation can be found right over <a href="https://github.com/RhoInc/Webcharts/wiki/Webcharts">here</a>.

# Examples
[Simple Scatter Plot](http://bl.ocks.org/nbryant/aeaf8d734d7600ca3afa)

[Lab Results Over Time with Interactive Normal Ranges](http://graphics.rhoworld.com/tools/labnormals)

[Immunologic Outcomes Explorer](http://graphics.rhoworld.com/studies/leap/figure3)