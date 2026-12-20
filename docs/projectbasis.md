# Projectbasis

Dit document vult de bestaande [README](../README.md) aan. Die bevat de gebruikershandelingen, het ondersteunde contract, de gegevensformaten, de externe diensten en de procedures voor testen, uitrollen en terugdraaien. [VOORTGANG.md](../VOORTGANG.md) bevat de actuele stand en open risico's; [visie.html](../visie.html) is een werkdocument en geen vastgestelde eisenlijst.

## Doel en techniek

GWW Tools ondersteunt werkzaamheden in de GWW-uitvoering met Locatie delen, Route, Projecten en Logboek, bruikbaar op telefoon en computer. De tools zijn statische webpagina's met browsercode, zonder eigen backend, framework of buildstap. `shared.css`, `nav.js` en `version.js` zijn gedeeld; `sw.js` bewaart bestanden voor gebruik zonder of met slecht bereik. Leaflet en jsPDF zijn externe bibliotheken.

Gegevens staan in browseropslag; foto's staan in IndexedDB op het apparaat. Optioneel synchroniseren `sync.js` en `datasync.js` gegevens met een door de gebruiker gekozen privérepository via de GitHub API. De exacte opslag- en syncformaten staan in het ondersteunde contract in de README. Kaart-, adres- en weersfuncties gebruiken externe diensten zoals daar vermeld.

## Profiel en grenzen

Profiel L3 geldt: de eigenaar heeft bevestigd dat gevoelige gegevens of moeilijk herstelbaar verlies mogelijk zijn. Pas bij wijzigingen de relevante L3-controles toe, inclusief onafhankelijke review en waar nodig deskundige menselijke beoordeling. De open risico's rond synchronisatie, gegevensverlies en de pincode staan in VOORTGANG.

## Gegevens, toegang en herstel

De app kan locatie-, contact-, project- en logboekgegevens en foto's verwerken. Onbedoelde openbaarmaking kan gevoelige gegevens blootstellen; wissen of overschrijven kan verlies veroorzaken. Een gebruiker met toegang tot het apparaat en de browseropslag kan lokale gegevens bereiken. Bij ingeschakelde synchronisatie bepalen de rechten op de privérepository en de gebruikte token de toegang tot de gesynchroniseerde gegevens. De koppellink bevat een token; de publieke site levert `vault.json` voor optionele koppeling uit. Details en voorzorg staan in de README; leg nooit daadwerkelijke tokens, pincodes of gebruikersgegevens vast.

Zoek-, kaart- en weersdiensten ontvangen de gegevens die voor de betreffende functie nodig zijn; welke diensten dit zijn staat in de README. Test met synthetische gegevens en nagebootste diensten; een branch alleen is geen geïsoleerde productieomgeving. De tests controleren onder meer ongeldige koppelingen, geweigerde toegang, onleesbare syncbestanden en synthetische back-up en herstel. Raadpleeg VOORTGANG voor de werkelijk uitgevoerde controles; dit is geen volledige beveiligingsaudit.

Een back-up van projecten en logboek bevat geen foto's. Een code-revert herstelt browsergegevens of de syncrepository niet automatisch. De README beschrijft de herstelroute; daadwerkelijk herstel van productiegegevens en foto's is bij deze adoptie niet beproefd. Bespreek wijzigingen aan data, rechten of beveiliging vooraf met de eigenaar.

## Adoptie van de standaard

De standaard is concept `0.2.0-draft`; de herkomst en inhoudsfingerprint staan in [dev-standard.json](../dev-standard.json). De gebruikte standaardcheckout had Git-commit `01d2861023b8626e9c2703caf43ca1cf50aa8cf4` en geen ingestelde remote. De bronlocatie in het manifest is daarom lokaal: wie elders controleert, heeft een afzonderlijk verkregen checkout met dezelfde fingerprint nodig. Er is geen template toegepast op deze bestaande projectmap.

De structurele controles van de standaard beoordelen de vindbaarheid van de opgegeven informatie, niet of de software correct, veilig of volledig volgens de standaard werkt. Praktijkacceptatie, onafhankelijke review en daadwerkelijke toolinlezing zijn hiermee niet bewezen.

Voor de adoptie is de uitgangscommit als bronkopie uitgepakt; `index.html` en `sync.js` zijn met de bron vergeleken. De eerste voor- en nameting gebruikten dezelfde kopie, toen de app- en testbestanden op de branch nog ongewijzigd waren. In `tests/` zijn afzonderlijk `behoud.test.js`, `flows-zonder-fouten.test.js`, `logboek-backup.test.js`, `sync-onleesbaar.test.js`, `offline-bibliotheken.test.js` en `pincode.test.js` met `node <bestand>` gedraaid. Daarna is de vastgestelde klembordfout opgelost; de actuele controles en uitkomsten staan in VOORTGANG. De synthetische back-uptest bewijst geen herstel van foto's of productiegegevens.
