#!/bin/bash
# $1 pdf  $2 page  $3 outdir
set -e
o="$3/p$(printf %03d $2)"
[ -s "$o.txt" ] && exit 0
pdftoppm -r 300 -f $2 -l $2 -singlefile -png "$1" "$o" 2>/dev/null
OMP_THREAD_LIMIT=1 tesseract "$o.png" "$o" -l chi_tra+eng --psm 4 >/dev/null 2>&1
rm -f "$o.png"
