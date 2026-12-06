# Walkthroughs

[← Guide](../README.md)

Two jobs done from start to finish, with what Undergrowth decides at each step
and why. You can follow along in *The whole farm* scenario without touching
your real records. For ready-made examples that are already set up, see
[Scenarios](../dashboard/scenarios.md).

The examples are a boat and a crab tank, but the steps are the same for any
project. The tank's thermometer and heater plug could as well be a grow room's
or a pool's, and the boat could be anything with a GPS.

*The steps are written for Undergrowth 3.11. Some pictures still show the forms
as they looked before, with the same fields laid out differently.*

1. [A test vessel, a route, and a trip](#1-a-test-vessel-a-route-and-a-trip)
2. [A new crab tank](#2-a-new-crab-tank)

---

## 1. A test vessel, a route, and a trip

We build a small boat from nothing, lay out a route up the bay, send it to
oyster basket 2, and move it along by hand to watch the decisions change.

### Step 1: the GPS

Everything starts as a node. On the **Map**, right-click the water where the
boat is and choose **＋ Add Node Here**. The coordinates are filled in from
where you clicked.

- **Name:** Test Skiff GPS, with the GPS map icon · **Description:** GPS
- Under **Map**, untick **Show**: we will show the boat, not its parts.

<img src="../images/walkthrough-1-gps.png" width="420" alt="Adding the GPS node">

### Step 2: the vessel

A vessel is a cluster of parts. On **Clusters**, press **+ Add Cluster**:

- **Name:** Test Skiff, with the triangle map icon.
- **Description:** a small test boat, with the tag **vessel**.
- **Members:** *Test Skiff GPS*. The boat is now wherever its GPS is.

Then **Edit / Membership** on *Test Skiff*, and under **Map** set the
**keep-out distance** to 40 ft, so other vessels give it room.

<img src="../images/walkthrough-1-vessel.png" width="420" alt="Adding the vessel cluster">

> **Decision note:** the vessel has no coordinates of its own. If the GPS is
> replaced or moved, the vessel follows without being edited.

### Step 3: waypoints

Right-click three spots up the bay and choose **⌖ Add Waypoint Here** for each:
*Test WP 1*, *Test WP 2*, *Test WP 3*.

<img src="../images/walkthrough-1-waypoint.png" width="420" alt="Adding a waypoint">

### Step 4: the route

A route is a cluster of waypoints. **+ Add Cluster** again: name *Test Route*,
the tag **route**, and the three waypoints as members.

<img src="../images/walkthrough-1-route.png" width="420" alt="Making the route">

> **Decision note:** the order you add them in does not matter. Undergrowth
> joins waypoints with the shortest set of connections, so a line of waypoints
> becomes a channel and a branching set becomes a branching channel.

### Step 5: the mission

On **Missions**, press **+ New mission**:

1. **+ Add trigger → Always**.
2. **+ Add action → Guide a vessel**: the **Vessel** is *Test Skiff*, **Go to**
   *Oyster basket 2*, **Using route** *Test Route*.
3. Press **Create mission**.

<img src="../images/walkthrough-1-mission-form.png" alt="Starting the mission">

### Step 6: the trip

On the **Map**, click *Test Skiff*. Its [display](../dashboard/nodes.md#displays) already has a tile for
each value inside it, including *Position* from *Test Skiff GPS*.
Tick **Override** on that tile (this is [manual override](../dashboard/manual-override.md),
standing in for a real GPS), and move the boat along. Each time it moves, the plan is worked out again from where it is
now.

**At the start.** The route is worth joining, so the advice is to head for its
nearest waypoint:

> Head 004° toward Oyster basket 2 via route (3 waypoints), next "Test WP 1". 1.42 nm remaining.

![At the start](../images/walkthrough-1-trip-1-start.png)

**At waypoint 1.** That waypoint counts as reached, so the advice moves on to
the next one:

> Head 338° toward Oyster basket 2 via route (2 waypoints), next "Test WP 2". 1.12 nm remaining.

![At waypoint 1](../images/walkthrough-1-trip-2-waypoint-1.png)

**Past waypoint 2.** From here, going straight to the basket is shorter than
detouring to waypoint 3, so the route is left behind:

> Head 320° toward Oyster basket 2 direct. 0.47 nm remaining.

![Past waypoint 2](../images/walkthrough-1-trip-3-past-waypoint-2.png)

> **Decision note:** travel off the route counts as one and a half times as
> costly as travel along it. Undergrowth prefers the route, but not at any
> price: when the route would mean a long way round, it goes direct.

**At the basket.** Within the 30 ft arrival distance:

> Arrived: within 30 ft of Oyster basket 2. Hold position.

![Arrived](../images/walkthrough-1-trip-4-arrived.png)

### Step 7: the record

Every time the decision changed, the reason and the positions it was based on
were written to **Logs** (category *mission*), marked as set by hand:

![The mission's decisions in Logs](../images/walkthrough-1-decisions.png)

---

## 2. A new crab tank

The crab tank house in *The whole farm* has 10 tanks. We add an eleventh: the
tank, its floating thermometer and its heater plug, and put it in the tank
house.

### Step 1: its parts

On **Nodes**, press **+ Add Node** and, at the bottom, add a node with just a
name, twice:

- *Crab tank 11 thermometer*, the floating pool thermometer;
- *Crab tank 11 heater plug*, the plug the heater is on.

Then **Edit / Membership** on each. Give it a **Description** (*floating
thermometer*, *heater plug*), and under **Map** untick **Show** and have it
take its place from *Crab tanks*: it is wherever the tank house is.

<img src="../images/walkthrough-2-thermometer.png" width="420" alt="Adding the thermometer">

### Step 2: the tank

On **Clusters**, **+ Add Cluster**: name *Crab tank 11*, the tag **tank**, and
its two parts as **Members**. The tank is where its members are, so it's at the
tank house too. Then **Edit / Membership** on it, and under **Map** untick
**Show**: the tank house stands for all its tanks.

<img src="../images/walkthrough-2-tank.png" width="420" alt="Adding the tank">

### Step 3: into the tank house

On **Clusters**, **Edit / Membership** on *Crab tanks*, and add *Crab tank 11*
under **Members**.

<img src="../images/walkthrough-2-tank-house.png" width="420" alt="Adding the tank to the tank house">

### Step 4: what each part measures or does

Still on **Clusters**, press **▸** beside *Crab tank 11*. Its display opens
underneath, with a tile for each value inside it: none yet. Press **＋ Tile**,
and under **New value…** add:

| On | Name | Comes from | Kind |
|---|---|---|---|
| Crab tank 11 thermometer | Water temperature | A sensor reports it | Number, °F, 28–90 |
| Crab tank 11 heater plug | Heater | Undergrowth controls it | On / off |
| Crab tank 11 | Salinity | Typed in by people | Number, ppt, 0–40 |

<img src="../images/walkthrough-2-new-value.png" width="380" alt="Adding a value">

Each new value goes straight onto the display. Once the thermometer sends its
first reading, the tank's display has everything: the temperature with its
age, a switch for the heater, and a box to record salinity by hand. None of it
needed the map.

<img src="../images/walkthrough-2-tank-panel.png" width="380" alt="Crab tank 11's display">

### Step 5: on the tank house's display

Press **▸** beside *Crab tanks*, click *Crab tank 11* among the members across
the top of its display, and choose **Add a tile summing it up**. The tank house
now shows it alongside the others:

<img src="../images/walkthrough-2-in-the-house.png" width="380" alt="Crab tank 11 in the tank house">

> **Decision note:** the *Crab tank water temperature*
> [mission](../dashboard/missions.md#alerting-people) looks at every water temperature inside the
> tank house, so the new tank was covered the moment it joined in step 3, before
> it was on any display. What a display shows is up to you; what missions look
> at follows what is inside what.
