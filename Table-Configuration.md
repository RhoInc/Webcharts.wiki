# Table Configuration

**Under Development. Full documentation with v1.9**

## config.cols
array of columns to show in the table

## config.headers 
array of labels for table headers

## config.bootstrap
add table class for bootstrappyness?

## config.data_tables
enable jquery data_tables library (if it is loaded)?

## config.searchable
enable data_tables search? (ignored if data_tables=false)

## config.pagination
activate pagination?

## config.nRowsPerPage
number of rows per page (ignored if pagination=false)

## config.nPageLinksDisplayed
number of page links shown (ignored if pagination=false)

## config.row_per
groups rows by specified columns

## config.sort_rows
row sort order

## config.as_html
insert cell content as html? (plain text otherwise)

## config.keep
Alternative to cols used in transformData. Delete? 

## config.dataManipulate
used in the d3.nest.rollup in transformData

## config.applyCSS
Uses the default webcharts css to style the table if `true`

## config.searchable 
add a search bar to the table if `true` 

## config.sort
enable sort via clickable column headers if `true` 

## config.margin 
## config.padding
## config.outer_pad
## config.resizable
## config.aspect
## config.scale_text
## config.transitions

# Events
The following events are supported via `table.on("event", function(){})`: 
- `init`
- `layout`
- `draw`
 