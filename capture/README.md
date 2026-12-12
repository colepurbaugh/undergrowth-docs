# Taking the pictures

The pictures in `images/` are taken automatically in a fresh copy of *The
whole farm* scenario, so they can be retaken after the dashboard changes, and
the farm's real records never appear in them.

Start Undergrowth's node service (port 3001) and dashboard (port 3000) from the
Undergrowth repository, then here:

```bash
cd capture
npm install
npm run capture
```

It takes about three minutes, uses Microsoft Edge in the background, starts
the scenario again, and rewrites everything in `images/`. `npm run capture-walkthroughs`
does the same for the step-by-step pictures in [Walkthroughs](../learn/walkthroughs.md),
by doing each step through the dashboard's own forms.

`npm run capture-charts` retakes only the two nautical chart pictures. The
chart has real place names printed into it, which, unlike the ordinary map's
names, cannot be hidden.

`npm run capture-pages` retakes only the pictures of the Nodes and Clusters
pages and the node editor.

`npm run capture-tiles` takes the pictures of tile displays (`images/tiles-*.png`)
for [Nodes](../dashboard/nodes.md#displays) and [Clusters](../dashboard/clusters.md#a-clusters-display).
They come from a throwaway node service with an empty database of its own, which
the script fills with a made-up Raspberry Pi, thermometer, Bedroom cluster and
mission. From the Undergrowth repository, build the dashboard
(`cd dashboard && npm run build`) and start one on port 3011
(`cd node-service && UG_PORT=3011 UG_RUNTIME=runtime-tiles UG_DISCOVERY=off npm run dev`),
then run it here. Delete `runtime-tiles` afterwards.

The steps in `capture.mjs` that add rows to a display (`customize`,
`list-display`, and the walkthroughs' tank displays) were written for the
displays before tiles, and need updating before `npm run capture` runs right
through again.

`npm run capture-three-ideas` redraws the pictures for
[Three ideas](../README.md#three-ideas-for-looking-after-anything): a looping GIF and a still PNG of each, in
light and dark. They are drawn in `three-ideas.html`, not taken from the
dashboard, so Undergrowth doesn't need to be running. To watch one play, open
`three-ideas.html#grow` (or another figure's name) in a browser.

`npm run capture-install` draws the pictures on the install pages
(`images/install-*.png`): the phone strips for the Pi and Android, and how
PowerShell and a Linux terminal look when the install is done. They are drawn
in `install-pictures.html`, close enough to the real screens rather than
screenshots, so Undergrowth doesn't need to be running. The Pi's strip puts
the pictures from `pi-setup.mjs` (below) into phone frames: run that first if
the Pi's setup page has changed. The icons on the install pages
(`images/icons/*.svg`) come from the dashboard's own set: in the Undergrowth
repository, run `node design/make-guide-icons.mjs`.

`node pi-setup.mjs ../../undergrowth/pi/setup.mjs` takes the pictures of a
Raspberry Pi's setup page (`images/pi-setup-*.png`) for
[Installing on a Raspberry Pi](../install/install-on-raspberry-pi.md). It runs
the page from the Undergrowth repository on this computer, with made-up Wi-Fi
networks, name, setup code and Open link; nothing else needs to be running.
