
# table
`object`

The table object represents a simple table rendered as, you guessed it, a `<table>` element with a `<thead>` and `<tbody>`. Such a table is useful for creating listings of raw data associated with a [chart](Chart) or certain of its marks (for instance, clicking a bar in a bar chart renders a table of those values represented in that bar).


## table.layout
Sets up an empty `<table>` element with an empty `<thead>` element that will house the appropriate `<tbody>` and `<tr>`s when data is provided to the table.


## table.draw([data])
Renders the table. If no arguments are passed, the table is drawn using the same data it was initialized with. If `data` is provided, this data is put through the appropriate transformations and then used to render the table. 

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| [raw_data] | `Array` | [table.raw_data](#raw_data) | raw data to be consumed by later table functions |

