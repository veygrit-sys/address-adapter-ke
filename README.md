# @veygrit/address-adapter-ke

Candidate-only postal-code, administrative-area, district, and locality lookup for Kenya.

The package includes a dated, attributed snapshot of GeoNames postal-code data. It is
useful for presenting possible address components, not for deciding whether a physical
address exists, is deliverable, belongs to a recipient, or has legal effect.

## Safety boundary

- Every response has `manualReviewRequired: true`.
- No street, building, unit, recipient, telephone, or other personal data is included.
- No network request is made by this package.
- GeoNames notes that some coordinates are inferred. Coordinates are intentionally not
  exposed by this package.

## Install and use

```bash
npm install @veygrit/address-adapter-ke
```

```js
import { loadDefaultIndex, lookupPostalCandidates } from '@veygrit/address-adapter-ke';

const index = loadDefaultIndex();
const candidates = lookupPostalCandidates(index, '00100');
// Show the candidate and its source to the user; require confirmation before use.
```

`searchLocalityCandidates(index, query)` searches locality and administrative-area names.
`parseGeoNamesPostalRows(text, metadata)` lets applications load a newer permitted
GeoNames extract while retaining its audit metadata.

## Data and attribution

`data/geonames-ke-postal-2026-08-05.tsv` is a seven-column derivative of the GeoNames
Kenya postal-code extract retrieved on 2026-08-05. It retains the country, postal
code, locality, and two administrative levels, while intentionally omitting coordinates
and accuracy. It is supplied under
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). When the data is used,
attribute **GeoNames** and link to <https://www.geonames.org/>.

The source ledger, checksum, source last-modified timestamp, and known limitations are
in [SOURCES.md](./SOURCES.md). Code is MIT licensed; the data remains CC BY 4.0.

## Development

```bash
npm test
```
