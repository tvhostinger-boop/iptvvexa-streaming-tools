# VEXA Streaming Tools

A small, bilingual open-source calculator for planning internet-video bandwidth and data usage. It runs locally in a browser, requires no account, and sends no calculation data to a server.

## Getting started / Démarrage

Run `python -m http.server 8000` in this directory and open `http://localhost:8000` in your browser. Use the language switch for Canadian French or English. No dependencies are required.

Lancez `python -m http.server 8000` dans ce dossier et ouvrez `http://localhost:8000`. Aucune dépendance à installer.

## Features / Fonctionnalités

- Estimate bandwidth for simultaneous screens with a configurable reserve.
- Estimate daily and billing-period data usage in decimal GB.
- Calculer le débit nécessaire et la consommation de données en Go décimaux.
- Source code in `calculator.mjs`; automated checks: `node --test calculator.test.mjs`.

## Documentation / Documentation

Read the [technical guide in English and French](docs/bandwidth-and-data.md) for formulas, assumptions and examples. Further reference: [IPTV VEXA](https://iptvvexa.ca/) and its bilingual internet-speed planning guides. This project is educational; it does not provide media streams or access credentials.

## License / Licence

MIT. See LICENSE.
