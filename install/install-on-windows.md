# Installing on Windows

[← Guide](../README.md)

This page puts Undergrowth on a Windows 10 or 11 computer. You paste one line,
and after that everything is a double-click. It takes a few minutes, and the
computer needs internet while it downloads.

## What you need

- A Windows 10 or 11 computer (64-bit) with internet.
- Nothing else. No account, and no administrator password.

## Installing

1. Open the Start menu, type **PowerShell**, and open **Windows PowerShell**.
2. Copy this whole line, paste it into PowerShell with a right-click, and
   press **Enter**:

   ```powershell
   irm https://raw.githubusercontent.com/colepurbaugh/undergrowth-releases/main/get-undergrowth.ps1 | iex
   ```

3. Wait. It downloads the newest version (about 75 MB) and unpacks it. Green
   lines say what it's doing. It's done when it says
   **Undergrowth is installed**. Close PowerShell.

There is now an **Undergrowth** icon on the desktop and in the Start menu.

### Without PowerShell

Download the file ending in **win-x64.tar.gz** from
**https://github.com/colepurbaugh/undergrowth-releases/releases/latest**, make
a folder for Undergrowth (such as `Undergrowth` in your user folder), and
unpack the file into it. Windows' own `tar` does it, in a Command Prompt opened
in that folder:

```
tar -xzf "%USERPROFILE%\Downloads\undergrowth-3.11.2-win-x64.tar.gz"
```

Then open the `undergrowth-3.11.2` folder it made and double-click
**Start Undergrowth.cmd**. From then on, start it with **Undergrowth.cmd** in
the folder you made.

## Using it

Double-click **Undergrowth**. A window opens, and a few seconds later
Undergrowth opens in the browser at **http://localhost:3001**.

**Leave that window open.** Closing it stops Undergrowth. Everything is kept
in the `Undergrowth` folder in your user folder, and is still there next
time.

To look around, follow [A first look around](../learn/getting-started.md#a-first-look-around).

## Getting the newest version

Open the **Data** page and press **Update** under *Software*. See
[Updates](updates.md).

## Sharing with a phone or another computer

Undergrowth only answers this computer at first. To share with a phone or
another computer on the same Wi-Fi, make a file called `settings.txt` in the
`Undergrowth` folder with this line in it:

```
UG_HOST=0.0.0.0
```

Stop and start Undergrowth. Windows asks whether to let Node.js through its
firewall: tick **Private networks** and press **Allow**. Then introduce the
two from **Nodes → + Add Node**. See [Sharing between computers](../dashboard/sharing.md).

## If something goes wrong

| What you see | What to do |
|---|---|
| Red text saying *running scripts is disabled* | That's for `.ps1` files, not the pasted line. Paste the line itself, starting with `irm`. |
| *Couldn't find the newest version on GitHub* | Check the computer is on the internet, then paste the line again. |
| *Undergrowth is already installed* | It is. Double-click the icon, and update from the Data page. |
| Windows says it protected your PC | Press **More info**, then **Run anyway**. |
| *address already in use* | Undergrowth is already running in another window. Use that one, or close it first. |
| The browser says it can't connect | Check the Undergrowth window is still open. |

If none of these fit, take a photo of the window and send it to whoever set
you up.
