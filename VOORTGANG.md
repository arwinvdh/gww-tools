# Voortgang en overdracht

Eén plek voor de actuele stand. Een nieuwe sessie leest `CLAUDE.md` en dit bestand. Werk dit bij vóór je afsluit. Historie staat in `CHANGELOG.md`; de achtergrond van het logboek in `memo-logboek-stand.md`.

## Stand
- Appversie op deze branch: 1.27.3 (`version.js`), `CACHE` `locatie-v71`. Uitgangsversie 1.27.2; geen tags gemaakt.
- Uitgangscommit adoptie: `923769b0b31a3f7df97cef9fd2d450563edc56bb`. Adoptie van conceptstandaard 0.2.0-draft en gerichte oplossing van de klembordfout op een aparte branch.
- Eerste voor- en nameting 2026-12-20 in dezelfde bronkopie met synthetische gegevens, nagebootste GitHub, Node 26.15.0, Playwright 1.65.1 en aanwezige Chromium 160: `behoud`, `logboek-backup`, `sync-onleesbaar`, `offline-bibliotheken` en `pincode` beide keren geslaagd. `flows-zonder-fouten` gaf beide keren één FOUT: klembordschrijven werd geweigerd. Deze fout is daarna opgelost; zie AD-01.
- Na oplossing van de klembordfout en een meldingstimer: volledige suite 2026-12-20 met Node 26.15.0, Playwright 1.65.1 en bijpassende Chromium 159: 45 testbestanden, `Alles goed`. Eerst ontbraken de PDF-hulpmiddelen; na installatie van Poppler 26.12.0 zijn `pdf-tekens.test.js` en `logboek-soorten.test.js` afzonderlijk opnieuw gedraaid, inclusief PDF-inhoud en rapportregels: alle controles geslaagd. De oudere volledige uitslag hieronder blijft historie.
- Structuurcontroles van de standaard (`check . --mode init` en `check . --mode ready`) geslaagd voor L3. Dit bewijst geen gebruikerswerking, beveiliging, herstel van productiegegevens of praktijkacceptatie.
- De eigenaar heeft op 2026-12-20 opdracht gegeven PR 42 zonder onafhankelijke review samen te voegen. Dit is een bewuste afwijking van de L3-revieweis; praktijkacceptatie van de standaard is niet aangetoond.
- Bronherstel naar een kopie beproefd voor `index.html` en `sync.js`; back-up en terugzetten van synthetische project- en logboekgegevens zijn getest. Foto's zitten niet in die back-up; herstel van productiegegevens is niet getest.
- Eerdere volledige suite 2026-12-06 (`PW_CHROMIUM=/opt/pw-browsers/chromium npm test`): 43 bestanden, 753 OK, 1 FOUT in `logboek-soorten.test.js`; los gedraaid faalde daar een andere controle (weekrapport). Zie HB-03. Deze historische uitkomst bewijst niet dat de huidige versie slaagt.
- Niet gecontroleerd: echte iPhone/Safari, echte GitHub-koppeling, live site, pincode op een echt apparaat.

## Open punten
HB-punten komen uit de handboek-audit van 2026-12-06; AD-punten uit de standaardadoptie. Besluit: uitvoeren, onderzoeken, accepteren of uitstellen; `-` = nog niet besloten.

| ID | Ernst | Wat | Aan zet | Status | Besluit |
|---|---|---|---|---|---|
| HB-15 | hoog | Sync van Projecten en Logboek faalde boven ~64 kB door `keepalive` | agent | opgelost in 1.27.1; zie `5ae478e` en changelog | uitgevoerd |
| HB-02 | hoog | Pincode in `vault.json`: lengte controleren, anders token roteren of vault schrappen (raakt beveiligingsopzet: eerst bespreken) | eigenaar | open | - |
| HB-03 | middel | Tests klok- en tijdzonevast maken; oorzaak van falen `logboek-soorten.test.js` vaststellen | agent | open | - |
| HB-01 | hoog | Sync mocht een onleesbaar of leeg repobestand niet overschrijven; mislukte lokale opslag moest worden gemeld | agent | opgelost in 1.27.2; zie `7538fd0` en changelog | uitgevoerd |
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
| AD-01 | middel | Geweigerde klembordtoegang gaf onbehandelde fouten en kon een onjuiste succesmelding geven | agent | opgelost in 1.27.3; gerichte tests en suite geslaagd | uitgevoerd |
| AD-02 | middel | Risicoprofiel bij mogelijk gevoelige gegevens of moeilijk herstelbaar verlies | eigenaar | L3 bevestigd door eigenaar | uitvoeren |
| AD-03 | middel | Onafhankelijke review en praktijkacceptatie van de standaardadoptie zijn niet uitgevoerd | eigenaar | open; publicatie wijkt op opdracht van de eigenaar af van de L3-revieweis | afwijken voor publicatie |
| AD-04 | middel | PDF-inhouds- en rapportcontroles ontbraken door ontbrekende PDF-hulpmiddelen | agent | na installatie van Poppler afzonderlijk uitgevoerd en geslaagd | uitgevoerd |

Uit de memo van het logboek, nog open: `datasync.js` merkt een mislukte lokale schrijfactie niet (bespreken, valt onder HB-01); "Eerder gebruikt"-markering synchroniseert niet; verwijderknop op 320 px op een eigen regel; `route-stops.test.js` af en toe onbetrouwbaar.

## Volgende actie
AD-03 blijft open voor praktijkacceptatie van de standaard. Daarnaast HB-02 door de eigenaar laten beoordelen en HB-03 onderzoeken.
