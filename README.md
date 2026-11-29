# ULink

ULink is a browser-only demo for cross-platform user identity linkage over heterogeneous spatio-temporal mobility data. It runs a trained MT-Link checkpoint with ONNX Runtime Web and exposes the evidence behind each decision: the two check-in trajectories on a shared map, their co-occurrence points, the correlation-attention matrix, the mask ratio, and the effect of removing individual pieces of evidence.

[Open the live demo](https://xiaokangjdi.github.io/ULink-demo/) · [Code](https://github.com/xiaokangjdi/ULink-demo)

## What the demo contains

- Four cross-platform datasets — Twitter–Foursquare, Twitter–Facebook, Foursquare–Facebook and ISP–Weibo — built from DPLink and XSiteTraj.
- Twenty checkpoints (five seeds per dataset), all exported to ONNX; 78,766 accounts and 2.47 M check-ins in total.
- One shared map with both trajectories, co-occurrence points `C1…Cn`, and linked hover between map and table.
- An attention view with click-through from a matrix cell to the two raw check-ins.
- A mask-ratio slider and evidence removal that re-run the real model and report the score delta.
- A verdict panel with the score, the 0.5 threshold, the ground-truth label and the checkpoint provenance.

## Run locally

```bash
npm install
VITE_BROWSER_MODE=true npm run dev   # http://localhost:5183/ULink-demo/
```

The dev server runs the same browser-only pipeline as the public site.

## Measured performance

| Metric | Result |
| --- | ---: |
| Model size | 1.7 MB (ISP–Weibo) / 6.4 MB (XSiteTraj pairs) |
| First model load (runtime + model) | 0.18 s |
| Subsequent model load | 0.07 s |
| Inference, 127 × 43 | 3.9 ms |
| Inference, 300 × 300 | 22.9 ms |

Headless Chrome, single-threaded WebAssembly, Apple M-series laptop; latency is the median of 40 runs after 5 warm-ups.

## Notes

- The score is the model's sigmoid output, not a calibrated probability; the decision threshold is 0.5.
- The ground-truth label is shown for inspection only and is never an input to the model.
- Evidence removal also drops nearby redundant check-ins (±3 h and 2 km), so the reported delta reflects a local cluster.
- The demo serves public benchmark data and is not a production identity-resolution service.

## Citation

```bibtex
@inproceedings{ulink2027,
  title     = {{ULink}: An Interactive System for Cross-Platform User Identity Linkage},
  author    = {TODO},
  booktitle = {TODO},
  year      = {2027}
}
```

## Acknowledgements

Built on DPLink (Feng et al., WWW 2019), XSiteTraj (Fu and Li, Data in Brief 2023) and the MT-Link model (Yan et al., AAAI 2025). Basemap tiles by OpenStreetMap contributors and Esri.

## License

Demo code for academic and review use; datasets, checkpoints and map tiles remain subject to their original terms.
