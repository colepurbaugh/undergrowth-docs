# Getting started

[← Guide](../README.md)

Undergrowth watches and runs the things in a project: a greenhouse, a pool, a
workshop, a home, a fleet of boats. It reads sensors, switches equipment and
raises an alarm when something is wrong, and it writes down every decision,
command and reading with when and why.

Three words come up everywhere:

- A **node** is one thing: a thermometer, a heater plug, a grow light, a GPS.
- A **cluster** is a group. A grow room is a cluster of its thermometer,
  lights and fan, a boat is a cluster of its parts, and a tank house is a
  cluster of tanks.
- A **mission** is a goal, like "lights on from 6:00 to 18:00", "keep the
  heater on while the room is below 62 °F" or "take Big Toot to basket 4".
  Undergrowth keeps checking it against what is happening right now.

New to all of it?
[Three ideas](../README.md#three-ideas-for-looking-after-anything) shows them in
pictures.

## Setting it up

| On | Follow |
|---|---|
| A Linux computer (Ubuntu, Mint) | [Installing on Linux](../install/install-on-linux.md) |
| A Windows computer | [Installing on Windows](../install/install-on-windows.md) |
| An Android phone or tablet | [Installing on Android](../install/install-on-android.md) |
| A Raspberry Pi | [Installing on a Raspberry Pi](../install/install-on-raspberry-pi.md): write the card, set it up from a phone |

Each takes a few minutes and needs no account. Undergrowth then opens in the
browser on that computer, at **http://localhost:3001**.

## A first look around

The quickest way in is a built-in scenario: a small ready-made example with
records of its own, apart from your real ones.

1. Undergrowth opens on **Nodes**. To start with, it has one node: this
   computer.
2. Open **Scenarios** (under **More** on a narrow screen) and press **Start**
   on *Greenhouse bench*. You get a greenhouse with a Pi, a board with a light
   sensor, a thermometer, a grow light and a fan, and four missions. A yellow
   bar across the top shows you're in a scenario, with what to try under it.
3. Open **Missions**. *Lights on* or *Lights off* is in charge of the grow
   light, depending on the time of day, and *Overheat* is waiting.
4. Open **Nodes**, press **▸** beside *Bench AHT10*, and set its temperature
   by hand to 90 °F. Within a few seconds *Overheat* takes the light and the
   fan, and the **⚠ alerts** button turns red.
5. Open **Logs**. Every decision is there, with the reason: the temperature
   set by hand, *Overheat* taking over, and the alert.

For something bigger, *The whole farm* has boats, a route, keep-outs and 18
holding tanks on the map: see [Scenarios](../dashboard/scenarios.md).

When you're finished, press **Leave** on the yellow bar to go back to your own
records. The scenario stays where you left it until you start another one or
press **End it** on the Scenarios page. Nothing you did in it touched your real
records.

## Where next

- [The guide](../README.md) covers every feature, with pictures.
- [Nodes](../dashboard/nodes.md#adding-a-node) shows how to add your own devices.
- [Missions](../dashboard/missions.md) covers what a mission can watch and do.
- [Setting up a greenhouse](setup-greenhouse.md) sets up a real one, from the
  computer to the tablet people look at.
- [Sharing between computers](../dashboard/sharing.md) covers running Undergrowth on more
  than one computer, such as a Pi in each greenhouse or on each boat.
