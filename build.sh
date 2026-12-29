#!/bin/sh
# Makes the package for the Chrome Web Store and the Firefox add-on site.
set -eu
cd "$(dirname "$0")"
version=$(sed -n 's/.*"version": "\(.*\)".*/\1/p' manifest.json)
package="store/github-explicit-ref-unfurl-$version.zip"
rm -f "$package"
zip -q -X "$package" manifest.json content.js options.html options.js LICENSE icons/icon-*.png
echo "$package"
