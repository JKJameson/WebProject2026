#!/bin/bash
npx esbuild ./public/css/styles.css --minify --outfile=public/dist/styles.min.css --sourcemap
npx esbuild ./public/js/cart.js --minify --outfile=public/dist/cart.min.js --sourcemap
