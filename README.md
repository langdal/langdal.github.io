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
- `data/keys.yaml` – the keys listed on `/keys/` (`tag`, `tone` and `note` drive the pill and note)
- `hugo.toml` – site settings, nav menu and the home page's link panel
- `layouts/` – HTML templates
- `assets/` – stylesheet and copy-button script (minified and fingerprinted at build)
- `static/` – copied as-is: GPG keys, `.well-known/` (WKD), `CNAME`, self-hosted fonts (OFL)
