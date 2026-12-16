# Projectstatus UurtariefRekenen.nl

## 12 december 2026 · SEO-voorbereiding

De lokale werkbranch `ontwikkeling/seo-december` is gebaseerd op `origin/main` commit `3a88ede`. De gepubliceerde calculators, kennisbank en gratis planner uit `30d633b`, `557669d` en `3a88ede` vormden het uitgangspunt. In de beschikbare werkruimte en Git-geschiedenis is geen eerder `PROJECT_STATUS.md` aangetroffen. Deze update is voorbereid voor beoordeling. PR #1 stond bij de controle open als concept op `606d184`. Productie staat op `3a88ede`.

### Nulmeting uit Google Search Console

Gebruikersanalyse van **9 december 2026**. De sitemap is succesvol verwerkt en Google ontdekte 18 pagina’s. De analyse vermeldt 9 geïndexeerde pagina’s, 9 gecrawlde maar nog niet geïndexeerde kennisbankartikelen en 1 alternatieve canonieke URL. De exacte URL’s bij de laatste twee statussen ontbreken in de samenvatting.

| Maatstaf | Waarde |
| --- | ---: |
| Zichtbare zoekopdrachten | 42 |
| Vertoningen | 82 |
| Klikken | 1 |
| CTR | 1,2% |
| Gemiddelde positie | 64,9 |
| Vertoningen btw-calculator | 35 |
| Vertoningen homepage | 33 |
| Vertoningen loondienst en zzp | 6 |

De drie genoemde landingspagina’s hebben daarom prioriteit. De zoekwoordvarianten volgen de vragen die de tools beantwoorden. Er waren geen zoektermen per pagina beschikbaar om individuele varianten op vertoningen te beoordelen.

### Uitgevoerde wijzigingen

- **Btw-calculator.** De titel, beschrijving en introductie benoemen beide rekenrichtingen. De uitleg bevat een voorbeeld van btw optellen en een voorbeeld van een totaalprijs terugrekenen. De berekening werkt in hele centen, zodat de drie getoonde bedragen optellen. Het bestaande 21%-, 9%- en 0%-tarief en de bestaande invoergrenzen zijn behouden.
- **Homepage en uurtariefcalculator.** De homepage beantwoordt hoeveel je overhoudt bij een bekend tarief. De tariefpagina beantwoordt welk tarief bij je gewenste netto inkomen hoort. De pagina’s verwijzen in de uitleg naar elkaar en naar de btw-calculator of de uitleg over declarabele uren.
- **Loondienst en zzp.** De pagina legt uit welke jaaropgaafvelden nodig zijn, hoe loon en zelfstandige inkomsten in box 1 samenkomen en hoe de eigen Zvw-bijdrage en de resterende aanslag worden geraamd. De rekenkern is ongewijzigd.
- **Interne links.** De algemene navigatie en tekstlinks naar de homepage wijzen nu naar de canonieke root. De twee rekenvoorbeelden in de kennisbank sluiten aan op de btw- en combinatiecalculator. De status van de fiscale wetsvoorstellen is op twee pagina’s bijgewerkt.

### Kennisbank en indexeerbaarheid

Beoordeeld op een concrete lezersvraag, eigen voorbeeld, relevante bronnen en aansluiting op een calculator. De elf individuele artikelen komen allemaal in de sitemap voor, zijn vanaf de kennisbank bereikbaar en zijn op productie technisch indexeerbaar. Daardoor omvat de beoordeling ook de negen gemelde artikelen, voor zover ze tot de huidige kennisbank behoren. Zonder de URL-export is de Google-status per artikel onbekend.

| Artikel | Eigen toegevoegde waarde en uitkomst |
| --- | --- |
| Urencriterium | Toetst 1.225 uur én de grotendeels-eis met 1.242 ondernemersuren naast 1.300 loonuren. |
| Declarabele uren | Laat zien hoe 1.012 of 828 factureerbare uren bij dezelfde omzet verschillende tarieven opleveren. Link vanuit de tariefcalculator toegevoegd. |
| Omzet, winst en netto | Volgt één btw-factuur van omzet naar winst en legt uit waar de netto raming begint. |
| Belasting reserveren | Rekent betaalde aanslagen om naar een maandreserve en behandelt btw als aparte kasstroom. |
| Jaaropgaaf loondienst en zzp | Met nieuw controlevoorbeeld voor drie afzonderlijke bedragen bij twee werkgevers. Link vanuit de combinatiecalculator toegevoegd. |
| Zvw-bijdrage | Werkt de resterende grondslag bij €80.000 loon voor de Zvw uit. Link vanuit de combinatiecalculator toegevoegd. |
| Btw terugrekenen | Nieuw voorbeeld met twee btw-tarieven op één bon. De calculatorpagina behandelt het omrekenen van één bedrag. |
| KOR of gewone btw | Vergelijkt dezelfde consumentenprijs en laat zien wat de keuze betekent voor voorbelasting op apparatuur. |
| Btw per kwartaal | Gaat van factuurdatum en verkoop-btw naar het aangiftesaldo van €870 en geeft een aansluitcontrole voor de administratie. |
| Zakelijke kosten | Onderscheidt kostenaftrek en btw-aftrek met software als voorbeeld en verwijst naar gemengde kosten en afschrijving. |
| Zelfstandigenaftrek en mkb-winstvrijstelling 2027 | Rekent €40.000 winst door in de juiste volgorde. Peildatum en bronlinks voor afbouwpad en voorstellen herzien. |

De voorbeelden hebben elk een eigen uitkomst en toepassing. Er was geen inhoudelijke grond voor samenvoegingen, nieuwe landingspagina’s of bulkherformuleringen. Een indexeringsbesluit van Google kan hieruit niet worden afgeleid.

### Technische controle op productie

- Alle 18 sitemap-URL’s gaven HTTP 200 zonder redirect, met een overeenkomstige canonical en zonder `noindex` in HTML of responseheader. `robots.txt` staat crawlen toe en verwijst naar de geldige sitemap. `robots.txt` en de sitemap zijn ongewijzigd.
- `http://uurtariefrekenen.nl/`, `http://www.uurtariefrekenen.nl/` en `https://www.uurtariefrekenen.nl/` eindigen in één redirect op `https://uurtariefrekenen.nl/`. Die eind-URL geeft direct 200.
- `/index.html` geeft live 200 met een canonical naar `/` en staat niet in de sitemap. Dit is een plausibele verklaring voor de ene alternatieve canonical, zonder bevestiging van de betrokken URL in Search Console. De lokale wijzigingen sturen interne links rechtstreeks naar `/`.

### Fiscale verificatie

- De Belastingdienst bevestigt de btw-tarieven, de terugrekenmethode, de KOR-grens van €20.000 en de voorwaarden voor voorbelasting. [Btw-tarieven](https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/btw/btw_berekenen_aan_uw_klanten/btw_berekenen/btw_tarief/btw_tarief) · [Btw-rekenvoorbeelden](https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/btw/btw_berekenen_aan_uw_klanten/btw_berekenen/rekenvoorbeeld_btw_berekenen) · [KOR-voorwaarden](https://www.belastingdienst.nl/wps/wcm/connect/nl/btw/content/kor-voorwaarden)
- De cijfers voor 2027 blijven gebaseerd op de voorlopige aanslag voor inkomstenbelasting en heffingskortingen. De Zvw-regeling stelt voor 2027 5,02% en €82.543 vast. [Voorlopige aanslag 2027](https://www.belastingdienst.nl/wps/wcm/connect/nl/voorlopige-aanslag/content/voorlopige-aanslag-tarieven-en-heffingskortingen) · [Staatscourant 2026, 39593](https://zoek.officielebekendmakingen.nl/stcrt-2026-39593.html)
- De €900 zelfstandigenaftrek volgt uit het wettelijke afbouwpad. Op 12 december waren de stemmingen over de voorstellen voor lagere starters- en meewerkaftrek voorzien voor 15 december. De rekenparameters zijn daarom ongewijzigd. Controleer de wetsstatus opnieuw vóór publicatie. [Staatsblad 2022, 532](https://zoek.officielebekendmakingen.nl/stb-2022-532.html) · [Eerste Kamer 37.022](https://www.eerstekamer.nl/wetsvoorstel/37022_belastingplan_2027) · [Eerste Kamer 37.024](https://www.eerstekamer.nl/wetsvoorstel/37024_wet_fiscale_stimulering)
- De uitleg over jaaropgaaf, urencriterium, zakelijke kosten en tariefplanning is getoetst aan de gelinkte pagina’s van Belastingdienst en KVK. De 33 unieke gecontroleerde bron-URL’s van Belastingdienst, KVK, Rijksoverheid, Eerste Kamer en Officiële bekendmakingen gaven HTTP 200. [Jaaropgaaf](https://www.belastingdienst.nl/wps/wcm/connect/nl/jongeren/content/wat-staat-er-in-een-jaaropgaaf) · [Urencriterium](https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/winst/inkomstenbelasting/inkomstenbelasting_voor_ondernemers/voorwaarden_urencriterium) · [KVK over zzp en loondienst](https://www.kvk.nl/geldzaken/als-zzper-in-loondienst-waar-let-je-op/)

### Tests vóór publicatie

- Lokaal met Chromium en Playwright zijn alle vijf calculators getest. In twaalf btw-gevallen zijn beide richtingen, alle drie tarieven, afronding, lege en ongeldige invoer en grenswaarden gecontroleerd. De overige vier tools gaven bij standaardinvoer en wijzigingen dezelfde resultaten als de productiebron `3a88ede`.
- Beide downloadknoppen zijn in Chromium doorlopen. Ze leverden dezelfde ongewijzigde PDF van twee pagina’s op. De drie WebP-voorbeelden waren leesbaar.
- Alle 18 pagina’s slaagden bij 320 pixels voor horizontale weergave, één H1 en één passende canonical, unieke titels en beschrijvingen en geldige interne links en ankers. De calculators en planner zijn ook bij 375 en 1.280 pixels gecontroleerd. Er waren geen JavaScript-paginafouten.
- De html van de vier aangepaste landingspagina’s nam na gzip met 27 tot 312 bytes per pagina toe. Er kwamen geen scripts, fonts, afbeeldingen of andere netwerkverzoeken bij.

De mobiele laboratoriummeting gebruikte Chromium bij 375 pixels, 4× CPU-vertraging, 150 ms netwerkvertraging en 1,6 Mbit/s downloadsnelheid. De onderstaande Largest Contentful Paint is de mediaan van drie metingen per versie op een lokale server. Deze cijfers zijn geen veldmetingen van Core Web Vitals.

| Pagina | Productiebron | Voorbereide versie |
| --- | ---: | ---: |
| Homepage | 604 ms | 496 ms |
| Btw-calculator | 540 ms | 620 ms |
| Uurtariefcalculator | 588 ms | 504 ms |
| Loondienst en zzp | 432 ms | 504 ms |

De live sitemap en het gratis PDF-bestand kwamen byte voor byte overeen met de lokale versies. De drie gecontroleerde domeinvarianten gebruikten HTTP 301.

## 16 december 2026 · Box 3-kennisbank voor beoordeling

De lokale branch `ontwikkeling/box3-kennisbank` is gebaseerd op productiecommit `367288d`, zoals bevestigd door de laatste geslaagde GitHub Pages-build. PR #1 stond open als concept. Deze ronde is lokaal voorbereid.

### Gecontroleerde wetsstatus

De Eerste Kamer heeft wetsvoorstel 36.748 en novelle 37.053 op 15 december 2026 aanvaard. Artikel IX van 36.748 laat het tijdstip van inwerkingtreding vaststellen bij koninklijk besluit. De Rijksoverheid noemt 1 januari 2029 als geplande start. Op de controledatum is in de geraadpleegde officiële dossiers geen afkondiging of inwerkingtredingsbesluit aangetroffen. De artikelen vermelden daarom de parlementaire aanvaarding en de geplande start afzonderlijk. [Eerste Kamer 36.748](https://www.eerstekamer.nl/wetsvoorstel/36748_wet_werkelijk_rendement_box) · [Eerste Kamer 37.053](https://www.eerstekamer.nl/wetsvoorstel/37053_novelle_uitbreiding) · [Aangenomen wetstekst](https://apiback.eerstekamer.nl/9370000/1/j9vvkfvj6b325az/vmvchpru6mt6)

De uitleg behandelt de tegenbewijsregeling voor eerdere jaren, de beginwaarden bij overgang en de door de Rijksoverheid beschreven eerstejaarsregeling voor bepaalde bezittingen. De nieuwspagina van de Rijksoverheid loopt bij de stemstatus achter op de dossiers van de Eerste Kamer. De stemstatus volgt daarom de Eerste Kamer. [Wet tegenbewijsregeling](https://zoek.officielebekendmakingen.nl/stb-2025-195.html) · [Aangenomen novelle](https://apiback.eerstekamer.nl/9370000/1/j9vvkfvj6b325az/vn2qnf86qfyx) · [Rijksoverheid over het nieuwe stelsel](https://www.rijksoverheid.nl/themas/werk/inkomstenbelasting/plannen-werkelijk-rendement-box-3)

### Impact op bestaande onderdelen

- De netto-, uurtarief- en jaarvergelijkingscalculator ramen ondernemingswinst, inkomstenbelasting in box 1 en Zvw voor 2026 of 2027. De combinatiecalculator neemt ook loon of resultaat uit overig werk mee. De btw-calculator rekent factuurbedragen om. De nieuwe box 3-wet verandert de gebruikte invoer en berekeningen niet.
- De plannerpagina en het gratis PDF-maand- en kwartaalblad gaan over omzet, kosten, uren, btw en belastingreserves voor 2027. De bestanden in de repository bevatten geen berekening van privévermogen of box 3-rendement. De bestaande belastingpagina’s bevatten geen door de box 3-wet achterhaalde uitleg.
- De gerichte controle bevestigt dat de vijf calculatorpagina’s, de JavaScript-rekenkern, de plannerpagina en downloadbestanden identiek zijn aan de productiecommit.

### Gewijzigde bestanden en testresultaten

| Bestand | Wijziging |
| --- | --- |
| `box-3-zzp-2029.html` | Nieuw artikel over invoering, tegenbewijs, overgang en zakelijk tegenover privévermogen. |
| `zakelijk-of-prive-sparen-zzp.html` | Nieuw artikel over zakelijke buffers, spaarrente en privéonttrekkingen. |
| `kennisbank.html` | Beide artikelen bereikbaar onder Sparen en vermogen. |
| `belasting-reserveren-zzp.html` | Contextuele link naar de uitleg over zakelijke buffers en privéspaargeld. |
| `sitemap.xml` | Twee canonieke artikel-URL’s toegevoegd. |
| `PROJECT_STATUS.md` | Wetsstatus, impactcontrole en tests vastgelegd. |

De Chromium-controle slaagde voor alle 20 sitemap-URL’s op 320 pixels. Iedere pagina heeft één passende canonical, één H1 en unieke titel en beschrijving. Interne links en ankers zijn geldig. Voor de twee nieuwe artikelen zijn ook 375 en 1.280 pixels en doorklikken vanuit de kennisbank getest. De browser meldde geen JavaScript-paginafouten. `git diff --check` slaagde.

### Eindcontrole en publicatie

De eindcontrole bevestigde dat 1 januari 2029 de geplande start is en dat artikel IX een koninklijk besluit vereist voor de formele ingangsdatum. Alle tien officiële bronlinks waren bereikbaar. De voorbeelden onderscheiden rente op ondernemingsvermogen in box 1 van privéspaargeld in box 3. De eindcontrole gaf geen aanleiding voor tekstwijzigingen aan de artikelen uit `8ef4e33`. De box 3-uitbreiding is vrijgegeven voor GitHub Pages vanaf `main`.

- <https://uurtariefrekenen.nl/box-3-zzp-2029.html>
- <https://uurtariefrekenen.nl/zakelijk-of-prive-sparen-zzp.html>
