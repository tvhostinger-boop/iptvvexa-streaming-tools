# Planning bandwidth and data usage for internet video

A speed test measures network throughput, while a video bitrate describes how much data a video stream consumes per second. They are related but are not interchangeable: network capacity must accommodate other traffic and changes in video bitrate.

## Formula and worked example

For constant bitrate B in megabits per second, S simultaneous screens, H hours watched per screen each day, D days, and a planning reserve R (as a fraction):

- Planning capacity in Mbps = B × S × (1 + R).
- Daily video data in decimal GB = B × S × H × 0.45.
- Billing-period video data in decimal GB = daily data × D.

The conversion factor 0.45 comes from 3,600 seconds per hour divided by 8,000 megabits per decimal gigabyte. For two screens at 8 Mbps each, a 25% reserve gives 20 Mbps of estimated capacity. Three hours per screen daily uses about 21.6 GB per day, or 648 GB over 30 days.

The reserve does not change the estimated video data. Adaptive bitrate, pauses, different viewing schedules, network overhead and other traffic may change actual usage. Check actual usage with your internet provider, and test during household peak hours. A speed estimate cannot guarantee reliable playback. Use only services authorized to distribute the content you watch.

Further reference: [internet speed planning for video](https://iptvvexa.ca/iptv-internet-speed-calculator/).

# Planifier le débit Internet et la consommation vidéo

Un test de vitesse mesure le débit du réseau; le débit vidéo correspond à la quantité de données consommée par seconde. La capacité Internet doit aussi tenir compte des autres usages et des variations du débit vidéo.

## Formules et exemple

Pour un débit constant B en Mbit/s, S écrans simultanés, H heures de visionnement par écran par jour, D jours et une marge R (en fraction) :

- Capacité estimée = B × S × (1 + R) Mbit/s.
- Données vidéo quotidiennes = B × S × H × 0,45 Go.
- Données pour la période = données quotidiennes × D.

Le facteur 0,45 provient de 3 600 secondes par heure divisées par 8 000 mégabits par gigaoctet décimal. Deux écrans à 8 Mbit/s chacun, avec une marge de 25 %, donnent une capacité estimée de 20 Mbit/s. Trois heures par écran et par jour représentent environ 21,6 Go par jour, soit 648 Go en 30 jours.

La marge ne modifie pas l'estimation des données vidéo. Le débit adaptatif, les pauses, les horaires différents et les autres usages peuvent faire varier la consommation réelle. Consultez le suivi de votre fournisseur Internet et testez votre réseau aux heures de pointe. Le débit estimé ne garantit pas une lecture fluide. Utilisez uniquement des services autorisés à diffuser les contenus souhaités.

Pour aller plus loin : [calculateur de débit Internet](https://iptvvexa.ca/fr/calculateur-debit-internet-iptv/).
