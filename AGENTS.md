# GWW Tools — AI-instructies

- Lees eerst [VOORTGANG.md](VOORTGANG.md) en [CLAUDE.md](CLAUDE.md); het laatste bevat de geldende projectafspraken en harde grenzen. Lees daarna alleen de bronnen die de taak nodig heeft.
- Het standaardprofiel en de documentpaden staan in [dev-standard.json](dev-standard.json). Profiel L3 geldt vanwege mogelijk gevoelige gegevens en moeilijk herstelbaar verlies; bepaal per wijziging welke L3-controles relevant zijn.
- De bestaande werking en het ondersteunde contract staan in [README.md](README.md); [docs/projectbasis.md](docs/projectbasis.md) beschrijft de technische hoofdlijnen en de grenzen van de adoptie. Voorstellen zijn geen vastgestelde eisen.
- Bepaal bij een wijziging de scope, het verwachte gedrag, relevante foutgevallen, risico's, controles en herstelroute. Laat relevante wijzigingen onafhankelijk beoordelen en vraag waar de gevolgen dat vereisen deskundige menselijke review. Registreer feitelijke resultaten en wat niet is gecontroleerd.
- Een mislukte of ontbrekende verplichte controle, open blokkade of onbevestigde materiële gedragswijziging blokkeert acceptatie en release. Samenvoegen naar `main` publiceert de site en vereist afzonderlijke bevoegdheid.
- Scheid test van productie. Controleer vóór uitvoering of push bestemmingen, scripts, hooks en uitrol; gebruik waar mogelijk synthetische gegevens en nagebootste diensten. Neem geen geheimen of echte gegevens op in code of bewijs.
- Behoud bestaande gegevens en onbekend werk. Bespreek wijzigingen aan opslag, synchronisatie, gegevensformaten of de beveiligingsopzet vooraf, inclusief compatibiliteit en herstel.
