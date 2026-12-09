# Installing on Linux

This page puts Undergrowth on a Linux computer, such as Ubuntu or Linux Mint.
You paste one line, and after that it runs by itself: it starts whenever the
computer does, even with nobody logged in. It takes a few minutes, and the
computer needs internet while it downloads.

Undergrowth hasn't been tried on many Linux computers yet. If something
doesn't go the way this page says, take a photo of the screen and look under
[If something goes wrong](#if-something-goes-wrong).

## What you need

- A Linux computer with an ordinary PC processor and internet. A Raspberry Pi
  gets a card made for it instead.
- Nothing else. No account is needed.

## Installing

1. Open a terminal with **Ctrl + Alt + T**, or find *Terminal* in the
   applications menu.
2. Copy this whole line, paste it into the terminal with
   **Ctrl + Shift + V**, and press **Enter**:

   ```bash
   bash -c "$(curl -fsSL https://raw.githubusercontent.com/colepurbaugh/undergrowth-releases/main/get-undergrowth.sh)"
   ```

   If it says `curl: command not found`, run `sudo apt install -y curl`
   first, then paste the line again.
3. When it asks for a password, type this computer's password and press
   **Enter**. Nothing shows while you type, which is normal.
4. Wait. It downloads the newest version (about 85 MB) and sets it up. Green
   lines say what it's doing. It's done when it says
   **Undergrowth is installed**. Undergrowth is already running by then.
   Close the terminal.

There is now an **Undergrowth** icon on the desktop and in the applications
menu. On Ubuntu, if the desktop icon won't open, right-click it and choose
**Allow Launching** once.

## Using it

Double-click **Undergrowth**. Undergrowth opens in the browser at
**http://localhost:3001**.

Undergrowth runs in the background: it starts when the computer starts,
without anyone logging in, and starts again by itself if it ever stops, after a
power cut too. The icon only opens it. Everything is kept in the `Undergrowth`
folder in your home folder.

To look around, follow [A first look around](../learn/getting-started.md#a-first-look-around).

## Getting the newest version

Open the **Data** page. Under *Software* it shows this computer's version and
the newest one it knows of, from your other Undergrowth computers or from the
internet. Press **Update**. Undergrowth starts again by itself a moment later,
and the version at the top of every screen has gone up. Your records stay as
they are, and **Undo update** goes back if the new version gives trouble.

## What it set up

- The `Undergrowth` folder in your home folder, with the version that runs and
  your records.
- A service, `undergrowth`, that runs Undergrowth as you from the moment the
  computer starts. What it says is in `journalctl -u undergrowth`.
- Permission to use USB boards such as an ESP32, and to listen for Bluetooth
  thermometers.
- BlueZ, Linux's Bluetooth service, switched on if it wasn't.
- The Undergrowth icon, which opens it in the browser.

## Sharing with a phone or another computer

Undergrowth only answers this computer at first. To share with a phone or
another computer on the same Wi-Fi, make a settings file:

```bash
mkdir -p ~/.config/undergrowth && printf 'UG_HOST=0.0.0.0\n' > ~/.config/undergrowth/settings
```

Then restart Undergrowth with `sudo systemctl restart undergrowth`. The phone runs the
[Undergrowth app](install-on-android.md), and the two are introduced from
**Nodes → + Add Node**, which puts them in an authentication cluster
together. Until then they share nothing. A web browser on another device can
open this computer's map once it is
[let in as a screen](../dashboard/sharing.md#letting-a-screen-in).
[Setting up a greenhouse](../learn/setup-greenhouse.md#4-let-them-trust-each-other)
goes through it.

## If something goes wrong

| What you see | What to do |
|---|---|
| *Couldn't find the newest version on GitHub* | Check the computer is on the internet, then paste the line again. |
| *The download didn't finish* | Paste the line again. |
| *This bundle doesn't run on this computer* | It needs Linux from 2022 or newer, such as Ubuntu 22.04 or Mint 21. |
| *Undergrowth is already installed … Setting it up again* | That's fine: it sets the installed version up again and downloads nothing. Updates are on the Data page. |
| The Undergrowth icon opens a text file instead | Right-click it, choose **Allow Launching** (Ubuntu) or **Properties → Permissions → Allow executing** (Mint). |
| The browser says it can't connect | Give it a minute after the computer starts. If it still can't, `journalctl -u undergrowth -n 50` says why. |

If none of these fit, take a photo of the terminal window and send it to
whoever set you up.

## Installed before it started by itself?

Undergrowth 3.11.2 and earlier only ran while its terminal window was open.
After updating from the Data page to 3.11.3 or newer, paste the line from
[Installing](#installing) once more. It downloads nothing: it sets the
installed version up again, so Undergrowth starts with the computer from then
on.

## Installed before December 2026?

Earlier, this page copied Undergrowth's code into an `undergrowth` folder
(small *u*) and needed a GitHub account. That copy doesn't update from the
Data page. Install again with the line above: the new one goes in `Undergrowth` (capital
*U*), beside the old one, and starts with no records. Run only one at a time.
