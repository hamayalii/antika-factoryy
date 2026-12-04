# Serving `/data/` on nginx (VPS)

The catalog is generated at build time into `dist/data/units.json` and
`dist/data/units.schema.json`. Add this block to the site's nginx `server { }`
before the SPA fallback so `/data/*.json` is never rewritten to `index.html`.

```nginx
location ^~ /data/ {
    # Content-Type: application/json; charset=utf-8
    default_type application/json;
    charset utf-8;
    charset_types application/json;

    add_header Cache-Control "public, max-age=300" always;
    add_header Access-Control-Allow-Origin "*" always;
    add_header X-Robots-Tag "noindex" always;

    # Never fall back to index.html for the machine catalog.
    try_files $uri =404;

    access_log off;
}
```

Resulting response headers for both files:

```text
Content-Type: application/json; charset=utf-8
Cache-Control: public, max-age=300
Access-Control-Allow-Origin: *
X-Robots-Tag: noindex
```

The existing SPA fallback may remain:

```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```

Because nginx uses the longest matching prefix and `^~` stops regex
evaluation, `/data/...` always hits the dedicated block. `try_files $uri =404`
returns a real 404 for a missing catalog file instead of HTML.

## Netlify (current deployment)

The build writes `dist/data/units.json` and `dist/data/units.schema.json`.
`netlify.toml` sets the required headers for `/data/*`, and Netlify serves a
matching static file before unforced redirects, so the `/* -> /index.html`
SPA fallback never shadows the catalog:

```toml
[[headers]]
  for = "/data/*"
  [headers.values]
    Content-Type = "application/json; charset=utf-8"
    Cache-Control = "public, max-age=300"
    Access-Control-Allow-Origin = "*"
    X-Robots-Tag = "noindex"
```

Verify after a production deploy:

```bash
curl -sI https://antika-factory.netlify.app/data/units.json
curl -sI https://antika-factory.netlify.app/data/units.schema.json
curl -s  https://antika-factory.netlify.app/data/units.json | head -c 200
```
