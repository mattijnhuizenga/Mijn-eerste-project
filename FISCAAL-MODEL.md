# Fiscaal rekenmodel voor zzp’ers

Modelversie 1. Fiscale bronnen gecontroleerd op **30 november 2026**. Het model raamt een kalenderjaar voor een in Nederland belastingplichtige en sociaal verzekerde IB-ondernemer die het hele jaar onder de AOW-leeftijd is. De enige inkomstenbron is gewone winst uit onderneming. Geldbedragen luiden in euro’s. Een percentage staat in de parameterexport als fractie.

## Welke gegevens gebruikt 2027?

| Onderdeel | 2026 | 2027 op de controledatum | Grondslag |
| --- | --- | --- | --- |
| Box 1 inclusief premie volksverzekeringen | 35,75%, 37,56%, 49,50% met grenzen € 38.883 en € 78.426 | 35,84%, 38,02%, 49,50% met grenzen € 39.337 en € 80.819 | [Belastingdienst 2026][box] en [voorlopige aanslag 2027][va] |
| Algemene heffingskorting | Maximaal € 3.115, afbouw vanaf € 29.736 met 6,398% | Maximaal € 3.164, afbouw vanaf € 30.910 met 6,340%, voorlopige aanslag | [Tabel 2026][ahk] en [tabel 2027][va] |
| Arbeidskorting | Vier op- en afbouwtrajecten, vervolgens nihil | Voorlopige tabel met andere grenzen en basisbedragen | [Tabel 2026][ak] en [tabel 2027][va] |
| Zvw, eigen bijdrage ondernemer | 4,85% over maximaal € 79.409 | **Vastgesteld**, 5,02% over maximaal € 82.543 | [Belastingdienst][zvw] en [Staatscourant][regeling] |
| Zelfstandigenaftrek | € 1.200 | **Vastgesteld**, € 900 | [Belastingdienst][za] en [Staatsblad 2022, 532, artikel V][wetza] |
| Startersaftrek | € 2.123 | Basis € 2.123. Het wetsvoorstel verlaagt dit naar € 10 | [Belastingdienst][za] en [Kamerstuk 37 022 A, artikel I, onderdeel G][starter27] |
| Meewerkaftrek vanaf 525 / 875 / 1.225 / 1.750 partneruren | 1,25% / 2% / 3% / 4% | Basis gelijk aan 2026. Voorgesteld 0,32% / 0,50% / 0,75% / 1% | [Belastingdienst][partner] en [Kamerstuk 37 024 A, artikel I, onderdeel B][partner27] |
| MKB-winstvrijstelling | 12,7% | 12,7% volgens geldend recht | [Belastingdienst][mkb] en [Wet IB 2001, artikel 3.79a][ibwet] |
| Maximaal aftrektarief | 37,56% | Raming op basis van de tweede schijf uit de voorlopige aanslag, 38,02% | [Tariefsaanpassing][cap], [Wet IB 2001, artikel 2.10][ibwet] en [voorlopige aanslag][va] |

De basisraming 2027 combineert de vastgestelde ondernemersregels en Zvw met de IB-tabellen voor de voorlopige aanslag. Het voorstel-scenario verandert uitsluitend de starters- en meewerkaftrek. De website biedt beide keuzes aan en opent de vergelijking met het voorstel om het eerder getoonde scenario herkenbaar te houden. Bij direct gebruik van het model is `proposal` standaard `false`. Het [pakket van de Rijksoverheid][rijk], de [behandeling in de Eerste Kamer][ek] en het [overzicht voor ondernemers van KVK][kvk] geven de beleidscontext. Voor de berekening zijn de onderliggende wettekst, regeling en tabellen gebruikt.

Het civiele rechtsvermoeden van een arbeidsovereenkomst treedt op 31 december 2026 in werking. De tariefpagina gebruikt € 39 uitsluitend als indicatie voor de waarschuwing. Het toepasselijke bedrag volgt uit een ministeriële regeling, met indexering. De wet beschrijft bij wie de bewijslast ligt. Deze informatie heeft geen invloed op de belastinguitkomst. [Wet rechtsvermoeden][rechtswet] en [inwerkingtreding][rechtsbesluit].

## Van omzet naar netto inkomen

1. Declarabele jaaruren zijn uren per week maal werkweken. Omzet exclusief btw is uurtarief maal declarabele jaaruren. De fiscale winst vóór aftrek (`profit`, hieronder **W**) is deze omzet verminderd met zakelijke kosten.
2. Bij het gewone urencriterium tellen zowel declarabele als aantoonbare andere ondernemersuren mee. De eis is ten minste 1.225 uur per kalenderjaar en doorgaans meer uren in de onderneming dan in overige werkzaamheden. De tweede eis vervalt als de ondernemer in ten minste één van de vijf voorafgaande kalenderjaren geen ondernemer was. `hoursCriterion` rekent dit met expliciete uren uit. Op de site bevestigt de bezoeker zelf de uitkomst. De jaargrens wordt bij een korte bedrijfsperiode niet naar rato verlaagd. Bijzondere regels zoals de toerekening tijdens zwangerschap en het verlaagde criterium bij arbeidsongeschiktheid worden niet automatisch vastgesteld. [Voorwaarden urencriterium][uren].
3. Bij recht op zelfstandigenaftrek is de aftrek de kleinste van de jaarwaarde en de positieve winst. Een gerechtigde starter krijgt de volledige zelfstandigenaftrek plus startersaftrek, ook als daardoor een verlies ontstaat. De bezoeker bevestigt het recht op startersaftrek. Daarvoor zijn onder meer de ondernemersstatus in de vijf voorgaande jaren en hoogstens twee eerdere toepassingen van zelfstandigenaftrek in die periode van belang. [Voorwaarden zelfstandigenaftrek en startersaftrek][za].
4. Bij recht op meewerkaftrek, een fiscale partner, voldoende meegewerkte uren en een arbeidsbeloning lager dan € 5.000 geldt het percentage uit de urentabel maal de positieve gewone winst vóór ondernemersaftrek. De ondergrenzen zijn inclusief. Kies op de website ‘geen recht’ wanneer de beloning € 5.000 of meer is. Voer bij een lagere beloning winst in vóór aftrek van die beloning. Het model doet geen berekening voor de partner zelf. [Meewerkaftrek en uitzonderlijke winstbestanddelen][partner].
5. Noem de som van deze drie aftrekposten **D**. De vrijstelling **M** is `(W − D) × 0,127`, ook bij verlies. Belastbare winst **B** is `W − D − M`. Bij uitsluitend ondernemingswinst is deze gelijk aan het box 1-inkomen en het verzamelinkomen. [MKB-winstvrijstelling][mkb].
6. Verdeel `max(0, B)` over de drie box 1-schijven. Het bedrag per schijf is het deel van de grondslag in die schijf maal het schijftarief. Voor de tariefcorrectie is het aan de hoogste schijf toe te rekenen deel `min(max(0, D + M), max(0, W − bovengrensSchijf2))`. Vermenigvuldig dat deel met `toptarief − maximaalAftrektarief`. Tel deze correctie bij de schijvenbelasting. Zo kan er ook een gedeeltelijke correctie zijn wanneer de uiteindelijke belastbare winst onder de hoogste schijf valt. [Box 1][box] en [aftrek bij hoog inkomen][cap].
7. Algemene heffingskorting volgt uit het verzamelinkomen. Trek de jaarlijkse afbouw over het deel boven de aanvangsgrens af van het maximumbedrag, met nul als minimum en nul boven de eindgrens. Voor de arbeidskorting telt de winst vóór ondernemersaftrek en MKB-vrijstelling. Neem per arbeidsinkomenstraject `basisbedrag + (arbeidsinkomen − ondergrens) × helling`, met minimaal nul. De parameter `fromBoundary` bepaalt overeenkomstig de gepubliceerde jaartabel of de nieuwe rij al op de grens begint. Verreken hoogstens de verschuldigde IB/premie. [Arbeidsinkomen][arbeid], [algemene heffingskorting][ahk], [arbeidskorting][ak] en [voorlopige aanslag][va].
8. De eigen Zvw-bijdrage is `min(max(0, B), maximumBijdrageInkomen) × bijdragepercentage`. Zij staat los van de heffingskortingen. Netto per jaar is `W − IB/premie na kortingen − Zvw`. Netto per maand is dit bedrag gedeeld door twaalf. De omzetbalk verdeelt de omzet over netto inkomen, kosten en IB inclusief Zvw. Een eventueel tekort verschijnt in euro’s. [Zorgverzekeringswet, artikel 43][zvwwet] en [bijdragepercentages][zvw].

### Arbeidskorting in de planner

| Jaar | Inkomensgrenzen voor opvolgende rijen | Basisbedragen vanaf elke rij, inclusief de eerste | Hellingen |
| --- | --- | --- | --- |
| 2026 | € 11.965 / € 25.845 / € 45.592 / € 132.920 | € 0 / € 996 / € 5.300 / € 5.685 / € 0 | 8,324% / 31,009% / 1,950% / −6,510% / 0% |
| 2027, voorlopige aanslag | € 12.438 / € 26.865 / € 47.784 / € 136.740 | € 0 / € 1.029 / € 5.400 / € 5.791 / € 0 | 8,273% / 30,297% / 1,869% / −6,510% / 0% |

### Benodigd uurtarief en jaarvergelijking

Het doel is het laagste uurtarief in hele centen waarbij de voorwaartse berekening voldoende netto inkomen geeft. De zoekfunctie gebruikt dezelfde jaartabel, kortingen, kosten en Zvw als de nettocalculator. Zij behandelt de grenzen van de arbeidskorting afzonderlijk vanwege de afgeronde basisbedragen. De benodigde jaaromzet en winst zijn gebaseerd op dit factureerbare tarief. Het model rondt tussenbedragen niet af.

De vergelijker kan uitsluitend de ondernemersaftrek wijzigen en de schijven, kortingen en Zvw op 2026 houden. Bij de volledige jaarraming veranderen ook die jaarparameters. Het verschil is `lasten2027 − lasten2026` bij dezelfde winst. Voor compensatie zoekt het model hoeveel extra omzet bij constante uren en kosten nodig is om opnieuw het netto jaarinkomen van 2026 te bereiken. Bij lagere lasten is de benodigde verhoging nul.

### Btw en overige grenzen

De factuurprijs is `bedragExclusief × (1 + btwFractie)`. De categorieën zijn algemeen, verlaagd, nultarief en vrijgesteld. Bij 0% kan recht op aftrek van voorbelasting bestaan. Bij vrijgestelde prestaties is de daaraan toerekenbare voorbelasting normaal onderdeel van de kosten. Vul kosten in inclusief het niet-terugvorderbare gedeelte. De tool selecteert de btw-behandeling niet automatisch op basis van de branche. Gemengde omzet, KOR-keuzes, btw-verlegging en een btw-aangifte vergen aanvullende gegevens. [Belastingdienst, btw-tarieven en vrijstellingen][btw].

Het model bevat geen loon of uitkering, box 2 of 3, eigen woning, persoonlijke aftrek, aanvullende kortingen, pensioeninleg, investeringsaftrek, bijzondere winst bij staking of medegerechtigdheid. Bij meerdere inkomens kan ook de beschikbare Zvw-grens veranderen. Verlies en niet-gerealiseerde zelfstandigenaftrek worden in het rekenjaar getoond via de grondslagen. Er wordt geen verrekening met andere jaren of een fiscale partner uitgevoerd. Een particuliere zorgpremie, buffer voor ziekte of pensioen en privé-uitgaven komen uit het berekende netto inkomen. De officiële aanslag kan daarnaast afwijken door wettelijke afronding op hele euro’s. We rekenen voor tariefplanning met onafgeronde bedragen en tonen valuta op twee decimalen.

## Hergebruik in digitale planners

De rekenkern leest uitsluitend getallen en booleans en retourneert benoemde velden. In Node laadt `require("./tax-engine.js")` de jaartabellen automatisch. In een browser worden beide scripts één keer in de volgorde uit de README geladen.

| Functie | Invoer | Belangrijkste uitvoer |
| --- | --- | --- |
| `hoursCriterion(year, businessHours, otherHours, newEntrepreneur)` | Alle ondernemersuren, uren buiten de onderneming en recht op uitzondering op de grotendeels-eis | Boolean |
| `annual(profit, options)` | Winst vóór aftrek, ook negatief | Aftrekposten, vrijstelling, belastbare winst, bruto IB, tariefcorrectie, kortingen, IB na korting, Zvw, netto jaar en maand |
| `fromRate(rate, annualHours, costs, options)` | Tarief exclusief btw, declarabele jaaruren, jaarkosten | Jaaromzet en alle jaaruitkomsten |
| `requiredRate(netMonth, annualHours, costs, options)` | Netto maanddoel, positieve declarabele jaaruren, jaarkosten | Minimumtarief in centstappen en de bijbehorende jaaruitkomsten |
| `compare(profit, hours, options, fullYear)` | Jaarwinst, positieve declarabele jaaruren, soort vergelijking | Beide jaarberekeningen, lastenverschil en tariefverhoging |
| `vat(amount, category)` | Bedrag exclusief btw, `standard`, `reduced`, `zero` of `exempt` | Categorie, btw-bedrag en inclusief bedrag |

`options` accepteert `year`, `eligible` (urencriterium), `starter` (recht op startersaftrek), `partnerHours`, `partnerPay` en `proposal`. Standaardwaarden zijn respectievelijk 2026, true, false, 0, 0 en false. `deductionYear` volgt normaal het belastingjaar en dient voor de vergelijking bij verder gelijkblijvende regels. Een onbekend jaar, ongeldige categorie, lege numerieke invoer of ongeldige schakelaar geeft een fout. Gebruik echte booleans en numerieke celwaarden bij het aansluiten van formulieren. Bewaar op elke planner de modelversie, controledatum, jaar en gekozen scenario.

**Excel en Google Sheets.** Importeer de parameter- of scenariotabel met scheidingsteken puntkomma en Nederlandse getalnotatie. Elke parameter heeft een jaar, pad, waarde en fiscale status. Een pad zoals `labour.2.1` verwijst naar de derde rij van de arbeidskorting en het tweede veld, het basisbedrag. Indices beginnen bij nul. Voor een rekensheet zijn bijvoorbeeld `NettoJaar = Winst - IBnaKortingen - Zvw` en `NettoMaand = NettoJaar / 12` rechtstreeks uit de benoemde kolommen af te leiden. Vergelijk een interactieve implementatie met de referentiegevallen hieronder.

**Interactieve PDF.** Gebruik dezelfde veldnamen voor winst, jaar, scenario en uitkomsten. Geef de ruwe numerieke invoer van een formulier aan de rekenkern in de generator of een geschikte JavaScript-runtime. Formatteer pas de uitkomstvelden. Gebruik de JSON-export als overdracht van de jaartabellen. Voor een formulier dat zelfstandig in een PDF-lezer herberekent is een adapter voor de ondersteunde PDF-JavaScript-versie nodig. Controleer die tegen dezelfde referentiegevallen. Er wordt in deze fase geen PDF-lezer of spreadsheetproduct opgeleverd.

```sh
node tools/export-planner.js json > parameters.json
node tools/export-planner.js parameters > parameters.csv
node tools/export-planner.js scenarios < scenarios.json > uitkomsten.csv
```

Een geldig `scenarios.json` voor de laatste opdracht is:

```json
[
  {"year": 2026, "profit": 107400},
  {"year": 2027, "profit": 60000, "eligible": true, "starter": true, "partnerHours": 525, "proposal": true}
]
```

| Controlegetal | 2026, eerste regel | 2027, tweede regel met voorstel |
| --- | ---: | ---: |
| Belastbare winst | € 92.712,60 | € 51.417,95 |
| IB/premie na kortingen | € 35.917,27 | € 11.832,03 |
| Zvw | € 3.851,34 | € 2.581,18 |
| Netto per maand | € 5.635,95 | € 3.798,90 |

Voor € 3.250 netto per maand bij 1.104 declarabele uren en € 3.500 kosten is in de basissituatie van 2026 € 46,10 per uur exclusief btw nodig. De voorwaartse test rekent ook één cent lager door om het minimum te bewaken.

## Bronnenregister

Alle links hierboven zijn op regeling of tabel gegroepeerd. Bij een volgende controle geldt de publicatiedatum van de regeling naast de datum van inwerkingtreding. De maand van een beleidsaankondiging kan verschillen van die van de gebruikte tabel voor de voorlopige aanslag.

[box]: https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/boxen_en_tarieven/box_1/box_1
[ahk]: https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/heffingskortingen/algemene_heffingskorting/tabel-algemene-heffingskorting-2026
[ak]: https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/heffingskortingen/arbeidskorting/tabel-arbeidskorting-2026
[arbeid]: https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/heffingskortingen/arbeidskorting/inkomen_uit_werk
[va]: https://www.belastingdienst.nl/wps/wcm/connect/nl/voorlopige-aanslag/content/voorlopige-aanslag-tarieven-en-heffingskortingen
[zvw]: https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/werk_en_inkomen/zorgverzekeringswet/veranderingen-bijdrage-zvw/percentages-zvw
[regeling]: https://zoek.officielebekendmakingen.nl/stcrt-2026-39593.html
[zvwwet]: https://wetten.overheid.nl/BWBR0018450/#Hoofdstuk5_Paragraaf5.2_Artikel43
[za]: https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/winst/inkomstenbelasting/veranderingen-inkomstenbelasting-2026/ondernemersaftrek-2026/zelfstandigenaftrek-2026
[wetza]: https://zoek.officielebekendmakingen.nl/stb-2022-532.html
[uren]: https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/winst/inkomstenbelasting/inkomstenbelasting_voor_ondernemers/voorwaarden_urencriterium
[partner]: https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/winst/inkomstenbelasting/inkomstenbelasting_voor_ondernemers/ondernemersaftrek/meewerkaftrek
[starter27]: https://zoek.officielebekendmakingen.nl/kst-1280688.pdf
[partner27]: https://apiback.eerstekamer.nl/9370000/1/j9vvkfvj6b325az/vn2qny2502uo
[mkb]: https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/winst/inkomstenbelasting/veranderingen-inkomstenbelasting-2026/mkb-winstvrijstelling-2026
[cap]: https://www.belastingdienst.nl/wps/wcm/connect/nl/aftrek-en-kortingen/content/afbouw-tarief-aftrekposten-bij-hoog-inkomen
[ibwet]: https://wetten.overheid.nl/BWBR0011353/
[btw]: https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/btw/btw_berekenen_aan_uw_klanten/btw_berekenen/btw_tarief/
[rijk]: https://www.rijksoverheid.nl/themas/belastingen-uitkeringen-en-toeslagen/belastingplan
[ek]: https://www.eerstekamer.nl/wetsvoorstel/37022_belastingplan_2027
[kvk]: https://www.kvk.nl/wetten-en-regels/plannen-voor-je-eenmanszaak-vof-maatschap-of-cv/
[rechtswet]: https://www.officielebekendmakingen.nl/stb-2026-158.html
[rechtsbesluit]: https://www.officielebekendmakingen.nl/stb-2026-207.html
