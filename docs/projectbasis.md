# Projectbasis

Dit document vult de bestaande [README](../README.md) aan. Die bevat de gebruikershandelingen, het ondersteunde contract, de gegevensformaten, de externe diensten en de procedures voor testen, uitrollen en terugdraaien. [VOORTGANG.md](../VOORTGANG.md) bevat de actuele stand en open risico's; [visie.html](../visie.html) is een werkdocument en geen vastgestelde eisenlijst.

## Doel en techniek

GWW Tools ondersteunt werkzaamheden in de GWW-uitvoering met Locatie delen, Route, Projecten en Logboek, bruikbaar op telefoon en computer. De tools zijn statische webpagina's met browsercode, zonder eigen backend, framework of buildstap. `shared.css`, `nav.js` en `version.js` zijn gedeeld; `sw.js` bewaart bestanden voor gebruik zonder of met slecht bereik. Leaflet en jsPDF zijn externe bibliotheken.

Gegevens staan in browseropslag; foto's staan in IndexedDB op het apparaat. Optioneel synchroniseren `sync.js` en `datasync.js` gegevens met een door de gebruiker gekozen privérepository via de GitHub API. De exacte opslag- en syncformaten staan in het ondersteunde contract in de README. Kaart-, adres- en weersfuncties gebruiken externe diensten zoals daar vermeld.

## Profiel en grenzen

Voorlopig geldt L2 vanwege duurzame opslag en externe koppelingen. De gevoeligheid van locatie-, persoons- en bedrijfsgegevens en de gevolgen van toegangsverlies zijn nog niet volledig vastgesteld. Beoordeel dit vóór relevante wijzigingen; pas bij twijfel de passende L3-controles toe en bespreek eventuele opschaling. De open risico's rond synchronisatie, gegevensverlies en de pincode staan in VOORTGANG.

Een test gebruikt synthetische gegevens en nagebootste diensten; een branch alleen is geen geïsoleerde productieomgeving. Een back-up van projecten en logboek bevat geen foto's. Een code-revert herstelt browsergegevens of de syncrepository niet automatisch. De README beschrijft de herstelroute; daadwerkelijk herstel van productiegegevens is bij deze adoptie niet beproefd.

## Adoptie van de standaard

De standaard is concept `0.2.0-draft`; de herkomst en inhoudsfingerprint staan in [dev-standard.json](../dev-standard.json). De gebruikte standaardcheckout had Git-commit `01d2861023b8626e9c2703caf43ca1cf50aa8cf4` en geen ingestelde remote. De bronlocatie in het manifest is daarom lokaal: wie elders controleert, heeft een afzonderlijk verkregen checkout met dezelfde fingerprint nodig. Er is geen template toegepast op deze bestaande projectmap.

De structurele controles van de standaard beoordelen de vindbaarheid van de opgegeven informatie, niet of de software correct, veilig of volledig volgens de standaard werkt. Praktijkacceptatie, onafhankelijke review en daadwerkelijke toolinlezing zijn hiermee niet bewezen.

Voor de adoptie is de uitgangscommit als bronkopie uitgepakt; `index.html` en `sync.js` zijn met de bron vergeleken. De voor- en nameting gebruikten dezelfde kopie, nadat was gecontroleerd dat de app- en testbestanden op de branch ongewijzigd waren. In `tests/` zijn afzonderlijk `behoud.test.js`, `flows-zonder-fouten.test.js`, `logboek-backup.test.js`, `sync-onleesbaar.test.js`, `offline-bibliotheken.test.js` en `pincode.test.js` met `node <bestand>` gedraaid. De omgeving en uitkomsten staan in VOORTGANG; de volledige suite is niet gedraaid. De synthetische back-uptest bewijst geen herstel van foto's of productiegegevens.
