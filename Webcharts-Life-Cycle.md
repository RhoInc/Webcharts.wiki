#Overview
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



1. 
