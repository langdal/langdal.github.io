# Static site for langdal

Source for https://langdal.dk, served by GitHub Pages from the `docs/` folder on `main`.

## Building locally

Requires [mise](https://mise.jdx.dev) and a C compiler (for native gem extensions).
mise installs Ruby, make and the gems.

```shell
mise trust        # first time only
mise run build    # build into _site/
mise run serve    # live-reloading preview on http://localhost:4000
```

Ruby and `github-pages` are pinned to match what GitHub Pages runs
(https://pages.github.com/versions/).
