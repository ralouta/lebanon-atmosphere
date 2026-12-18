# Lebanon atmosphere & events

[Open the app](https://ralouta.github.io/lebanon-atmosphere/) to compare Sentinel-5P atmospheric observations and archived report activity across Lebanon's 26 districts.

The site is a dated, read-only snapshot. The header gives the satellite cutoff; report totals are grouped by publication week and district. Zoomed out, an outlined diamond marks a district with protest reporting, not a gathering location. Zoom in past 1:300,000 to see report sites: positions are rounded to about 100 m, markers are sized by publication count, and yellow means at least one protest report. The public release contains no place names, headlines or individual reports, and does not update hourly.

The map's **Layers** list switches the 10 m wind (titled with its speed and hour) and the Beirut generator survey on and off. The **Generators** tab zooms to the Beirut Urban Lab survey of generator locations and service territories over the NO₂ cells; it is read live from the Urban Lab's public layers and shows no provider names or contacts. A survey point is not a measured emission, and the survey is about one satellite pixel across.

Generator locations cluster when zoomed out; zoom in past 1:300,000 to see individual points. The service territories remain separate.

The sparkles button in the map's lower-right corner, **Ask about the data**, answers questions about the snapshot as the controls show it. It needs an ArcGIS Online organization account with AI assistants enabled; sign in inside its panel. Your token stays in this browser tab for up to two hours and is never stored.

Select a district or publication week to compare it with the satellite record. Click a measured cell for its dates, units and processing stream. Blank cells have no valid measurement in the chosen window. Satellite columns do not measure ground-level exposure or establish the cause of an emission.

The **Evidence** tab compares the selected gas, district and dates with earlier years in the published snapshot. It notes provisional observations and insufficient data; district screening accounts for testing multiple districts. This is exploratory, not a causal or live analysis.

Methane covers every day from 2022. Clouds and bright winter surfaces often fail its quality screening, so many days, especially in winter, stay blank instead of being estimated.

Data attribution and method notes are in **Sources & interpretation**. This prototype is not field-validated.
