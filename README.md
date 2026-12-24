# 3D Printing & Desktop Laser Reference Helpers

Zero-dependency JavaScript utilities, verified formulas, and reference tables extracted from the free browser tools at [HomeFab Guide](https://homefabguide.com/tools/).

## What Is Included

| File | Purpose | Interactive Web Tool |
|---|---|---|
| [`src/gcode-3mf-header-parser.js`](./src/gcode-3mf-header-parser.js) | Parse `.gcode` comment headers and sliced `.3mf` ZIP metadata locally using native `DecompressionStream('deflate-raw')` (Bambu Studio, OrcaSlicer, PrusaSlicer, Cura) | [3D Print Spool Cost & G-code Calculator](https://homefabguide.com/tools/spool-cost-weight-calculator/) |
| [`src/mvs-speed-calculator.js`](./src/mvs-speed-calculator.js) | Convert hotend Max Volumetric Speed (`mm³/s`) to max linear print speed (`mm/s`), plus polymer density length ↔ weight math | [Max Print Speed (MVS) Calculator](https://homefabguide.com/tools/max-volumetric-speed-calculator/) · [Filament Length ↔ Weight Converter](https://homefabguide.com/tools/filament-length-weight-converter/) |
| [`data/lightburn-palette-c00-c29.json`](./data/lightburn-palette-c00-c29.json) | Official 30-layer LightBurn RGB palette (`C00` labels, `C01` frame, `C02`–`C29` unique per-cell layers) | [LightBurn Material Test Grid Generator](https://homefabguide.com/tools/lightburn-test-grid-generator/) |
| [`docs/filament-drying-reference.md`](./docs/filament-drying-reference.md) | Manufacturer-TDS nozzle, bed, and active dryer temperatures with direct PDF/datasheet citations | [Filament Temp & Dryer Guide](https://homefabguide.com/tools/filament-temp-dryer-guide/) |
| [`assets/`](./assets/) | Ready-to-print watertight `80 x 50 mm` Filament Swatch & Step-Gauge `.stl` (`0` non-manifold edges) + 1:1 mm `5x5` LightBurn `.svg` test grids (`C02–C26`) | [All 9 Free Maker Tools](https://homefabguide.com/tools/) |

## Quick Usage (Node 18+ or Modern Browser)

```js
import { parseSlicerMetadata } from './src/gcode-3mf-header-parser.js';
import { maxLinearSpeedMmS, gramsToMeters } from './src/mvs-speed-calculator.js';

const info = parseSlicerMetadata('; filament used [g] = 42.4\n; estimated printing time (normal mode) = 1h 10m 12s');
// { grams: 42.4, hours: 1.17, slicer: 'Slicer G-code' }

const maxSpeed = maxLinearSpeedMmS({ mvs: 21, layerHeight: 0.2, lineWidth: 0.42 });
// 250 mm/s

const spoolMeters = gramsToMeters({ grams: 1000, diameterMm: 1.75 });
// ~335.3 m for standard PLA (1.24 g/cm^3)
```

## Run Unit Tests

```bash
npm test
```

## License

MIT — free to reuse in slicer plugins, web tools, or workshop scripts.
