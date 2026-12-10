# Installing on a Raspberry Pi

[← Guide](../README.md)

This page puts Undergrowth on a Raspberry Pi with no screen or keyboard. You
write one file to its memory card, power the Pi, and tell it your Wi-Fi from a
phone. **The Pi needs no internet.** It takes about 15 minutes.

```
Computer                Raspberry Pi                    Phone
────────                ────────────                    ─────
1 Write the image
  to the card  ──card──► 2 Power it: it makes
                           its own Wi-Fi  ─────────────► 3 Join it, pick
                                                           your Wi-Fi
                         4 It joins your Wi-Fi ◄───────    and its password
                                                         5 Tap Open
```

Undergrowth hasn't been tried on many Pis yet. If something doesn't go the way
this page says, take a photo and look under
[If something goes wrong](#if-something-goes-wrong).

## What you need

- A **Raspberry Pi 4 or 5**. A Pi Zero 2 W works too, slowly, for a few
  sensors.
- A **microSD card**, 16 GB or more. Everything on it is wiped.
- A **proper power supply**: the official 5 V 3 A one, or a USB-C PD
  adapter. A USB hub or a computer's USB port isn't enough: the Pi keeps
  restarting.
- A **computer with a card reader**: Windows, Mac or Linux.
- A **phone** (or tablet) with Wi-Fi.
- The **Wi-Fi** the Pi will join, and its password. A Pi Zero 2 W only joins
  2.4 GHz Wi-Fi.
- No account.

## 1. Write the image to the card

1. From **https://github.com/colepurbaugh/undergrowth-releases/releases/latest**,
   download the file ending in **-pi.img.xz**, such as
   `undergrowth-3.12.2-pi.img.xz` (about 650 MB). Leave it as it is: it
   needn't be unpacked.
2. Download and install **balenaEtcher** from
   [etcher.balena.io](https://etcher.balena.io).
3. Put the card in the computer. Open Etcher and choose:
   **Flash from file** → the file you downloaded → **Select target** → the
   card → **Flash!** Windows asks to let Etcher make changes: say yes.
4. When it says *Flash Complete*, Windows may say a drive needs formatting.
   **Press Cancel**: that is the Pi's own part of the card.

<details>
<summary>Using Raspberry Pi Imager instead</summary>

Choose your Pi, then **Choose OS** → **Use custom** → the file you downloaded
→ **Choose storage** → the card. When it asks about OS customisation, choose
**No**: the phone does that part.
</details>

## 2. Start the Pi

Put the card in the Pi and plug in the power. The first start takes a few
minutes. The green light shows how it's going:

| Green light | Means |
|---|---|
| Flickering | Raspberry Pi OS is starting |
| Beating, two by two | Undergrowth is setting itself up, or waiting for a phone |
| **On, steady** | **Undergrowth is running, on your Wi-Fi** |
| Blinking fast | Something went wrong: see [below](#if-something-goes-wrong) |

## 3. Tell it your Wi-Fi from a phone

1. Within about 3 minutes, a new Wi-Fi appears on the phone, with the Pi's
   made-up name: **Undergrowth setup mossy-otter**. It has no password. Join it.
2. The phone shows *Sign in to network* and opens the Pi's page. If nothing
   opens within half a minute, open a browser and go to
   **http://10.42.0.1**.
3. Pick your Wi-Fi, type its password, and press **Join**. The page also takes
   the phone's time zone, for the clock times in missions. There is no rush:
   the setup Wi-Fi stays on until the Pi is on a Wi-Fi.

<picture><img src="../images/pi-setup-wifi.png" width="240" alt="The Pi's page on a phone: Set up mossy-otter, no time limit, which Wi-Fi should it use? Barn, Farmhouse, Library guest"></picture>
<picture><img src="../images/pi-setup-password.png" width="240" alt="Barn picked: a password box, the time zone and country from the phone, and Join"></picture>

4. A few seconds later the page says *It's on Barn*, with an **Open** button
   and how long it works for: **10 minutes**.

<picture><img src="../images/pi-setup-joined.png" width="240" alt="It's on Barn: switch this phone back to Barn, tap Open mossy-otter, works for 9:54 more, Copy the link, Other ways in"></picture>

If the password was wrong, the page says so: type it again. If the phone drops
off the Pi's Wi-Fi for a moment, join it again: the page carries on.

## 4. Open it

1. Switch the phone back to your own Wi-Fi.
2. Go back to the Pi's page and tap **Open mossy-otter**.

Undergrowth opens on the phone, which is let in, able to change things, with
no code to type. The setup Wi-Fi turns off by itself. The Open button works
**once**: other phones and computers are let in from this one, see
[Letting a screen in](../dashboard/sharing.md#letting-a-screen-in).

If the Pi's page closes when the phone leaves the setup Wi-Fi (some phones'
*Sign in to network* window does), press **Copy the link** first, then paste
it into the phone's browser once it is back on your Wi-Fi.

**Other ways in**, at the bottom of the page, has the Pi's address, such as
**http://mossy-otter.local** or `http://192.168.1.50`, and its **setup code**.
Any browser on your Wi-Fi can open that address and type the setup code under
*Setting this node up?*. Some Android phones can't open *.local* addresses: use
the number instead.

To look around, follow
[A first look around](../learn/getting-started.md#a-first-look-around).

Undergrowth starts whenever the Pi does, and starts again by itself after a
power cut.

## Moving it to another Wi-Fi

When the Pi starts and can't reach its Wi-Fi within a minute (a new place, or
a changed password), it makes its setup Wi-Fi again. Join it and pick the new
Wi-Fi as in [step 3](#3-tell-it-your-wi-fi-from-a-phone). Its name, setup code
and records stay as they were.

## Getting the newest version

Open the **Data** page. Under *Software* it shows the Pi's version and the
newest one it knows of, from your other Undergrowth computers or from the
internet. Press **Update**. Undergrowth starts again by itself a moment later.
Your records stay as they are, and **Undo update** goes back if the new
version gives trouble. See [Updates](updates.md).

## Another Pi

Write the same file to another card. Each Pi makes its own name and setup code
the first time it starts.

## If something goes wrong

| What you see | What to do |
|---|---|
| No *Undergrowth setup* Wi-Fi after 5 minutes | If the green light never stays on and the Pi keeps restarting, the power supply is too weak. Otherwise, unplug the power, wait 10 seconds and plug it in again. |
| The Pi's page doesn't open by itself | Open **http://10.42.0.1** in the phone's browser, while the phone is on the Pi's Wi-Fi. |
| *The password didn't work* | Check it: capitals count. A Pi Zero 2 W can't see 5 GHz Wi-Fi, so pick the 2.4 GHz one if there are two. |
| Your Wi-Fi isn't in the list | Press **Look again**. For a hidden Wi-Fi, press **Not listed? Type its name**. |
| The green light blinks fast | Put the card in a computer and open `undergrowth-setup.log` on it. The last lines say what went wrong. Take a photo of them. |
| Tapping Open says the phone is still on the setup hotspot | Switch the phone to your own Wi-Fi first, then tap Open again. |
| *The Open link has run out* or *was used already* | Open the Pi's address under **Other ways in** and type the setup code. |
| The address doesn't open | Check the phone is back on your own Wi-Fi. Try the number instead of the name. |
| Lost the setup code | Put the card in a computer and open `undergrowth.txt` on it: the code is after *UG_SETUP_CODE=*. |

If none of these fit, send the photos to whoever set you up.

## What's on the Pi

| Where | What |
|---|---|
| `/opt/undergrowth` | The version that runs, with older ones beside it for Undo update |
| `/var/lib/undergrowth` | Your records |
| `/etc/undergrowth/settings` | Undergrowth's settings |
| `undergrowth.txt` and `undergrowth-setup.log` on the card | The Pi's name and setup code, and what the setup did, readable from any computer |

The Pi has no user to log in with: it is reached through Undergrowth's pages.
The Wi-Fi password stays on the Pi, never on the card, since anyone holding
the card could read it.
