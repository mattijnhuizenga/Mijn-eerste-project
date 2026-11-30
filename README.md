# UurtariefRekenen.nl

Drie Nederlandstalige calculators delen één fiscaal rekenmodel. Open `index.html`, `uurtarief-bepalen.html` of `zzp-belasting-2027.html` in een moderne browser. De pagina’s laden `tax-parameters.js` en daarna `tax-engine.js` uit dezelfde map. Alle persoonlijke invoer wordt lokaal verwerkt.

| Bestand | Functie |
| --- | --- |
| `index.html` | Netto inkomen uit uurtarief, declarabele uren en kosten, branchekeuze en btw op de factuur |
| `uurtarief-bepalen.html` | Laagste uurtarief in centen dat het netto maanddoel haalt |
| `zzp-belasting-2027.html` | Effect van aftrekposten of volledige jaarraming en compensatie per uur |
| `tax-parameters.js` | Jaartabellen, status van de parameters en fiscale controledatum |
| `tax-engine.js` | Rekenen zonder browser, bestandsopslag, netwerk of externe pakketten |
| `tools/export-planner.js` | Parameters voor planners en door het model berekende scenario’s |

De wettelijke uitgangspunten, beperkingen, formules en aansluiting op Excel, Google Sheets en PDF staan in de [modeldocumentatie](FISCAAL-MODEL.md).

## Lokaal testen

Met Node.js 22 of hoger voert `node --test tests/*.test.js` de reken- en exporttests uit. Met Python, het pakket Playwright en Chromium voert `python tests/browser.py` de integratietests uit. Die starten zelf een lokale HTTP-server. Als Chromium ontbreekt, installeert `python -m playwright install chromium` de bij Playwright horende browser.

## Jaaronderhoud

1. Controleer de actuele publicaties in het bronnenregister en de datum van inwerkingtreding.
2. Voeg het nieuwe jaar toe aan `tax-parameters.js`. Leg status, peildatum en bron per gewijzigd onderdeel vast. Promoveer een voorstel pas naar de basistabel wanneer de vastgestelde wet dit rechtvaardigt. Behoud bestaande jaren voor reproduceerbare planners.
3. Pas de toepasselijke jaarkeuzes, zichtbare toelichting, SEO-tekst en controledatum op de pagina’s aan. Controleer ook de zichtbare FAQ tegen de JSON-LD.
4. Voeg onafhankelijke referentiebedragen en tests aan beide kanten van elke gewijzigde grens toe. Voer beide testsuites uit en genereer de plannerexports opnieuw.
