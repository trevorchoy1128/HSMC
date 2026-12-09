#!/bin/bash
cd "/mnt/user-data/uploads/CWK/Past Paper"
for f in *.pdf; do
  [[ "$f" == By* ]] && continue
  n=$(pdfinfo "$f" 2>/dev/null | awk '/^Pages/{print $2}')
  d="/tmp/ocr/raw/${f%.pdf}"; mkdir -p "$d"
  for p in $(seq 1 $n); do echo "$PWD/$f|$p|$d"; done
done | tr '\n' '\0' | xargs -0 -P4 -I{} bash -c 'IFS="|" read -r a b c <<< "{}"; /tmp/scripts/ocr_one.sh "$a" "$b" "$c"'
echo DONE
