# Voortgang en overdracht

Eén plek voor de actuele stand. Een nieuwe sessie leest `CLAUDE.md` en dit bestand. Werk dit bij vóór je afsluit. Historie staat in `CHANGELOG.md`; de achtergrond van het logboek in `memo-logboek-stand.md`.

## Stand
- Appversie: 1.27.0 (`version.js`), `CACHE` `locatie-v68`. Geen tags gemaakt.
- `main`: 187c352 (PR 34, docs). De code van 1.27.0 kwam met `bbd73df` (PR 33).
- Teststatus 2026-12-06 (`PW_CHROMIUM=/opt/pw-browsers/chromium npm test`): 43 bestanden, 753 OK, 1 FOUT in `logboek-soorten.test.js`; los gedraaid faalde daar een andere controle (weekrapport). Zie HB-03.
- Niet gecontroleerd: echte iPhone/Safari, echte GitHub-koppeling, live site, pincode op een echt apparaat.

## Open punten
Bron: handboek-audit van 2026-12-06. Besluit: uitvoeren, onderzoeken, accepteren of uitstellen; `-` = nog niet besloten.

| ID | Ernst | Wat | Aan zet | Status | Besluit |
|---|---|---|---|---|---|
| HB-15 | hoog | Sync van Projecten en Logboek faalt boven ~64 kB: `datasync.js` roept `flush()` aan met `fetch` met `keepalive` (`sync.js` rond regel 62 en 173, `datasync.js` rond regel 68); melding "Geen verbinding met GitHub" (audit A-01, met experiment bevestigd). Eerst grootte van `data/logboek.json` in de datarepo nagaan; raakt sync, dus eerst bespreken | eigenaar, dan agent | open | - |
| HB-02 | hoog | Pincode in `vault.json`: lengte controleren, anders token roteren of vault schrappen (raakt beveiligingsopzet: eerst bespreken) | eigenaar | open | - |
| HB-03 | middel | Tests klok- en tijdzonevast maken; oorzaak van falen `logboek-soorten.test.js` vaststellen | agent | open | - |
| HB-01 | hoog | Sync mag een onleesbaar of leeg repobestand niet overschrijven (`sync.js` rond regel 98 en 124); boven 1 MB geeft de GitHub contents-API geen inhoud mee, dan telt het bestand als leeg en wordt het risico zekerheid (audit A-02); eerst bespreken, samen met HB-15 | eigenaar, dan agent | open, na HB-03 | - |
| HB-04 | middel | CI met `npm test` en branchbescherming op `main` | eigenaar, dan agent | open, na HB-03 | - |
| HB-05 | middel | Oudere appversie en nieuwere gegevens: schemaversie bewaken; eerst bespreken | eigenaar | open, na HB-03 | - |
| HB-06 | middel | Sessie-, lees- en modelregels | agent | klaar (CLAUDE.md) | uitvoeren |
| HB-07 | middel | Terugdraaien en smoke test in README | agent | klaar; tag `v1.27.0` wacht op akkoord eigenaar | uitvoeren |
| HB-08 | middel | Testmatrix op echt toestel en onafhankelijke review | eigenaar | open | - |
| HB-09 | middel | Leaflet en jsPDF zonder integriteitscontrole (SRI) | eigenaar | open: hash niet te verifiëren zonder toegang tot de CDN, en de tests leveren andere bestanden dan de CDN; alternatief is de bestanden zelf meeleveren | - |
| HB-10 | middel | Gegevensindeling, AVG en licentie vóór uitrol | eigenaar | open | - |
| HB-11 | middel | Dit bestand (audit A-04: stond alleen in PR 35, niet op `main`) | agent | klaar zodra PR 35 is samengevoegd | uitvoeren |
| HB-12 | laag | `.gitignore` voor back-upbestanden | agent | klaar | uitvoeren |
| HB-13 | laag | `tests/README.md` mist 9 testbestanden; README-intro zegt "Twee kleine webtools" | agent | open | - |
| HB-16 | middel | `CLAUDE.md` staat zelf samenvoegen toe, maar een merge naar `main` zet de site direct live en botst met "voorstellen eerst" (audit A-03) | eigenaar | open, besluit nodig | - |
| HB-17 | laag | 463 vaste `waitForTimeout` (~303 s) in de tests (audit A-05); bewust los van HB-03 | agent | uitgesteld | - |
| HB-14 | laag | Manuren op twee plekken berekend (`logboek.html` rond regel 355 en 1572) | agent | open | - |

Uit de memo van het logboek, nog open: `datasync.js` merkt een mislukte lokale schrijfactie niet (bespreken, valt onder HB-01); "Eerder gebruikt"-markering synchroniseert niet; verwijderknop op 320 px op een eigen regel; `route-stops.test.js` af en toe onbetrouwbaar.

## Volgende actie
HB-02 laten beoordelen door de eigenaar (alleen die kent de pincode), daarna HB-03 (alleen de 3 falende tests), en HB-15 met HB-01 samen bespreken.
