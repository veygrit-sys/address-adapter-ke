# Source ledger

| Field | Record |
| --- | --- |
| Jurisdiction | Kenya (`KE`) |
| Source | [GeoNames Postal Code data](https://download.geonames.org/export/zip/) |
| Source file | `KE.zip` / `KE.txt` |
| Source licence | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| Data snapshot retrieved | 2026-08-05 |
| Source listing last modified | 2026-08-04 03:42 Central European Time |
| Upstream `KE.txt` SHA-256 | `ad2b143d00f64ede9e4174777fda95c2ab8ecfc246ff947d1d74164de727912e` |
| Included file | `data/geonames-ke-postal-2026-08-05.tsv` |
| SHA-256 | `ae07bbed841f113e7e0cb55cf23119df495d6b6e1f83a18112ec707f5f3bc8d8` |
| Attribution | GeoNames — <https://www.geonames.org/> |
| Source-derived modifications | Projection of documented source columns 1–7 (country, postal code, place name, admin1/code, admin2/code); retained field values are unchanged. Coordinates and accuracy are intentionally omitted. |

## Limits

GeoNames describes the export as a postal-code/place-name candidate dataset and notes
that some coordinates are inferred. It is not an official Kenyan postal validation
service. Its presence does not prove a street, house number, building, recipient, or
delivery route. This package therefore returns candidates only and always requires
manual review.

Do not combine this public dataset with Veygrit user addresses in a public repository.
For a newer snapshot, download a permitted GeoNames extract, preserve the required
attribution, record its retrieval metadata, and use `parseGeoNamesPostalRows`.
