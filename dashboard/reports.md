# Reports

[← Guide](../README.md) · [Nodes](nodes.md) · [Clusters](clusters.md) · [Missions](missions.md) · [Map](map.md) · [Scenarios](scenarios.md) · [Logs](logs.md) · [Data](data.md) · **Reports**

The **Reports** page makes Letter-size pages (8.5 × 11 in) that fill
themselves in from the readings and logs. A report is live: it fills in when
you open it and again every 15 seconds. Print it to hand out, or save it as a
PDF.

Here is a morning report on a bench board in an office, covering the last 24
hours: light, heat and humidity, graphs of each, any outages, sudden changes
such as a door opening, and anything from Logs:

![A morning report: figures, graphs, outages and sudden changes](../images/report-page.png)

## Making a report

The page lists your reports, each with what it covers and what is on it.
Tap one to open it; **‹ Reports** at the top goes back to the list.

Press **+ Add report** for a new one, a blank page.

1. **Add a block.** Click an empty space on the page, or drag across empty
   spaces to make a block that size.
2. **What should it show?** Tap a figure, graph, table and so on in the list
   that pops up.
3. **Set it up** on the block's own page, such as which readings, and press
   **Add block**. A copy of the block at the top fills in as you go, just as it
   will print.

Click a block to pick it out. Then drag it to move it, or drag its dots to
resize it. **Config** opens its page again to change it (**Save changes**) or
remove it (**Remove block**, at the bottom). Leaving a block's page with
changes not saved asks first, and **‹** with the report's name goes back to
the report where you were. Click the title at the top of the page to change it.
Changes on the report itself are saved as you make them.

Above the page:

- **Covers:** tap it to choose, in three ways:
  - **Recent:** the last 12 or 24 hours, 7, 30 or 90 days, or *Or the last*
    so many minutes, hours, days, weeks or months, picked from lists.
  - **Calendar:** today, yesterday, this week, last week (weeks start on
    Sunday), this month or last month.
  - **Between:** tap a first day and a last day on the month calendar (one
    day tapped on its own is that day), then pick the hour it starts and ends.

  A line at the bottom says what that comes to, such as *Nov 9, midnight to
  Nov 23, midnight after · 15 days*, before you press **Use this**.
- **Page:** Letter, portrait or landscape.
- **Columns:** how many columns cross the page; more columns, smaller blocks.
- **Print in:** colour or black and white.

**Delete report** is at the bottom of the page. It asks first, and the
readings and logs the report was made from are kept.

## What a tile can show

| Tile | What it shows |
|---|---|
| **Figure** | One reading as a big number, with its lowest, average and highest. It can count how long the reading was above or below a level: for light, above 10 lux is how long the lights were on. |
| **Graph** | Readings over the report's period as dots, or one reading against another, in colours you choose, with alerts, commands and the rest from Logs laid over it. See [Graphs](#graphs) below. |
| **Table of readings** | Lowest, average, highest and latest of each reading. Give it limits and it adds how long each was below, within and above them, and how many times it went outside. |
| **Temperature log** | A row every hour (or 15 minutes to a day), with each reading as it stood then and whether every reading in that hour was within the limits. Today's log runs to midnight, so the hours still to come are blank rows. It has Corrective action and Initials columns to fill in by hand. |
| **Sudden changes** | Times a reading moved at least so much within so many minutes, and what a second reading did meanwhile. Temperature falling while humidity rises is usually a door opening. |
| **Outages** | Times no readings arrived for at least so many minutes. Readings that went quiet together, such as a whole board losing power, are one outage. It also says when Undergrowth itself started. |
| **Events from Logs** | Alerts, mission decisions, commands, changes by hand and the rest, with when they happened. |
| **Heading**, **Text** | Words of your own. `{date}`, `{period}` and `{computer}` are filled in on the page. |
| **Form fields** | Labelled boxes, filled in or left blank to write in. |
| **Lines to write on**, **Signature lines** | For notes, and for who checked it and when. |

Nothing in a report is guessed. Every sentence comes from a rule you can see
and change in its tile, such as "at least 2 °F within 10 minutes".

## Graphs

A graph tile draws readings over the time the report covers. Set it up on its
page; under **Title and time**, **Covers** can give it a time of its own instead,
chosen the same way, or **Same as the report**. A last so many counts back from
the end of the report; the time shows beside the graph's title. When there are no readings in that time, the graph says
so and when the newest reading was. (Until December 2026 graphs had a page of their own; the graphs
saved there were carried into the reports that used them, and the rest into a
report called *Saved graphs*.)

![Temperature in bands of colour with humidity stacked on it](../images/graph-climate.png)

### Dots, not lines

Every reading is a dot. Nothing joins them, so when a sensor stops reporting,
the graph shows a gap rather than a line drawn straight across it. Above, the
board only started reporting at about half past twelve, and the gaps in the
afternoon are times it was unplugged or restarted.

On the screen, point at a dot to see its reading, what it came from and
exactly when.

### Stacking readings

A graph can stack up to eight readings (**+ Stack another reading**). Each goes
on the **left** or the **right** side, so temperature (°F) and humidity (%) can
share a graph with their own scales. Readings can come from any node on this
computer, including those [shared](sharing.md) from other computers.

### Colours

Each reading has its own colours, from one up to eight:

- **Bands.** Each colour runs from its number up to the next. With blue from
  54, green from 56 and red from 59, a steady green line means things are
  right, and a drop shows at once as a blue spike, a rise as a red one. It
  also tells swinging between too cold and too hot apart from swinging between
  hot and *too* hot. **Too low · right · too high** fills in three bands to
  start from; change the numbers to suit.
- **Blend.** Tick *Blend between colours* and each colour is exact at its
  number and mixed in between, such as yellow at 80 % humidity fading to blue
  at 100 %.
- **Colour by time.** The colours spread from the oldest dot to the newest, so
  you can see which way things drifted.

### One reading against another

Choose a reading for **Along the bottom** instead of Time, and each dot is one
moment: temperature along the bottom and humidity up the side, say. Readings are
rarely taken at exactly the same instant, so each one is paired with the other
reading as it stood then, if that was taken within the last 120 seconds (you
can change this).

![Humidity against temperature, coloured from oldest (blue) to newest (yellow)](../images/graph-x-y.png)

### Laying things over a graph

Tick anything from [Logs](logs.md) under **Lay over the graph**:

| Overlay | Shows as |
|---|---|
| Alerts, shaded from raised to cleared | A red shaded span |
| Alerts raised, acknowledged and cleared | A red mark |
| Commands sent and buttons pressed | A yellow mark |
| Mission decisions | A purple mark |
| Set by hand (overrides) | A pink mark |
| Sharing connected and lost | A light blue mark |
| Messages, service started, configuration and cluster changes | Their own marks |

Each mark is a dashed line with a flag at the top; point at it to read the log
entry. **About** chooses whether to show only things about what is on the graph
(the graphed nodes, the clusters they are in, the other things in those
clusters, and missions that mention any of them) or everything on this
computer. On a reading-against-reading graph, a dot taken while an alert was up
gets a red ring, and other marks sit on the dot nearest in time.

This is a desk lamp test of a [mission](missions.md) that alerts when the light
is below 50 lux: the lamp goes off at about 13:31 and light drops to about
5 lux, the alert is raised (the shaded span), and it clears once the lamp is
back on.

![Light readings with the alert span from the desk lamp test](../images/graph-lamp-alert.png)

### How many dots

**Up to … dots for each reading** sets the most dots per reading (500 to
50,000). When the report covers more readings than that, they are cut into
short stretches and the highest and lowest reading of each stretch are drawn at
their own times, so spikes and gaps still show.

Graphs read this computer's own databases. Readings from other computers and
boards are already copied here by [sharing](sharing.md), so a graph of a
board's temperature is up to date as of its last share. When the report reaches
back into an [archive](data.md#archive), the archive is unzipped and read too.

## Printing

Press **Print or PDF**. It fills the page with the newest readings first, then
opens the print window, where you can print it or choose *Save as PDF*.

On paper the page is white, in colour or in black and white, whichever
**Print in** says. In black and white, graphs use black and greys and
readings outside their limits are bold and underlined. Every printed page
carries, along its bottom edge, when it was printed, the time of the newest
reading on it, the version of Undergrowth, and the page number. A printout is
the page as it stood at that moment.
