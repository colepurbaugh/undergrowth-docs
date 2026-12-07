# Updates

[← Guide](../README.md)

A new version of Undergrowth reaches your computers in one of two ways, and is
only installed when someone presses **Update**. Nothing updates by itself.

## Where new versions come from

- **From your other computers.** Undergrowth computers that are in a cluster
  together pass new versions to each other over Wi-Fi or a cable, with no
  internet. On a boat or in a shed with no internet, one computer that has the
  new version is enough.
- **From the internet.** Once a day, each computer also looks at
  [undergrowth-releases](https://github.com/colepurbaugh/undergrowth-releases/releases)
  on GitHub. This is on to begin with, and can be switched off on the Data page.
- **From a file.** A version can also come on a USB stick or by email:
  **Choose a file…** on the Data page takes it.

However it arrives, a computer only takes a version **signed by Undergrowth's
developer**. Each version is signed with a key only the developer has, and
every copy of Undergrowth knows how to check that signature. A changed or
made-up file is refused, wherever it came from.

## Updating

Open **Data** and look under **Software**:

- **This computer runs** and **Newest signed version seen**.
- A table of your computers: each one's name, its version, and what it runs on.
- **Update to …** installs the newest version on this computer.
- **Update all** installs it on every computer in the table that can take it,
  in one go.

Press it, and say yes when it asks. The computer unpacks the new version beside
the old one, starts it, and checks it answers. That takes under a minute, and
the page comes back by itself. The version at the top of every screen has gone
up, and your records are as they were.

If the new version doesn't start, the computer goes back to the one it had,
and the Data page says what went wrong.

## Going back

**Undo update** goes back to the version the computer ran before. Use it if
something works worse after an update. Records made in the meantime are kept.

## Look now

With **Also look for new versions on the internet** switched on, **Look now**
looks straight away instead of waiting for the daily look. The line beside it
says when it last looked and what it found.

## What is updated by hand

The Data page lists these, with their versions, but can't update them yet:

- **The Android app.** Download the newest app and install it over the old one:
  see [Installing on Android](install-on-android.md#getting-the-newest-version).
- **ESP32 boards** (Undergrowth Lite).
- **Computers on a version from before updates** (3.10 and earlier). Install
  the newest version on them once, the same way as on a new computer, and they
  update from the Data page after that.

## For whoever makes releases

Releases are made on the developer's Windows PC with `release\Make a release.cmd`
in Undergrowth's code. It builds the Windows, Linux and Raspberry Pi versions
and signs them with the release key. It also builds the Android app, signed
with the app's own key. Then it offers to put them all on GitHub, and to back
both keys up on a drive you pick. `release/README.md` in the code says what it
needs.

Lose the release key and all its copies, or its password, and no new version
can be signed that your computers will take. Each would then have to be
updated by hand once, to a new key. Lose the Android app's key, and every phone
has to uninstall the app, losing its records, to take a new version.
