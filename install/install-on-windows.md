# Installing on Windows

[← Guide](../README.md)

Put Undergrowth on a Windows computer in a few minutes. You paste one line,
and after that it's a double-click.

<table>
<tr><td><img src="../images/icons/terminal.svg" width="40" alt=""></td><td><b>1 · Paste one line</b><br>Into PowerShell</td></tr>
<tr><td><img src="../images/icons/download.svg" width="40" alt=""></td><td><b>2 · Let it install</b><br>It says when it's done</td></tr>
<tr><td><img src="../images/icons/computer.svg" width="40" alt=""></td><td><b>3 · Open Undergrowth</b><br>Double-click its icon</td></tr>
</table>

> [!TIP]
> **Having trouble?** If any step doesn't go as described, see
> [Troubleshooting](#troubleshooting).

## What you need

<table>
<tr>
<td><img src="../images/icons/computer.svg" width="40" alt=""></td><td><b>Windows 10 or 11</b><br>64-bit. Windows 10 is tested; 11 should work.</td>
<td><img src="../images/icons/wifi.svg" width="40" alt=""></td><td><b>Internet</b><br>Only while it downloads, about 75 MB</td>
</tr>
</table>

No account, and no administrator password.

## <img src="../images/icons/terminal.svg" width="32" align="absmiddle" alt=""> 1. Paste one line

1. Open the Start menu, type **PowerShell**, and open **Windows PowerShell**.
2. Copy this line, right-click in PowerShell to paste it, and press **Enter**:

   ```powershell
   irm https://raw.githubusercontent.com/colepurbaugh/undergrowth-releases/main/get-undergrowth.ps1 | iex
   ```

<details>
<summary>Installing without PowerShell</summary>

Download the file ending in `win-x64.tar.gz` from the
[newest release](https://github.com/colepurbaugh/undergrowth-releases/releases/latest).
Make a folder called `Undergrowth` in your user folder, open a Command Prompt
in it, and unpack the file (with the version number of the one you
downloaded):

```
tar -xzf "%USERPROFILE%\Downloads\undergrowth-3.12.3-win-x64.tar.gz"
```

Open the folder it made and double-click **Start Undergrowth.cmd**. After
that, start it with **Undergrowth.cmd** in the `Undergrowth` folder.
</details>

## <img src="../images/icons/download.svg" width="32" align="absmiddle" alt=""> 2. Let it install

It downloads the newest version and sets it up. It's done when it says
**Undergrowth is installed**. Close PowerShell.

<img src="../images/install-windows-done.png" width="736" alt="PowerShell after the pasted line: green lines for finding, downloading, unpacking and adding the icon, then Undergrowth is installed">

## <img src="../images/icons/computer.svg" width="32" align="absmiddle" alt=""> 3. Open Undergrowth

Double-click the **Undergrowth** icon on your desktop. A window opens, and
Undergrowth opens in your browser.

**Keep that window open.** Closing it stops Undergrowth.

**That's it.** Next, take
[a first look around](../learn/getting-started.md#a-first-look-around).

## Good to know

- **Your records** are kept in the `Undergrowth` folder in your user folder,
  and are still there next time.
- **Updates:** open **Data** and press **Update**. See [Updates](updates.md).

### Sharing with a phone or another computer

At first Undergrowth only answers this computer. To share on your Wi-Fi, make
a file called `settings.txt` in the `Undergrowth` folder with this line in it:

```
UG_HOST=0.0.0.0
```

Start Undergrowth again. When Windows asks about Node.js and its firewall, tick
**Private networks** and press **Allow**. Then introduce them from
**Nodes → + Add Node**. See [Sharing between computers](../dashboard/sharing.md).

## Troubleshooting

### <img src="../images/icons/terminal.svg" width="24" align="absmiddle" alt=""> Installing

| What you see | What to do |
|---|---|
| Red text saying *running scripts is disabled* | Paste the line itself, starting with `irm`, not a `.ps1` file. |
| *Couldn't find the newest version on GitHub* | Check the computer is on the internet, then paste the line again. |
| *Undergrowth is already installed* | It is. Double-click the icon, and update from the Data page. |
| Windows says it protected your PC | Press **More info**, then **Run anyway**. |

### <img src="../images/icons/computer.svg" width="24" align="absmiddle" alt=""> Opening Undergrowth

| What you see | What to do |
|---|---|
| *address already in use* | Undergrowth is already running in another window. Use that one, or close it first. |
| The browser says it can't connect | Check the Undergrowth window is still open. |

Still stuck? Take a photo of the window and send it to whoever set you up.
