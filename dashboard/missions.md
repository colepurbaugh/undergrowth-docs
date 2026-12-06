# Missions

[← Guide](../README.md) · [Nodes](nodes.md) · [Clusters](clusters.md) · **Missions** · [Map](map.md) · [Scenarios](scenarios.md) · [Graphs](graphs.md) · [Logs](logs.md) · [Data](data.md) · [Reports](reports.md)

A mission is **a goal**, not a list of steps. "Lights on from 6:00 to 18:00."
"Tell someone if a crab tank drops below 42 °F." "Take Big Toot to basket 4."
Every 5 seconds, whether or not anyone has the dashboard open, Undergrowth
checks each mission against what is happening right now, and writes each
change of decision to [Logs](logs.md) with the reason.

There is only one kind of mission. Every mission has:

| Part | What it is | Examples |
|---|---|---|
| **Triggers** | What it watches. While they say so, the mission is in effect. | Always. A time of day. A reading goes above or below a limit. A sensor goes quiet. A vessel gets near a keep-out. |
| **Actions** | What it does while in effect. | Switch or set something (a light, a pump, a fan). Alert people. Guide a vessel. |
| **Priority** | How urgent it is. **1 is the most urgent.** | Alarms are 1 unless you choose otherwise. Everything else is 2. |

An alarm isn't a separate feature. It's a mission whose action is "alert
people", and the same goes for navigation. See
[Fundamental logic](../learn/fundamental-logic.md) for why it works this way.

## The Missions page

The **Missions** page lists every mission, with its priority in a small box,
what it watches and what it does, and whether it's **in effect**, **waiting**
or **paused** right now. Under a mission that switches things, each switch says
whether this mission is **in charge** of it or **overruled** by another.

![Missions page](../images/missions.png)

**+ New mission** starts one, and tapping a mission opens it on a page of its
own. The most recent finished missions are listed at the bottom, with
**Start again**. Everything any mission did stays in [Logs](logs.md).

## A mission's page

A mission's page has five parts, from top to bottom:

- **Triggers.** What it watches. **+ Add trigger** adds one, and tapping a
  trigger opens its settings.
- **Actions.** What it does while in effect. **+ Add action** adds one.
- **Logic.** How the triggers combine, written out from their settings, such
  as *Any of* the triggers or *All of* them. Turn on **Custom** to write your
  own rule instead; the page says if it won't run, and why.
- **Connections.** A small map of every device and computer the mission uses,
  and how they talk: Wi-Fi, USB, Bluetooth or radio. Tap a bubble for its page.
- **Logs.** What this mission decided, and when.

Changes wait until **Save changes**. The pencil beside the name opens the
mission's own settings: its name, its **priority**, **Running** or
**Paused**, **Mark complete**, and **Remove this mission**.

### Triggers

| Trigger | Is true when |
|---|---|
| **Always** | Always. For a mission that should run all the time, such as guiding a boat. |
| **A time of day** | Between two times: "06:00 to 18:00" is daytime, and "18:00 to 06:00" runs past midnight. The times are the Undergrowth computer's, in the time zone shown in the top bar. |
| **A reading goes above or below** | A number is below a low limit or above a high limit. Pointed at a cluster, it covers every part inside that has that reading. |
| **A sensor goes quiet** | Real readings stop arriving for a number of minutes, such as a dead thermometer battery. |
| **Gets near a keep-out** | A vessel comes inside any keep-out distance. See [Advising a vessel](#advising-a-vessel). |

A trigger can also wait **for at least** some seconds before it counts, so a
wave rocking a boat for a moment isn't a capsize, and can count **only between
two times of day**.

**If it can't be heard:** when a reading trigger's sensor goes quiet, the
mission alerts people, and either leaves that trigger out, or counts it as
*yes* or as *no*, whichever you chose. A heater mission might count a quiet
thermometer as *no*, so the heater doesn't run with nobody watching it.

## Switching and setting things

A control is something Undergrowth can switch or set: a light's brightness, a
pump or a fan on or off (see [Nodes](nodes.md#easing-and-confirming)). The
action **Switch or set something** turns it on or off, or sets it to a number,
while the mission is in effect. Pointed at a cluster, it sets every part inside
that has that control: "everything in the greenhouse, brightness to 0 %".

A number can **ease** over some minutes: "ease the lights to 20 % over 60
minutes". The command is one message, and the device does the easing itself.

**When the triggers stop**, the action either:

- **Turns it back** (the usual): the control goes back to what it was before
  the missions took it. A heater a mission switched on goes back off.
- **Leaves it as it is**: it stays where the mission put it, until something
  else changes it.

### Which mission gets a control

When several missions in effect want the same control, the **most urgent**
(the lowest priority number) gets it.

| Mission | Priority | Triggers | Actions |
|---|---|---|---|
| Overheat | 1 | Temperature above 85 °F | Everything in the greenhouse to 0 %; fan on; alert people |
| Lights on | 2 | 06:00 to 18:00 | Ease the lights to 20 % over 60 minutes |
| Lights off | 2 | 18:00 to 06:00 | Ease the lights to 0 % over 60 minutes |

At 14:00 the greenhouse overheats: *Overheat* gets the lights and they go
off. At 14:20 it has cooled down, *Overheat* ends, and *Lights on* gets the
lights back, easing them up to 20 %. Nothing had to remember what the lights
were before.

- **A command goes out once,** when the decision changes: a different mission
  in charge, or a mission wanting something different. Undergrowth doesn't
  keep repeating it.
- **A person's command stands** until the missions decide something new. The
  mission says it's in charge, but the control was set by hand since, and
  **Give back** on the control's tile hands it back to the missions straight
  away.
- **Two missions at the same priority** that want a control set differently:
  the one in effect first keeps it, and the clash is written to
  [Logs](logs.md), so one of them can be given another priority.
- **If a device can't be reached,** the mission says why, writes it to Logs
  once, and tries again every minute.

Every command a mission sends is written to [Logs](logs.md) with the
mission's name.

### Missions on more than one computer

A mission runs on the computer it was made on, and can switch things that
belong to another Undergrowth computer in the same
[authentication cluster](sharing.md). Each control is decided by **the computer
it belongs to**: a mission elsewhere asks that computer for it, and that
computer weighs every mission that wants the control, its own and other
computers', by priority, the same way as above.

So if a mission on the shed's computer wants the house's heater off at
priority 2, and a mission on the house's computer wants it on at priority 1,
the heater stays on, and the shed's mission says it's **overruled** by the
house's mission, *on* the house's computer, which decides.

A mission keeps asking every few seconds. If the computers lose touch for
under a minute, the owner treats the far mission as stopped, and turns the
control back or gives it to the next mission in line.

## Advising a vessel

A mission that advises a vessel says "get this vessel to that place",
optionally by way of a route, and how close counts as arrived. Its trigger is
usually *Always*.

The advice shows in the vessel's panel and on the map: a gold circle pointing
the way to go and a gold line for the planned path.

### Routes and keep-outs

- A **route** is a [cluster](clusters.md) of waypoints. Their order does not
  matter: Undergrowth joins them with the shortest set of connections (the
  dashed blue lines).
- A **keep-out** is any [node](nodes.md) with a *keep-out distance*. Hazards,
  baskets and vessels all have one. Missions bend their path around keep-out
  circles.

A route is only used when it helps. Near the route, the plan joins it and
follows it. Out in open water, far from it, the plan heads straight for the
target instead.

### Worked out fresh from where the boat is now

Missions do not remember where a vessel was supposed to be. Every few seconds
the plan is worked out again from **where the vessel is now**, so you can pick a
vessel up, put it down anywhere, and the advice follows:

![Dragging a vessel and watching the plan follow](../images/drag-and-replan.gif)

(Dragging needs the vessel's position to be under [manual override](manual-override.md).)

When the vessel is close enough, the advice changes to **Arrived — hold
position**. The mission doesn't finish by itself: press **Mark complete** (under the pencil by its name) when
the job is done.

When the decision changes (a new heading, a new next waypoint, a keep-out to
avoid, arriving), the reason and the inputs it was based on are written to
[Logs](logs.md).

The *Boat to a basket* [scenario](scenarios.md) has one boat, one route and one
keep-out to try all of this on.

## Alerting people

A mission that alerts people raises an alert for each thing that makes its
triggers true. A tank house with two cold tanks gets two alerts, one per tank.

| Trigger | Is true when | Example in *The whole farm* |
|---|---|---|
| **A reading goes above or below** | a number goes below a low limit or above a high limit. Pointed at a cluster, it covers every part inside that has that reading. | Water temperature outside 42–60 °F in every crab tank; roll beyond ±35° on each vessel. |
| **Gets near a keep-out** | a vessel comes inside any keep-out distance: hazards, baskets, and other vessels. It ignores the vessel's own parts and wherever a mission is sending it. | Lil Toot too close to a sandbar. |
| **A sensor goes quiet** | real readings stop arriving for a number of minutes (a dead thermometer battery). An override never hides a silent sensor. | Tank thermometers silent for 3 hours. |

**For at least** makes a trigger wait a few seconds before it counts, so a
wave rocking the boat for a moment is not a capsize.

**Only between two times of day** limits it to part of the day. "Between 06:00
and 18:00, the light sensor reads below 50 lux for 15 seconds" alerts someone
when the grow lights should be on but nothing sees them: a blown bulb, a
tripped breaker, a command that never arrived. At night the same darkness is
expected, so it stays quiet.

### What an alert looks like

- **Top bar:** a red **⚠ alerts** button. It flashes until someone acknowledges
  the alert, stays red while the problem continues, and turns amber once it has
  cleared but still needs acknowledging.
- **Map:** a pulsing ring at the spot.
- **Panels:** the alert at the top of the panel, and the tank or vessel flagged
  in red in the panel of whatever contains it (a tank in its tank house).

![The alerts list](../images/alerts-list.png)

**Show on map** goes to the thing the alert is about. For a hidden part such as
a tank's thermometer, it opens the tank.

An alert stays until a person presses **Acknowledge**, even after the problem
has gone away, so nothing is missed because it fixed itself. Pausing or
finishing the mission clears its alerts, and they still wait to be
acknowledged.

<img src="../images/proximity-alert.png" width="560" alt="Lil Toot inside a sandbar's keep-out circle">

### Testing an alert

Use [manual override](manual-override.md): drag a vessel into a keep-out, set a
roll of 60°, or set a tank's water temperature to 38 °F, and watch the alert
appear, marked *(set by hand)*. Set it back, or release the override, and the
alert turns amber until someone acknowledges it. The *Capsize test*, *Crab tank
goes cold* and *Rescue* [scenarios](scenarios.md) each set one up to try.

Every alert, clearing and acknowledgement is written to [Logs](logs.md) under
*safety*, with the readings that caused it.
