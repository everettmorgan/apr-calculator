# Local offline preview

The checked-in `dist/index.html` calls Affirm with a placeholder key. It waits
for estimates before mounting, so a failed or blocked request leaves it blank.
Use this separate offline example for local UI work without credentials or an
external API. It reuses the real model, controller, and view through the existing
estimate-service interface. Its amortized payments are illustrative, not an
Affirm offer. The production entry point is unchanged.

With Node 24 and Yarn 4.9.3:

```sh
yarn install
yarn test
yarn build
mkdir -p .preview
yarn esbuild examples/offline-preview.js --bundle --platform=browser --target=es2020 --outfile=.preview/offline-preview.js
cp examples/offline-preview.html .preview/index.html
python3 -m http.server 3000 --bind 0.0.0.0 --directory .preview
```

Open the local server or the session's HTTPS preview URL. Change the purchase
amount and APR; the payment cards should update. The example checks zero-interest
and 10% payment calculations at startup and displays an error if startup fails.
No external requests are required.

In a read-only Hermes container, use `TMPDIR=/workspace` if the image does not
already set it: Yarn creates executable launchers in its temporary directory.

Baseline caveat: at source commit `3a4fce87bd35e2a351061c0aa8f907846376022c`,
`yarn install --immutable` fails with YN0028 because the lockfile needs changes.
Regular installation succeeds. Do not include generated lockfile or build output
in this example's commit. A future dependency-maintenance change should resolve
that separately.

The workspace is temporary. Publish selected source changes to a feature branch
before ending the session; the preview stops when its container is removed.
