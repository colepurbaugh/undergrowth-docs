# Map

[← Guide](../README.md) · [Nodes](nodes.md) · [Clusters](clusters.md) · [Missions](missions.md) · **Map** · [Scenarios](scenarios.md) · [Graphs](graphs.md) · [Logs](logs.md) · [Data](data.md) · [Reports](reports.md)

The map is under **Map** in the top bar. Everything with a position and **Show** ticked
under **Map** in its editor appears on it: a greenhouse, a pool, a boat, anything with a place. Here it
shows *The whole farm* scenario: ports, vessels, waypoints, keep-outs, baskets
and tank houses.

A project that sits in one building, or where nothing moves, doesn't need the
map at all: Undergrowth opens on the [Nodes](nodes.md) list, and everything works from it and the
[Clusters](clusters.md) list.

![The map](../images/overview.png)

## Conditions along the top

![Conditions bar](../images/conditions-bar.png)

The bar shows the conditions **at the centre of the map**. Pan the map and they
follow.

| Reading | Where it comes from |
|---|---|
| **Clock** | The time at the Undergrowth computer, with its time zone (*PST*). Clock times in missions use this zone. If your device is in another zone, hovering over the clock says so. |
| **Tide** | NOAA tide predictions for the nearest tide station, with the next high or low. |
| **Wind** | Speed and gusts in mph, with an arrow pointing the way the wind blows (a south wind points north). Hover for the direction it comes from and the speed in knots. Measured at the nearest NOAA station when there is one within 50 km, otherwise the National Weather Service forecast. |
| **Temp** | Same as wind: measured if possible, forecast if not. |
| **Sky** | National Weather Service hourly forecast. |

Each reading says whether it is a **prediction**, a **measurement** or a
**forecast**, and how old it is. Hover over a reading for the exact station and
times.

### The colours mean "how fresh"

Every value fades from **bright green** (just arrived) to **dull brown** (old).
A brown reading is still shown, but it's a sign not to trust it as much. If the
service cannot reach NOAA or the Weather Service, the bar says *Conditions
offline* and the last values keep fading.

## Map symbols

| Symbol | Meaning |
|---|---|
| <img src="../images/icon-vessel.png" height="70" alt="Vessel"> | A vessel. The arrow points the way it is heading. The small dashed circle is how far other vessels keep away. |
| <img src="../images/icon-mission-arrow.png" height="70" alt="Mission arrow"> | Mission advice. The gold circle shows which way the mission says to go, and the gold line is the planned path. |
| <img src="../images/icon-port.png" height="70" alt="Port"> | A port or dock. |
| <img src="../images/icon-waypoint.png" height="70" alt="Waypoint"> | A route waypoint. Routes are dashed blue lines between their waypoints. |
| <img src="../images/icon-keepout.png" height="70" alt="Keep-out"> | A keep-out, such as an old piling or a sandbar. Vessels steer around the red circle. |
| <img src="../images/icon-basket.png" height="70" alt="Basket"> | An oyster basket. Vessels that aren't collecting it keep a small distance. |
| <img src="../images/icon-tank-house.png" height="70" alt="Tank house"> | A tank house, holding a group of tanks. A pulsing ring means one of its tanks has an alert. |
| <img src="../images/icon-connections.png" height="70" alt="Radio connections"> | Radio connections. Solid is connected, dotted is in range but not connected, and the colour is the kind of radio. See [Radios and connections](radios-and-connections.md). |
| <img src="../images/hand-set-label.png" height="70" alt="Set by hand"> | ✋ Set by hand. An orange name with a hand means part of it is under [manual override](manual-override.md). |

## Map styles

The layers button under the zoom buttons switches the background map. Your
choice is remembered on each device.

| Style | Good for | Source |
|---|---|---|
| **Map** | Everyday use: roads, place names, shoreline. | OpenFreeMap (OpenStreetMap) |
| **Satellite** | Seeing beds, channels and mudflats as they look from the air. | USGS aerial imagery |
| **Nautical chart** | Depths, channel markers and navigation aids. | NOAA charts (not for navigation) |
| **Topographic** | Elevation contours and terrain around the shore. | USGS topo maps |

Markers, routes, keep-outs and mission paths stay on top whichever style is
chosen. The satellite and topographic maps cover the United States only and
become slightly blurry at the closest zoom levels.

<img src="../images/map-styles.png" width="560" alt="The whole farm on satellite imagery, with the map style menu open">

### The nautical chart

NOAA's chart shows depth soundings, channels, buoys and lights, with the farm
on top. Here Big Toot's planned path follows the channel waypoints past the old
piling, and the dock's radios reach out to it:

![Big Toot leaving the dock on the nautical chart](../images/chart-channel.png)

## Map buttons

<img src="../images/map-buttons.png" height="230" align="right" alt="The map buttons">

Under the zoom buttons, from the top:

- **Map style**: the menu above.
- **Routes**: show or hide every route, with its waypoints.
- **Connections**: show or hide radio connections and how far each radio
  reaches (see [Radios and connections](radios-and-connections.md)).
- **Wind**: show or hide wind barbs across the map (below).
- **Rain radar**: show or hide the latest rain radar (below).

A lit button means that layer is showing. Each device remembers its choices.

## Wind and rain radar

![Wind barbs and rain radar over the Washington coast during a storm](../images/map-wind-radar.png)

**Wind** draws a barb on an even grid across the map, from the National
Weather Service's forecast for the hour nearest now. Each barb follows the
marine and aviation standard:

- The staff points into the wind, the way it is coming from. A south wind's
  staff points south.
- Each long feather is 10 knots, a short one 5, and a filled flag 50. A
  circle on its own is calm.
- The colour is the strength in mph: blue under 8, then green, yellow from 16,
  orange from 25, red from 35, and magenta from 45.

Hover a barb for the speed and gusts in mph, the direction, and the hour the
forecast is for. Zoom in and the barbs get closer together. They fill in as
they arrive, and the box in the bottom corner says which hour they are for.

**Rain radar** lays NOAA's latest radar picture, from nowCOAST, over the map,
under your own markers and routes. The box in the corner says when it was
taken; it is updated every few minutes.

Both come through the Undergrowth computer, so a phone on its Wi-Fi gets them
as long as that computer has internet. If the connection drops, the last ones
stay on the map and the time in the corner turns yellow once they're old.

## Clicking things

- **Click** a marker to open its panel on the right: its details, its mission
  advice and its controls. What a panel holds is covered under
  [Nodes](nodes.md) and [Clusters](clusters.md).
- **Right-click** the map to add a node, a keep-out or a waypoint at that spot,
  or to copy the coordinates.
- **Right-click** a marker to edit or archive it.
- When markers sit on top of each other, a small list asks which one you meant.
- The ⧉ button next to any ID or coordinates copies it.

Archiving always asks first and lists anything that depends on the record, such
as a mission heading there:

![Archive confirmation](../images/archive-dialog.png)

Archived records disappear from the map but nothing is deleted; they can be
restored from the Nodes, Clusters or Logs pages.

Records copied from another computer show on the map like any other, but
their panel says which computer they came from, and they can't be dragged,
edited or archived here. See [Sharing between computers](sharing.md).
