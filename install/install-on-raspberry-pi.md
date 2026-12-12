# Installing on a Raspberry Pi

[← Guide](../README.md)

Put Undergrowth on a Raspberry Pi in about 15 minutes. The Pi needs no screen
or keyboard, and no internet.

<table>
<tr><td><img src="../images/icons/computer.svg" width="40" alt=""></td><td><b>1 · Write the card</b><br>On your computer, with Etcher</td></tr>
<tr><td><img src="../images/icons/pi.svg" width="40" alt=""></td><td><b>2 · Start the Pi</b><br>Card in, power on, wait for the green light</td></tr>
<tr><td><img src="../images/icons/phone.svg" width="40" alt=""></td><td><b>3 · Connect from your phone</b><br>Pick your Wi-Fi, then tap Open</td></tr>
</table>

> [!TIP]
> **Having trouble?** If any step doesn't go as described, see
> [Troubleshooting](#troubleshooting).

## What you need

<table>
<tr>
<td><img src="../images/icons/pi.svg" width="40" alt=""></td><td><b>Raspberry Pi 4 or Zero 2 W</b><br>Tested. A Pi 3 or Pi 5 should work too: see <a href="hardware-compatibility.md#computers">Hardware compatibility</a>.</td>
<td><img src="../images/icons/card.svg" width="40" alt=""></td><td><b>microSD card</b><br>16 GB or more. It gets wiped.</td>
</tr>
<tr>
<td><img src="../images/icons/computer.svg" width="40" alt=""></td><td><b>Computer with a card reader</b><br>Windows, Mac or Linux</td>
<td><img src="../images/icons/flash.svg" width="40" alt=""></td><td><b>balenaEtcher</b><br>Free, from <a href="https://etcher.balena.io">etcher.balena.io</a></td>
</tr>
<tr>
<td><img src="../images/icons/phone.svg" width="40" alt=""></td><td><b>Phone, tablet or computer</b><br>With Wi-Fi and a browser</td>
<td><img src="../images/icons/wifi.svg" width="40" alt=""></td><td><b>Your Wi-Fi</b><br>Its name and password</td>
</tr>
</table>

## <img src="../images/icons/computer.svg" width="32" align="absmiddle" alt=""> 1. Write the card

1. **[Download the Pi image](https://github.com/colepurbaugh/undergrowth-releases/releases/latest)**:
   the file ending in `-pi.img.xz`. No need to unzip it.
2. Put the card in your computer and open **Etcher**: **Flash from file** →
   the image → **Select target** → the card → **Flash!**
3. When it says *Flash Complete*, take the card out. If Windows offers to
   format a drive, press **Cancel**.

<details>
<summary>Using Raspberry Pi Imager instead</summary>

Choose your Pi, then **Choose OS** → **Use custom** → the image → **Choose
storage** → the card. When it asks about OS customisation, choose **No**: your
phone does that part.
</details>

## <img src="../images/icons/pi.svg" width="32" align="absmiddle" alt=""> 2. Start the Pi

Put the card in the Pi and plug in the power. After about 3 minutes, the green
light beats **two by two**: it's ready for your phone.

## <img src="../images/icons/phone.svg" width="32" align="absmiddle" alt=""> 3. Connect from your phone

1. In your phone's Wi-Fi settings, join **Undergrowth setup**. It has the Pi's
   name after it, such as *Undergrowth setup mossy-otter*, and no password.
2. The setup page opens by itself. Pick your Wi-Fi, type its password and tap
   **Join**.
3. When it says *It's on* your Wi-Fi, switch your phone back to your own
   Wi-Fi, then tap **Open**.

<img src="../images/install-pi-phones.png" width="754" alt="The Pi's setup page on a phone: 1, pick your Wi-Fi from the list; 2, type its password and tap Join; 3, it's on Barn, tap Open mossy-otter">

**That's it.** Undergrowth opens on your phone. Next, take
[a first look around](../learn/getting-started.md#a-first-look-around).

## Good to know

- **Other phones and computers:** the Open button works once. Let others in
  from this phone: see [Letting a screen in](../dashboard/sharing.md#letting-a-screen-in).
- **Power cuts:** Undergrowth starts again by itself whenever the Pi does.
- **A new Wi-Fi:** if the Pi can't reach its Wi-Fi when it starts, it makes
  its setup Wi-Fi again. Repeat [step 3](#-3-connect-from-your-phone). Its name and
  records stay.
- **Updates:** open **Data** and press **Update**. See [Updates](updates.md).
- **Another Pi:** write the same image to another card. Each Pi picks its own
  name.

## Troubleshooting

### <img src="../images/icons/pi.svg" width="24" align="absmiddle" alt=""> Starting the Pi

| Green light | Means |
|---|---|
| Flickering | The Pi is starting |
| Beating, two by two | Setting itself up, or waiting for your phone |
| **On, steady** | **Running, on your Wi-Fi** |
| Blinking fast | Something went wrong: see below |

| What you see | What to do |
|---|---|
| No *Undergrowth setup* Wi-Fi after 5 minutes | Unplug the power, wait 10 seconds and plug it in again. |
| The Pi keeps restarting | The power supply is too weak. Use the official one (5 V 3 A) or a USB-C PD adapter, not a computer's USB port or a hub. |
| The green light blinks fast | Put the card in a computer and open `undergrowth-setup.log` on it. The last lines say what went wrong. |

### <img src="../images/icons/wifi.svg" width="24" align="absmiddle" alt=""> Joining your Wi-Fi

| What you see | What to do |
|---|---|
| The setup page doesn't open | Stay on the setup Wi-Fi and open **http://10.42.0.1** in your browser. |
| *The password didn't work* | Type it again: capitals count. A Pi Zero 2 W only sees 2.4 GHz Wi-Fi, so pick that one if there are two. |
| Your Wi-Fi isn't in the list | Tap **Look again**. For a hidden Wi-Fi, tap **Not listed? Type its name**. |
| The phone dropped off the setup Wi-Fi | Join it again: the page carries on. There's no time limit. |

### <img src="../images/icons/phone.svg" width="24" align="absmiddle" alt=""> Opening Undergrowth

| What you see | What to do |
|---|---|
| The page closed when you switched Wi-Fi | Some phones close it. Next time, tap **Copy the link** before switching, then paste it into your browser. Or use **Other ways in**, below. |
| *Still on the setup hotspot* | Switch the phone to your own Wi-Fi first, then tap **Open** again. |
| *The Open link has run out* or *was used already* | Under **Other ways in** on the setup page is the Pi's address, such as **http://mossy-otter.local**, and its setup code. Open the address on your Wi-Fi and type the code under *Setting this node up?* |
| The address doesn't open | Check the phone is on your own Wi-Fi. Some Android phones can't open *.local* names: use the number instead, such as `http://192.168.1.50`. |
| Lost the setup code | Put the card in a computer and open `undergrowth.txt` on it: the code is after `UG_SETUP_CODE=`. |

Still stuck? Take a photo of the light or the screen and send it to whoever set
you up.

<details>
<summary>What's on the Pi</summary>

| Where | What |
|---|---|
| `/opt/undergrowth` | The version that runs, with older ones beside it for Undo update |
| `/var/lib/undergrowth` | Your records |
| `/etc/undergrowth/settings` | Undergrowth's settings |
| `undergrowth.txt` and `undergrowth-setup.log` on the card | The Pi's name and setup code, and what setup did, readable from any computer |

The Pi has no user to log in with: it is reached through Undergrowth's pages.
Your Wi-Fi password stays on the Pi, never on the card, since anyone holding
the card could read it.
</details>
