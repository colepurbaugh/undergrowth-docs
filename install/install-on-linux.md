# Installing on Linux

[← Guide](../README.md)

Put Undergrowth on a Linux computer, such as Ubuntu or Linux Mint, in a few
minutes. After that it runs by itself, whenever the computer is on.

<table>
<tr><td><img src="../images/icons/terminal.svg" width="40" alt=""></td><td><b>1 · Paste one line</b><br>Into a terminal</td></tr>
<tr><td><img src="../images/icons/download.svg" width="40" alt=""></td><td><b>2 · Let it install</b><br>Type your password when it asks</td></tr>
<tr><td><img src="../images/icons/computer.svg" width="40" alt=""></td><td><b>3 · Open Undergrowth</b><br>Double-click its icon</td></tr>
</table>

> [!TIP]
> **Having trouble?** If any step doesn't go as described, see
> [Troubleshooting](#troubleshooting).

## What you need

<table>
<tr>
<td><img src="../images/icons/computer.svg" width="40" alt=""></td><td><b>Linux computer</b><br>From 2022 or newer, with an ordinary PC processor. Linux Mint is tested; Ubuntu should work.</td>
<td><img src="../images/icons/wifi.svg" width="40" alt=""></td><td><b>Internet</b><br>Only while it downloads, about 85 MB</td>
</tr>
</table>

No account needed. On a Raspberry Pi? Use
[Installing on a Raspberry Pi](install-on-raspberry-pi.md) instead.

## <img src="../images/icons/terminal.svg" width="32" align="absmiddle" alt=""> 1. Paste one line

1. Open a terminal with **Ctrl + Alt + T**.
2. Copy this line, paste it with **Ctrl + Shift + V**, and press **Enter**:

   ```bash
   bash -c "$(curl -fsSL https://raw.githubusercontent.com/colepurbaugh/undergrowth-releases/main/get-undergrowth.sh)"
   ```

## <img src="../images/icons/download.svg" width="32" align="absmiddle" alt=""> 2. Let it install

1. When it asks for a password, type this computer's password and press
   **Enter**. Nothing shows as you type: that's normal.
2. It's done when it says **Undergrowth is installed**. Close the terminal.

<img src="../images/install-linux-done.png" width="736" alt="The terminal at the end: making Undergrowth start with this computer, adding the icon, then Undergrowth is installed">

## <img src="../images/icons/computer.svg" width="32" align="absmiddle" alt=""> 3. Open Undergrowth

Double-click the **Undergrowth** icon on your desktop. Undergrowth opens in
your browser.

**That's it.** Next, take
[a first look around](../learn/getting-started.md#a-first-look-around).

## Good to know

- **It runs by itself:** it starts with the computer, even with nobody logged
  in, and again after a power cut. The icon only opens it.
- **Your records** are kept in the `Undergrowth` folder in your home folder.
- **Updates:** open **Data** and press **Update**. **Undo update** goes back if
  the new version gives trouble. See [Updates](updates.md).

### Sharing with a phone or another computer

At first Undergrowth only answers this computer. To share on your Wi-Fi, run:

```bash
mkdir -p ~/.config/undergrowth && printf 'UG_HOST=0.0.0.0\n' > ~/.config/undergrowth/settings
sudo systemctl restart undergrowth
```

The phone runs the [Undergrowth app](install-on-android.md), and the two are
introduced from **Nodes → + Add Node**. A web browser on another device can
open this computer's map once it is
[let in as a screen](../dashboard/sharing.md#letting-a-screen-in).
[Setting up a greenhouse](../learn/setup-greenhouse.md#4-let-them-trust-each-other)
goes through it.

## Troubleshooting

### <img src="../images/icons/terminal.svg" width="24" align="absmiddle" alt=""> Installing

| What you see | What to do |
|---|---|
| `curl: command not found` | Run `sudo apt install -y curl`, then paste the line again. |
| *Couldn't find the newest version on GitHub* | Check the computer is on the internet, then paste the line again. |
| *The download didn't finish* | Paste the line again. |
| *This bundle doesn't run on this computer* | It needs Linux from 2022 or newer, such as Ubuntu 22.04 or Mint 21. |
| *Undergrowth is already installed … Setting it up again* | That's fine: it downloads nothing. Updates are on the Data page. |

### <img src="../images/icons/computer.svg" width="24" align="absmiddle" alt=""> Opening Undergrowth

| What you see | What to do |
|---|---|
| The icon won't open, or opens a text file | Right-click it and choose **Allow Launching** (Ubuntu) or **Properties → Permissions → Allow executing** (Mint). |
| The browser says it can't connect | Give it a minute after the computer starts. If it still can't, `journalctl -u undergrowth -n 50` says why. |

Still stuck? Take a photo of the terminal and send it to whoever set you up.

<details>
<summary>What it set up</summary>

- The `Undergrowth` folder in your home folder, with the version that runs and
  your records.
- A service, `undergrowth`, that runs Undergrowth as you from the moment the
  computer starts. What it says is in `journalctl -u undergrowth`.
- Permission to use USB boards, such as an ESP32, and to listen for Bluetooth
  sensors.
- BlueZ, Linux's Bluetooth service, switched on if it wasn't.
- The Undergrowth icon, which opens it in the browser.
</details>

<details>
<summary>Installed an older version?</summary>

**3.11.2 or earlier** only ran while its terminal window was open. Update from
the Data page to 3.11.3 or newer, then paste the line from step 1 once more. It
downloads nothing: it sets the installed version up again, so Undergrowth
starts with the computer from then on.

**Before December 2026**, this page copied Undergrowth's code into an
`undergrowth` folder (small *u*) and needed a GitHub account. That copy doesn't
update from the Data page. Install again with the line in step 1: the new one
goes in `Undergrowth` (capital *U*), beside the old one, and starts with no
records. Run only one at a time.
</details>
