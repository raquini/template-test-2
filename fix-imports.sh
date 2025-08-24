#!/bin/bash

# Fix imports in root-level component files
for file in src/components/*.tsx; do
  if [ -f "$file" ]; then
    echo "Fixing $file"
    sed -i '' 's|from "@lgsf/ui-lib"|from "../lib/ui-lib"|g' "$file"
  fi
done

# Fix imports in nested component directories  
for file in src/components/*/*.tsx src/components/*/*.ts; do
  if [ -f "$file" ]; then
    echo "Fixing $file"
    sed -i '' 's|from "@lgsf/ui-lib"|from "../../lib/ui-lib"|g' "$file"
  fi
done

echo "All imports fixed!"