# Table Configuration

**Under Development. Full documentation with v1.9**

## Settings object

### cols
`array`

list of columns to display in table

**default:** all properties in data array

### headers
`array`

list of column headers to display in table

**default:** property names of data array

### sortable
`boolean`

add ability to click column headers to sort table?

**default:** `true`

### searchable
`boolean`

add search box to filter table?

**default:** `true`

### exportable
`boolean`

add data export?

**default:** `true`

### exports
`array`

list of data export formats, currently limited to .csv, and .xlsx and the latter requires the [js-xlsx library](https://github.com/SheetJS/js-xlsx)

**default:** `['csv']`

### pagination
`boolean`

add pagination?

**default:** `true`

### nRowsPerPage
`number`

number of rows displayed per page

**default:** `10`

### nPageLinksDisplayed
`number`

number of page links displayed at once

**default:** `5`

### applyCSS
`boolean`

apply Webcharts table styles?

**default:** `true`

## Events
The following events are supported via `table.on("event", function(){})`: 
- `init`
- `layout`
- `datatransform`
- `draw`
