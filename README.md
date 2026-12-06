# ULink

ULink is an interactive academic demo of cross-platform user identity linkage (UIL). The website is a static, browser-only build: it runs a trained MT-Link checkpoint with ONNX Runtime Web and lets a visitor inspect the evidence behind each decision — both check-in trajectories on one map, their spatio-temporal co-occurrence points, the correlation-attention matrix, the mask ratio, and the effect of removing individual pieces of evidence. The checkpoint is never retrained, and no server, GPU, account or installation is required.

[Open the live demo](https://xiaokangjdi.github.io/ULink-demo/)

## Match two accounts (browser-only)

1. Open the page and choose one of the four platform pairs and one of the five checkpoint seeds.
2. Pick two accounts, either by searching or with a quick pick. A shared numeric id on both platforms is shown as context only; the model never sees it.
3. Read the shared map: platform A in blue, platform B in red, and each co-occurrence pair as `C1…Cn`. Hovering a row highlights the same point on both trajectories.
4. Click **Start matching**. The model returns a score in `[0, 1]`; the pair is predicted to be the same person at a 0.5 threshold, next to the ground-truth label.
5. Inspect the correlation-attention matrix in either direction. Clicking a cell locates the two raw check-ins on the map, even when they are outside the display preview.
6. Probe the decision. The mask-ratio slider and the evidence panel re-run the real model and report the new score and the delta; nothing is interpolated or cached.

### Browser-only assets and validation

- `public/browser-models/`: twenty ONNX checkpoints (four pairs × five seeds), 1.7–6.4 MB each.
- `public/browser-data/`: sharded trajectories, user metadata and the result files used by the interface.
- `src/browser/`: shard reader, local API implementation and the ONNX inference worker.
- `scripts/copy-ort.mjs`: copies the pinned ONNX Runtime Web assets into `public/ort/` before dev/build.

The interface was checked against the fixed demo case (ISP–Weibo, seed 454, account 3368402): the browser build reproduces the reference score 0.629001. Measured in headless Chrome, single-threaded WebAssembly, Apple M-series laptop:

| Metric | Result |
| --- | ---: |
| First model load (runtime + model) | 0.18 s |
| Subsequent model load | 0.07 s |
| Inference, 127 × 43 input | 3.9 ms |
| Inference, 300 × 300 input | 22.9 ms |

## Current data status

The published pairs are real benchmark data, not synthetic interaction values.

| Pair | Accounts (A / B) | Matched pairs | Checkpoints |
| --- | ---: | ---: | ---: |
| Twitter–Foursquare | 11,856 / 8,593 | 3,119 | 5 |
| Twitter–Facebook | 11,856 / 7,158 | 3,860 | 5 |
| Foursquare–Facebook | 8,593 / 7,158 | 1,600 | 5 |
| ISP–Weibo | 30,429 / 20,730 | 18,834 | 5 |

In total: 78,766 accounts and 2.47 M check-ins across five platforms. Locations are snapped to H3 cells at resolution 5. Test metrics are the mean ± standard deviation over the five seeds:

| Pair | Precision | Recall | F1 | AUC | Accuracy |
| --- | ---: | ---: | ---: | ---: | ---: |
| ISP–Weibo | 0.709 ± 0.009 | 0.837 ± 0.007 | 0.738 ± 0.012 | 0.910 ± 0.008 | 0.828 ± 0.012 |
| Twitter–Foursquare | 0.620 ± 0.009 | 0.725 ± 0.017 | 0.612 ± 0.022 | 0.797 ± 0.013 | 0.705 ± 0.033 |
| Twitter–Facebook | 0.662 ± 0.008 | 0.784 ± 0.016 | 0.676 ± 0.013 | 0.858 ± 0.014 | 0.771 ± 0.019 |
| Foursquare–Facebook | 0.620 ± 0.011 | 0.724 ± 0.019 | 0.616 ± 0.017 | 0.789 ± 0.027 | 0.712 ± 0.022 |

The displayed score is the model's sigmoid output, not a calibrated probability; the 0.5 threshold is taken from the model's original evaluation code. The ground-truth label is shown for inspection only and is never an input to the model. Evidence verification drops the selected check-ins together with their nearby redundant check-ins (±3 h / 4 km), so the reported delta reflects the removal of a local cluster.

## Run locally

Node.js 20.19 or newer is required.

```bash
npm install
VITE_BROWSER_MODE=true npm run dev   # http://localhost:5183/ULink-demo/
```

Production build:

```bash
VITE_BROWSER_MODE=true npm run build
npm run preview
```

`VITE_BROWSER_MODE=true` runs the same in-browser pipeline as the public site.

## What the interface shows

1. Platform pair and checkpoint seed, with the model card of the loaded run.
2. The two real trajectories on an OpenStreetMap base map, with the co-occurrence points and their time slot and distance.
3. The correlation-attention matrix in both directions, labelled with the real token counts.
4. The mask sequence: the configured ratio, the measured mask counts and the masked check-ins.
5. The match result: score, decision threshold, ground-truth label, evaluation, and the checkpoint provenance.
6. The evidence panel: the selected co-occurrence and attention points, the after-removal score and the delta.

## Static data layout

```text
public/
├── browser-models/          twenty ONNX checkpoints + manifest
├── browser-data/            sharded trajectories, user metadata, result files
└── ort/                     ONNX Runtime Web assets (generated at build time)
```

## Publishing

The repository ships `.github/workflows/deploy.yml`. GitHub Pages uses **GitHub Actions** as its source; every push to `main` builds and publishes the static site.

Public demo: https://xiaokangjdi.github.io/ULink-demo/

## License

The demo code is released under the MIT License (see [LICENSE](LICENSE)). The datasets (DPLink, XSiteTraj), the model checkpoints derived from MT-Link, and the map tiles remain subject to their original terms and are not relicensed here.
