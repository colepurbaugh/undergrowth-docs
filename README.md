# Undergrowth

Undergrowth watches and runs the things in a project, whatever the project is:
a greenhouse, a home, a workshop, a pool, a lab or a fleet of boats. It reads
sensors, switches equipment, raises an alarm when something goes wrong, and
writes down every reading, command and decision, with when and why. It runs on
computers you may already own, like an old phone or a laptop, with no central
server and no maker's cloud.

## Three ideas for looking after anything

Homes, boats, gardens and labs are all made of the same three things. Learn
them once, and you can watch and control any of them.

### Node: one thing

A phone, a laptop, a light. Even a rock your boat has to avoid.

<picture>
  <source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="images/three-ideas-node-dark.png">
  <source media="(prefers-reduced-motion: reduce)" srcset="images/three-ideas-node.png">
  <source media="(prefers-color-scheme: dark)" srcset="images/three-ideas-node-dark.gif">
  <img src="images/three-ideas-node.gif" width="344" alt="Four separate nodes, a phone, a laptop, a light and a rock, each lighting up in turn">
</picture>

### Cluster: things that belong together

A bedroom is its heater, thermometer and window. A boat is its GPS, motor and
radio.

<picture>
  <source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="images/three-ideas-cluster-dark.png">
  <source media="(prefers-reduced-motion: reduce)" srcset="images/three-ideas-cluster.png">
  <source media="(prefers-color-scheme: dark)" srcset="images/three-ideas-cluster-dark.gif">
  <img src="images/three-ideas-cluster.gif" width="344" alt="A heater, a thermometer and a window move together and become a cluster called Bedroom">
</picture>

### Mission: a job for them, once or over and over

Over and over: when the bedroom drops below 62 °F, turn the heater on. Once:
bring the boat home.

<picture>
  <source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="images/three-ideas-mission-dark.png">
  <source media="(prefers-reduced-motion: reduce)" srcset="images/three-ideas-mission.png">
  <source media="(prefers-color-scheme: dark)" srcset="images/three-ideas-mission-dark.gif">
  <img src="images/three-ideas-mission.gif" width="344" alt="The mission Keep the bedroom warm: the thermometer drops to 61 °F, below 62 °F, and the heater is on until the bedroom is back to 62 °F">
</picture>

### A node can become a cluster, and a cluster can be part of another cluster

<picture>
  <source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="images/three-ideas-grow-dark.png">
  <source media="(prefers-reduced-motion: reduce)" srcset="images/three-ideas-grow.png">
  <source media="(prefers-color-scheme: dark)" srcset="images/three-ideas-grow-dark.gif">
  <img src="images/three-ideas-grow.gif" width="344" alt="A phone on its own. A cable and a battery pack join it in a cluster called Charging. Stepping back, the Charging cluster is one thing on a desk, beside a laptop and a lamp.">
</picture>

1. A phone is one node.
2. Plug it into a battery pack. Phone, cable and battery are now a cluster.
3. Step back. The charging kit is one thing in a bigger cluster, the desk, beside a laptop and a lamp.

**Node or cluster?** Ask what you'd replace if it broke. If a phone's camera
breaks, you replace the phone, so the phone is one node. If the cable breaks,
you replace only the cable, so the cable is a node of its own.

### Some clusters are locked

A locked cluster only trusts what has been let in, and can give each member
different rights.

<picture>
  <source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="images/three-ideas-lock-home-dark.png">
  <source media="(prefers-reduced-motion: reduce)" srcset="images/three-ideas-lock-home.png">
  <source media="(prefers-color-scheme: dark)" srcset="images/three-ideas-lock-home-dark.gif">
  <img src="images/three-ideas-lock-home.gif" width="384" alt="A locked cluster called Home. Your phone and the laptop can change anything, and a guest's phone can only look. An unknown phone bounces off it.">
</picture>
<picture>
  <source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="images/three-ideas-lock-rescue-dark.png">
  <source media="(prefers-reduced-motion: reduce)" srcset="images/three-ideas-lock-rescue.png">
  <source media="(prefers-color-scheme: dark)" srcset="images/three-ideas-lock-rescue-dark.gif">
  <img src="images/three-ideas-lock-rescue.gif" width="384" alt="Farm A and Farm B are locked clusters that share everything inside. A red locked cluster called Rescue forms around one boat from each, and the boats share only their position.">
</picture>

Each member has its own rights, and a phone that hasn't been let in gets
nothing. One thing can also be in more than one locked cluster. Two rival boats
can join a rescue and share where they are, and nothing else.

*In Undergrowth, locking a cluster is called turning on **authentication**, and
it works today: see
[Let them trust each other](learn/setup-greenhouse.md#4-let-them-trust-each-other).
For now, every member of a locked cluster can see and change everything in it.
Different rights for different members are planned. A guest's phone can already
be let in to look only, in its web browser: see
[Letting a screen in](dashboard/sharing.md#letting-a-screen-in).*

### Why it helps

Most gadgets come with their own app, and none of them show how everything fits
together. With nodes, clusters and missions, you decide what goes with what.
Every part, and the whole, then gets the same kind of oversight.

- **Inexpensive.** It runs on things you already own, like an old phone or a
  laptop.
- **Universal.** The same three ideas fit a house, a boat, a greenhouse or an
  oyster farm.
- **Readable by anyone.** Every reading, change and decision is written down in
  plain words, with when and why.

<picture>
  <source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="images/three-ideas-log-dark.png">
  <source media="(prefers-reduced-motion: reduce)" srcset="images/three-ideas-log.png">
  <source media="(prefers-color-scheme: dark)" srcset="images/three-ideas-log-dark.gif">
  <img src="images/three-ideas-log.gif" width="344" alt="An example log, newest entry on top. 7:02 PM, Heater on, Keep the bedroom warm: bedroom 61 °F, below 62 °F. 7:38 PM, Heater off: bedroom back to 62 °F. 9:15 PM, Set by hand: bedroom set to 55 °F, as a test. 9:15 PM, Heater on: 55 °F, set by hand. 9:20 PM, Back to real readings. 10:05 PM, Alert: the window sensor went quiet. 10:07 PM, Alert seen.">
</picture>

## A few kinds of project

The same pieces fit very different jobs:

- **A greenhouse:** a thermometer in each grow room, lights and fans on relays,
  and a tablet as the screen people look at. See
  [Setting up a greenhouse](learn/setup-greenhouse.md).
- **A pool or a holding tank:** a floating thermometer, and a heater on a plug
  that Undergrowth switches when the water gets cold.
- **A home or a workshop:** a heater kept to a temperature, a light on a
  schedule, and an alert when a sensor goes quiet.
- **A fleet of boats:** a GPS and a tilt sensor on each boat, a map that
  advises the way around hazards, and an alarm if one tips over. See
  [On the water](#on-the-water) below.

None of it needs a map. Undergrowth opens on its list of
[nodes](dashboard/nodes.md), and things with a place also show on the [map](dashboard/map.md).

## Getting Undergrowth

It's free to download, and needs no account. Each computer keeps its own
records, and computers you introduce to each other share them.

To look around first, the [live demo](https://colepurbaugh.github.io/undergrowth-demo/)
runs Undergrowth in your browser, with a greenhouse of made-up gear to set up.

| On | How |
|---|---|
| A Linux computer (Ubuntu, Mint) | [Installing on Linux](install/install-on-linux.md): paste one line |
| A Windows computer | [Installing on Windows](install/install-on-windows.md): paste one line |
| An Android phone or tablet | [Installing on Android](install/install-on-android.md): download the app |
| A Raspberry Pi | [Installing on a Raspberry Pi](install/install-on-raspberry-pi.md): write the card, set it up from a phone |

New versions come from your other Undergrowth computers, or from the internet,
and are installed with one button: see [Updates](install/updates.md).

Then [Getting started](learn/getting-started.md) is a first look around.

## The guide

The guide is in three folders: [learn](learn), [dashboard](dashboard) and
[install](install).

### Learn how it works

| Page | What it covers |
|---|---|
| [Getting started](learn/getting-started.md) | A first look around |
| [Fundamental logic](learn/fundamental-logic.md) | The rules every feature has to fit: nodes, clusters, missions with priorities, commands, displays |
| [Walkthroughs](learn/walkthroughs.md) | Building a boat and a crab tank from scratch, step by step |
| [Setting up a greenhouse](learn/setup-greenhouse.md) | For installers: a Linux computer, two Bluetooth thermometers in two grow rooms, a Bluetooth plug, alerts, and an Android tablet as the screen |

### The dashboard, page by page

The top bar has **Nodes**, **Clusters** and **Missions**, then the other pages
(under **More** on a narrow screen). One page here for each:

| Page | What it covers |
|---|---|
| [Nodes](dashboard/nodes.md) | What a node is and why everything starts as one; adding devices, values, displays and the editor; other Undergrowth computers |
| [Clusters](dashboard/clusters.md) | Groups of things: rooms, tank houses, boats and routes; displays that open inside each other; taking a boat in tow |
| [Missions](dashboard/missions.md) | Triggers, actions and priority: switching things, putting them back, alerts, missions on more than one computer, and advising a boat |
| [Map](dashboard/map.md) | The map and its symbols, live weather, wind and tide, map styles and the nautical chart |
| [Scenarios](dashboard/scenarios.md) | Small ready-made examples to try, apart from your real records |
| [Logs](dashboard/logs.md) | The record of everything that happened, and how to read it |
| [Data](dashboard/data.md) | How much room Undergrowth takes, choosing what to store, archiving old data, and the software version and updates |
| [Reports](dashboard/reports.md) | Live Letter pages built from tiles (figures, graphs in bands of colour with alerts laid over them, tables, logs, outages, sudden changes), printed in colour or black and white |
| [Sharing between computers](dashboard/sharing.md) | Each computer's own records, read-only copies, letting a phone's browser in as a screen, and a Pi with its phone and ESP32 boards |
| [Radios and connections](dashboard/radios-and-connections.md) | Which radios can reach each other, and which are connected |
| [Manual override](dashboard/manual-override.md) | Setting a position or reading by hand to test things |

### Installing and keeping it current

| Page | What it covers |
|---|---|
| [Installing on Linux](install/install-on-linux.md) | Paste one line; it starts with the computer |
| [Installing on Windows](install/install-on-windows.md) | Paste one line, then double-click its icon |
| [Installing on a Raspberry Pi](install/install-on-raspberry-pi.md) | Write the card, set it up from a phone; the Pi needs no internet |
| [Installing on Android](install/install-on-android.md) | Download the app |
| [Updates](install/updates.md) | How a new version reaches each computer, Update and Undo, and why only signed versions are taken |
| [Hardware compatibility](install/hardware-compatibility.md) | Which computers, phones, boards, sensors, plugs and relays Undergrowth runs on or works with, and how far each has been tried |
| [Undergrowth versions](install/undergrowth-versions.md) | Undergrowth, Undergrowth Lite and Undergrowth Micro; the current version and what each one added |

## On the water

Undergrowth was first tried on an oyster farm, with boats, baskets and holding
tanks, so it has a few things only a project on the water needs. Many of the
pictures in this guide come from its built-in scenario *The whole farm*, not
from real records.

![The Undergrowth map, with the farm's boats, baskets and tanks](images/overview.png)

The map can be NOAA's nautical chart, with depth soundings, channels, buoys and
lights. Boats, routes, keep-outs and mission paths sit on top of it. Here, in
*The whole farm*, the boats are working the channel out from the home dock:

![The farm on the nautical chart](images/chart-farm.png)

Closer in, Big Toot's planned path (gold) follows the channel waypoints past
the old piling, and the dock's Wi-Fi beam and LoRa link reach out to it:

![Big Toot leaving the dock on the nautical chart](images/chart-channel.png)

Charts are shown for reference only, not for navigation. See
[map styles](dashboard/map.md#map-styles) for the satellite and topographic maps too, and
[advising a vessel](dashboard/missions.md#advising-a-vessel) for how a mission suggests
the way around keep-outs.

## Not built yet

- Different rights for different members of a locked cluster. Today every
  member can change everything.
- Updating the Android app and ESP32 boards from the Data page. They're
  updated by hand for now.
- Boats steering themselves. Missions give advice and a person still drives.
- A single button for taking a boat in tow. Today it takes
  [two edits](dashboard/clusters.md#taking-a-boat-in-tow).

---

*Undergrowth's code is not public; its releases are, at
[undergrowth-releases](https://github.com/colepurbaugh/undergrowth-releases/releases).
Pictures show a built-in scenario, not live data.*
