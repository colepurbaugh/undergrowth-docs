# Hardware compatibility

[← Guide](../README.md)

What Undergrowth runs on, and what it can read from. Each row says how far it
has been tried:

- **Tested**: someone has run it and it worked.
- **Should work**: built for, and close to something tested, but not tried yet.
- **Planned**: not built yet.

If you try something new, say how it went, and this page gets a new row.

## Computers

A computer runs the full **Undergrowth**: the map, the history, missions and
reports. See [Undergrowth versions](undergrowth-versions.md) for the editions.

| Computer | Status | Notes |
|---|---|---|
| Windows 10 PC | Tested | Where Undergrowth is built. Hears Bluetooth sensors and switches Bluetooth plugs by itself. See [Installing on Windows](install-on-windows.md). |
| Linux Mint | Tested | On two computers, installed by following [Installing on Linux](install-on-linux.md). One has been updated from the Data page. |
| Ubuntu, and other Linux computers like it | Should work | The same steps as Linux Mint. |
| Windows 11 PC | Should work | |
| Raspberry Pi 4 | Tested | A computer of its own for a shed, a greenhouse or a boat, with its own records and radios. Its memory card is written from one file and set up from a phone ([Installing on a Raspberry Pi](install-on-raspberry-pi.md)), and it updates from the Data page. Needs a proper power supply: the official 5 V 3 A one, or a USB-C PD adapter. Its own Bluetooth hears sensors, but shares its radio with 2.4 GHz Wi-Fi: to switch a Bluetooth plug it needs 5 GHz Wi-Fi, a network cable or a USB Bluetooth adapter (see [Switches](#switches)). |
| Raspberry Pi Zero 2 W | Tested | The same card. Small and slow: fine for a few sensors and a radio stick. |
| Raspberry Pi 5, Pi 3 | Should work | The same card. A Pi 3 has the same processor as a Zero 2 W. An older Pi 2 or Pi 1 won't: it can't run the card's 64-bit system, and has no Wi-Fi to be set up with. |
| Mac | Not tried | |

## Phones and tablets

A phone runs the full **Undergrowth** as an app, with its own GPS and compass.
Any phone or tablet can also be a screen for another Undergrowth computer, in
its web browser, once it is [let in](../dashboard/sharing.md#letting-a-screen-in).

| Phone or tablet | Status | Notes |
|---|---|---|
| Google Pixel 2 (Android 11) | Tested | The Undergrowth app, installed by following [Installing on Android](install-on-android.md). Its GPS places it on the map, and its compass points its arrow to true north. It switches a Bluetooth plug. |
| MT09 tablet (Android 13) | Tested | The same app. Hears Bluetooth thermometers and switches a Bluetooth plug. |
| Other Android phones and tablets, Android 8 or newer | Should work | The same app. |
| iPhone and iPad | Planned | Until then, they work as a screen for another Undergrowth computer, in Safari. |

## Boards

A board runs **Undergrowth Lite**: a small node with a plain status page, that
owns the sensors plugged into it and shares their readings over Wi-Fi. See
[Sharing between computers](../dashboard/sharing.md#a-pi-a-phone-and-a-board).

| | Board | Status | Notes |
|---|---|---|---|
| <img src="../images/hardware/esp32-s3-reverse-tft-feather.png" width="80" alt="ESP32-S3 Reverse TFT Feather"> | [Adafruit ESP32-S3 Reverse TFT Feather](https://learn.adafruit.com/esp32-s3-reverse-tft-feather/overview) | Tested | Wi-Fi, USB, its screen, buttons and light. Added from **+ Add Node** over USB. |
| | Other ESP32-S3 boards | Not tried | The firmware is built for the Reverse TFT Feather's screen and buttons. |

## Sensors on a board

Plugged into a board's I2C port (STEMMA QT). The board notices one within a few
seconds and it appears as a node of its own, already wired to the board.

| | Sensor | Reads | Status |
|---|---|---|---|
| <img src="../images/hardware/veml7700.png" width="80" alt="VEML7700 light sensor"> | VEML7700 | Light | Tested |
| <img src="../images/hardware/aht10.png" width="80" alt="AHT10 temperature and humidity sensor"> | AHT10 / AHT20 | Temperature and humidity | Tested |
| <img src="../images/hardware/bno08x.png" width="80" alt="BNO08x 9-DoF sensor"> | BNO08x | Heading, roll and pitch | Should work |
| <img src="../images/hardware/gps-breakout.png" width="80" alt="Adafruit Ultimate GPS breakout"> | GPS | Position, speed, course and time | Should work |

## Webcams

Plugged into a computer by USB. A webcam shows up in **+ Add Node** on the
Nodes page, and **Add** makes it a node, wired to that computer:

```
Webcam C920 ─USB→ This computer
```

Its node has a **Camera on** switch, which stops the camera and its microphone
altogether, and two readings missions can use: **motion**, how much of the
picture changed, and **sound level**. A camera tile shows its live picture.
When motion or sound goes over the camera's line, it saves a clip with sound,
from 5 seconds before to 10 seconds after, at most a minute. Pictures and clips
stay on the camera's own computer; other computers in its clusters can watch
them from there.

| | Camera | Status | Notes |
|---|---|---|---|
| | Logitech HD Pro Webcam C920 | **Tested** on a Windows 10 PC and a Raspberry Pi Zero 2 W. **Should work** on Linux. | Picture at 640×480, 15 frames a second, and its own microphone. On the Pi it used about 15% of one core. |
| | Logitech Brio 101 | **Tested** on a Windows 10 PC. **Should work** on Linux and a Raspberry Pi. | Picture at 640×480, 15 frames a second, and its own microphone. |
| | Other USB webcams | Should work | Any webcam the computer itself can see. |

## Bluetooth sensors

These broadcast their readings to anything nearby every few seconds.
Undergrowth just listens: there is no pairing, no gateway, no app and no
account. A sensor in range shows up in
**+ Add Node** on the Nodes page, with its signal strength, and **Add** makes it a node:

```
Holding tank air ─Bluetooth→ This computer
```

Anyone nearby can read what these sensors broadcast, and someone could send
fake readings, so use them for watching, not for anything that must not be
wrong.

| | Sensor | Reads | Status |
|---|---|---|---|
| <img src="../images/hardware/govee-h5075.png" width="80" alt="Govee H5075 thermometer"> | Govee H5075 thermometer | Temperature, humidity, battery | **Tested** on a Windows PC and a Raspberry Pi 4, and heard by an Android tablet through the app. **Should work** on other Linux computers. **Planned** for ESP32-S3 boards. |
| | Govee H5072 thermometer | Temperature, humidity, battery | **Should work** on a Windows PC, Linux or Android: it broadcasts the same way as the H5075. |
| | SwitchBot Outdoor Meter | Temperature, humidity, battery | **Tested** on a Windows PC, and heard by an Android tablet. **Should work** on Linux. Don't set it up in SwitchBot's app: it broadcasts from the moment its batteries go in. It sends a reading every few seconds, sometimes with gaps of 20 seconds. |
| | SwitchBot Meter and Meter Plus | Temperature, humidity, battery | **Should work**: they broadcast the same way as the Outdoor Meter. |

A SwitchBot Bluetooth plug shows up here too, and becomes a switch: see
[Switches](#switches).

A Windows PC listens with its own Bluetooth. The first time Undergrowth
starts, it builds a small listener with a tool that comes with Windows, so
there is nothing extra to install. If Bluetooth is turned off, **+ Add Node**
says so.

A Linux computer listens through BlueZ, Linux's own Bluetooth service, which
[Installing on Linux](install-on-linux.md) sets up. If **+ Add Node** says
something is wrong with Bluetooth, it also says what to type to fix it.

A phone or tablet listens through the Undergrowth app. On Android 12 and newer
it asks to find **Nearby devices** when it first opens: tap **Allow**.

## Pool floats through their gateway

The GoveeLife Smart Thermometer P1 (Govee H5109) floating pool thermometers
only talk to their own Smart Gateway (H5042), over 433 MHz. They don't
broadcast over Bluetooth themselves.

The gateway passes their readings on over Bluetooth, but only while it has
**no Wi-Fi**. On Wi-Fi it keeps quiet unless Govee's app asks it to, through
Govee's online service. So:

1. Set up the gateway and pair the floats in Govee's app, once. On a phone
   without Google Play, the Govee Home app comes from
   [Govee's own download page](https://app-h5.govee.com/common/app-download).
2. Then take the gateway off Wi-Fi for good: change the Wi-Fi it joined, or
   turn that network off. Its light turns red. A few minutes later it starts
   broadcasting the floats' readings by itself, with no Wi-Fi, internet,
   account or app.

Each float then shows up in **+ Add Node** as **Pool float, slot 1**,
**slot 2** and so on, in the order they were paired with the gateway, with its
temperature now, so you can tell which is which. **Add** makes it a node, and
the first one also makes a node for the gateway:

```
Pool float 1 ─433 MHz→ Govee gateway 3F77 ─Bluetooth→ This computer
```

A float takes a reading every 10 minutes, and every few seconds while its
temperature is changing fast. Each one is recorded once, as of when the float
took it.

| | Sensor | Reads | Status |
|---|---|---|---|
| <img src="../images/hardware/goveelife-h5109.png" width="80" alt="GoveeLife H5109 pool thermometer"><br><img src="../images/hardware/govee-h5042-gateway.png" width="80" alt="Govee H5042 Smart Gateway"> | GoveeLife H5109 pool thermometer, through a Govee H5042 gateway kept off Wi-Fi | Water temperature, battery | **Tested** on a Windows PC with two floats. **Should work** on Linux: built, not tried yet. |

Tested overnight: with the gateway off Wi-Fi for 17 hours, two floats sent 84
readings each, one every 10 minutes, and none went missing. Each was heard
within seconds of the float taking it, and the gateway's clock stayed right.

The battery reading is the one byte that looks like battery: it reads 100 %
on new batteries, and hasn't been seen lower yet. Not tried yet: whether the
gateway goes back to broadcasting by itself after a power cut with no Wi-Fi.

## Radio sticks

A software-defined radio stick plugged in by USB listens on 433 MHz, where many
outdoor thermometers, weather stations and pool floats talk. Undergrowth listens
through rtl_433, which knows about 250 kinds of sensor. Each sensor it hears
shows up in **+ Add Node** and can be added as a node, and the stick's own
display shows how busy the airwaves are.

It also hears GoveeLife pool floats directly, so they need **no gateway**. A
float heard by both a radio stick and a gateway is recorded once.

| | Stick | Status | Notes |
|---|---|---|---|
| | NESDR SMArTee v5 (RTL-SDR) | **Tested** on a Windows PC and a Raspberry Pi. **Should work** on Linux. | On Windows it needs the WinUSB driver once, put on with Zadig. rtl_433 comes with the Pi's card. |
| | Other RTL-SDR sticks | Should work | The same chip. |

## Zigbee sticks

| | Stick | Status | Notes |
|---|---|---|---|
| | SONOFF Dongle Plus MG24 (EmberZNet firmware) | **Tested** on a Windows PC | Listens only, for now: how busy each Zigbee channel is, and which Zigbee networks are nearby. Joining Zigbee devices to it is planned. |

## Switches

Things Undergrowth switches on and off, for a heater, a pump, a fan or a light.
Each one is a node with an on/off control that missions and people can use.

| | Switch | Status | Notes |
|---|---|---|---|
| | LCUS-1 USB relay (one relay, CH340 chip) | **Tested** on a Windows PC | Plugged in by USB. Nothing is sent to it until you say in **+ Add Node** that it's a relay, because the same chip is in many other gadgets. It can't report whether it's on, and has no serial number, so it's known by the USB socket it's in: keep it in the same one. |
| | Gosund WP3 Wi-Fi plug (Tuya inside) | **Tested** on a Windows PC, with three plugs | Switched over your own Wi-Fi, with no app or cloud once it's set up. Setting one up needs Tuya's Smart Life app and a free Tuya developer account once, to read the plug's key: **+ Add Node** goes through it step by step. Close Smart Life on the phone before adding a plug, or it keeps the plug to itself. |
| | Other Tuya Wi-Fi plugs | Should work | The same way, if they use Tuya's protocol 3.3. |
| | SwitchBot Plug Mini (US), model W1901400 | **Tested** on a Windows PC, an Android phone and an Android tablet. On a Raspberry Pi 4 it was tried outside Undergrowth, the same way: see the note about Wi-Fi. | Switched over Bluetooth, and shows how much power what's plugged into it is drawing. No app, account or key: don't set it up in SwitchBot's app. Keep it within a few meters of the computer. It has no password, so anyone nearby with SwitchBot's app could switch it too: use it for lamps and the like, not for anything that must stay on. The power reading catches up about 15 seconds after switching. From a phone or tablet, switching takes a few seconds. **On a Raspberry Pi**, its own Bluetooth shares its radio with Wi-Fi: on 2.4 GHz Wi-Fi most switches fail, but with 5 GHz Wi-Fi, a network cable or a USB Bluetooth adapter it works (every switch got through with the Pi's Wi-Fi off). |
| | SwitchBot Plug Mini (US), model W1901401 | Should work | The same way. The European Plug Mini needs a key from a SwitchBot account and doesn't work. |
