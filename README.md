# Static site for langdal

Source for https://langdal.dk, built with [Hugo](https://gohugo.io) and deployed
to GitHub Pages by `.github/workflows/pages.yml` on every push to `main`.

## Building locally

Requires [mise](https://mise.jdx.dev); it installs Hugo.

```shell
mise trust        # first time only
mise run build    # build into public/
mise run serve    # live-reloading preview on http://localhost:1313
```

## Layout

- `content/` – pages (Markdown)
- `data/keys.yaml` – the keys listed on `/keys/`
- `layouts/` – HTML templates
- `assets/css/` – stylesheet (minified and fingerprinted at build)
- `static/` – copied as-is: GPG keys, `.well-known/` (WKD), `CNAME`
