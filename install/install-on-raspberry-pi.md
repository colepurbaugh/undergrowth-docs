# Installing on a Raspberry Pi

[← Guide](../README.md)

This page puts Undergrowth on a Raspberry Pi with no screen. You make its
memory card on a Windows computer, and the Pi installs Undergrowth from that
card the first time it starts. **The Pi needs no internet.** You open it from a
browser on any phone or computer on the same Wi-Fi. It takes about 20 minutes.

```
Windows computer                         Raspberry Pi
────────────────                         ────────────
1 Write Raspberry Pi OS to the card
2 Paste one line: it puts Undergrowth
  on the card                     ──card──►  3 Power it: it installs itself
                                             4 Open http://its-name.local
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
- A **Windows 10 or 11 computer** with a card reader and internet.
- The **Wi-Fi** the Pi will join, and its password. A Pi Zero 2 W only joins
  2.4 GHz Wi-Fi.
- No account.

## 1. Write Raspberry Pi OS to the card

1. Download **Raspberry Pi OS Lite (64-bit)**, the version Undergrowth was
   tried with (about 550 MB):
   [2026-10-06-raspios-trixie-arm64-lite.img.xz](https://downloads.raspberrypi.com/raspios_lite_arm64/images/raspios_lite_arm64-2026-10-06/2026-10-06-raspios-trixie-arm64-lite.img.xz).
   Leave it as it is: it needn't be unpacked.
2. Download and install **balenaEtcher** from
   [etcher.balena.io](https://etcher.balena.io).
3. Put the card in the computer. Open Etcher and choose:
   **Flash from file** → the file you downloaded → **Select target** → the
   card → **Flash!** Windows asks to let Etcher make changes: say yes.
4. When it says *Flash Complete*, Windows may say a drive needs formatting.
   **Press Cancel**: that is the Pi's own part of the card.
5. Take the card out and put it back in.

<details>
<summary>Checking the download (optional)</summary>

In PowerShell, in your Downloads folder:

```powershell
Get-FileHash 2026-10-06-raspios-trixie-arm64-lite.img.xz
```

It should say
`483DB18A48DA399B5B7022FFAE9A07BC6D99DAAB30E593AEDAC09B69FF422843`.
</details>

## 2. Put Undergrowth on the card

1. Open the Start menu, type **PowerShell**, and open **Windows PowerShell**.
2. Copy this whole line, paste it into PowerShell with a right-click, and
   press **Enter**:

   ```powershell
   irm https://raw.githubusercontent.com/colepurbaugh/undergrowth-docs/main/install/get-pi-card.ps1 | iex
   ```

3. It finds the card and downloads Undergrowth for the Pi (about 90 MB). Then
   it asks:

   | It asks | You |
   |---|---|
   | A name for this node | Press **Enter** for a made-up one, like *salty-selkie*, or type your own |
   | The Wi-Fi | Type its number from the list. If this computer knows the password, it offers to use it |
   | Make an SSH key? (only sometimes) | Press **n** unless you use SSH |

4. At the end it shows one box with everything about the new Pi.
   **Take a photo of it.** It isn't kept anywhere else.

   ```
   +-----------------------------------------------------+
   |  Name:       salty-selkie                           |
   |  Address:    http://salty-selkie.local              |
   |  Password:   ········   (user pi)                   |
   |  Setup code: ··········   (for the first browser)   |
   |  ...                                                |
   +-----------------------------------------------------+
   ```

## 3. Start the Pi

Eject the card, put it in the Pi and plug in the power. The first start takes
a few minutes, and the Pi may restart once. The green light shows how it's
going:

| Green light | Means |
|---|---|
| Flickering | Raspberry Pi OS is starting |
| Beating, two by two | Undergrowth is being installed |
| **On, steady** | **Undergrowth is running** |
| Blinking fast | Something went wrong: see [below](#if-something-goes-wrong) |

## 4. Open it

On a phone or computer on the same Wi-Fi, open the address from the photo,
such as **http://salty-selkie.local**. The page says the screen isn't let in
yet. Under *Setting this node up?*, type the **setup code** from the photo and
a name for this screen. That browser is let in, able to change things. Other
screens are let in from there: see
[Letting a screen in](../dashboard/sharing.md#letting-a-screen-in).

To look around, follow
[A first look around](../learn/getting-started.md#a-first-look-around).

Undergrowth starts whenever the Pi does, and starts again by itself after a
power cut.

## Getting the newest version

Open the **Data** page. Under *Software* it shows the Pi's version and the
newest one it knows of, from your other Undergrowth computers or from the
internet. Press **Update**. Undergrowth starts again by itself a moment later.
Your records stay as they are, and **Undo update** goes back if the new
version gives trouble. See [Updates](updates.md).

## Another Pi

Write another card with Etcher and paste the line again. The download is
kept, so the same version isn't downloaded twice. Each card gets its own
name, password and setup code.

## If something goes wrong

| What you see | What to do |
|---|---|
| *No Raspberry Pi OS card was found* | Write the card with Etcher (step 1), take it out, put it back in, and paste the line again. |
| *That card has DietPi on it* | It's another card, or an old one. Write Raspberry Pi OS to it with Etcher first. |
| *Couldn't reach GitHub* or *The download didn't finish* | Check the computer is on the internet, and paste the line again. |
| The green light never stays on, and the Pi keeps restarting | The power supply is too weak. Use the official one or a USB-C PD adapter. |
| The green light blinks fast | Put the card back in the computer and open `undergrowth\setup.log` on it. The last lines say what went wrong. Take a photo of them. |
| The address doesn't open | Give it five minutes after the light goes steady. Check the phone or computer is on the same Wi-Fi. If the Wi-Fi password was wrong, the Pi never joined: make the card again. Some Android phones can't open *.local* addresses: use the Pi's number from your router's list of devices instead, such as `http://192.168.0.50`. |

If none of these fit, send the photos to whoever set you up.

## What it set up on the Pi

| Where | What |
|---|---|
| The user **pi** | For logging in over SSH: `ssh pi@salty-selkie.local`, with the password from the photo |
| `/opt/undergrowth` | The version that runs, with older ones beside it for Undo update |
| `/var/lib/undergrowth` | Your records |
| `/etc/undergrowth/settings` | Undergrowth's settings |
| `journalctl -u undergrowth` | What Undergrowth says |

The Wi-Fi password is taken off the card on the first start, since anyone
holding the card could read it.
