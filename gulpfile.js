/*global -$ */
'use strict';

var gulp = require('gulp');
var $ = require('gulp-load-plugins')();
var jsdoc2md = require('gulp-jsdoc-to-markdown');

//copy webcharts readme
gulp.task('home', function(){
  return gulp.src('../webcharts/README.md')
    .pipe($.rename('Home.md'))
    .pipe(gulp.dest('./'));
});

//parse documentation comments for main webcharts object
gulp.task('main', $.shell.task( [
  'jsdoc2md ../webcharts/src/* ../webcharts/src/dataOps/* ../webcharts/src/**/*ssignment.js > Webcharts.md'
] ));
//parse documentation comments for chart object
gulp.task('chart', $.shell.task( [
  'jsdoc2md ../webcharts/src/chart/* > Chart.md'
] ));
//parse documentation comments for controls object
gulp.task('controls', $.shell.task( [
  'jsdoc2md ../webcharts/src/controls/* > Controls.md'
] ));
//parse documentation comments for table object
gulp.task('table', $.shell.task( [
  'jsdoc2md ../webcharts/src/table/* > Table.md'
] ));

//do some custom editing on .md files produced by jsdoc2md
gulp.task('strip', ['main', 'chart', 'controls', 'table'], function(){
  return gulp.src(['*.md'])
    .pipe($.replace(/\*\*Kind\*\*.*\n/g, ''))//strip out the lines that document **Kind** because that's stupid
    .pipe($.replace(/^\*\s\[.*\n/gm, '')) //remove first item in menu/list because it's redundant
    // .pipe($.replace(/(^\s+\*\s){1}/m, '\n')) //keep newline before table of contents
    // .pipe($.replace(/^\s+\*\s/gm, '<br>')) //swap bullets for line breaks
    .pipe(gulp.dest('../webcharts.wiki/'));
});

gulp.task('watch', function(){
  gulp.watch('*', ['strip']);
});

//use dox to get json instead of full-blown html files
// dox < build/webcharts.js > doc.json
//or go straight to markdown
// jsdoc2md build/webcharts.js > doc.md
