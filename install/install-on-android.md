# Installing on Android

[← Guide](../README.md)

This page puts the Undergrowth app on an Android phone or tablet. The app is
the full Undergrowth, the same as on a computer: it keeps its own records, and
places itself on the map with the phone's GPS and compass. It takes about ten
minutes.

Undergrowth isn't in the Play Store yet. You download the app from
Undergrowth's releases on GitHub, and Android asks you to allow that once. No
account is needed.

## What you need

- An Android phone or tablet with **Android 8 or newer**, and a 64-bit
  processor. Nearly every phone made since 2017 has one. See
  [Hardware compatibility](hardware-compatibility.md#phones-and-tablets).
- About 200 MB free.

## Installing

1. On the phone, open the browser (Chrome, for example) and go to the newest
   release:

   **https://github.com/colepurbaugh/undergrowth-releases/releases/latest**

2. Under **Assets**, press the file ending in **.apk**, such as
   **undergrowth-3.11.2.apk** (the number is the version). The other files
   there are for computers. If the browser asks whether to keep the file,
   press **Download anyway**.
3. When it has downloaded, press **Open** in the browser, or find the file in
   the **Files** app under **Downloads**.
4. Android says the browser isn't allowed to install apps. Press
   **Settings**, turn on **Allow from this source**, and go back.
5. Press **Install**. If Google Play Protect says it doesn't recognise the
   app, press **More details**, then **Install anyway**.
6. Press **Open**.

The **Undergrowth** icon is now with the phone's other apps.

## The first time it opens

1. It asks for this phone's **location**. Choose **Precise** and **While
   using the app**. That's how it puts the phone on the map.
2. On Android 13 and newer it asks to send **notifications**. Allow it: the
   notification is how Undergrowth keeps running with the screen off.
3. The **Nodes** page opens. The phone is already a node, named after its
   model, such as *Pixel 2*. On the **Map** it has an arrow pointing where the
   top of the phone faces.

To give it your own name, open **⚙**, press **Configure This Node**, and
change **Map Name**.

To look around, follow [A first look around](../learn/getting-started.md#a-first-look-around).

## Using it

While Undergrowth is open, a notification says **Undergrowth is running**. It
keeps recording the phone's position and sharing with your other computers,
even with the screen off.

- **Stop** in that notification closes Undergrowth completely.
- Pressing the **Undergrowth** icon starts it again.
- It doesn't start by itself when the phone turns on.

Your records are kept inside the app on this phone, and are still there next
time.

**Uninstalling the app deletes them.** To keep a copy first, archive them on
the [Data](../dashboard/data.md) page.

## Getting the newest version

Download the newest app the same way, from
**https://github.com/colepurbaugh/undergrowth-releases/releases/latest**, open
it, and press **Update**. Your records stay as they are. The version number at
the top of every screen should have gone up. The [Data](../dashboard/data.md) page's
**Software** section shows when a newer version is out, but can't install the
app for you yet.

Don't uninstall the old app first. Updating keeps everything; uninstalling
doesn't.

## Sharing with your other computers

The app listens on the phone's Wi-Fi, so Undergrowth computers on the same
network find it by themselves: they show in **Nodes**, locked until they're
introduced. Introduce them from **Nodes → + Add Node**, which puts them in an
authentication cluster together. Until then they share nothing. See
[Sharing between computers](../dashboard/sharing.md).

## If something goes wrong

| What you see | What to do |
|---|---|
| There's no *.apk* file under **Assets** | Press **Show all assets**. If there still isn't one, go back to the list of releases and use the newest one that has it. |
| *There was a problem parsing the package* | The download didn't finish, or the phone is older than Android 8. Download it again. |
| *App not installed* or *conflicts with an existing package* | There's already an Undergrowth app that was signed differently, such as one built on another computer. Don't uninstall it before archiving its records, and ask whoever set you up. |
| The phone isn't on the map | Android **Settings → Apps → Undergrowth → Permissions → Location**: choose **Allow only while using the app** and **Use precise location**. Then go outside, or near a window. |
| The arrow points the wrong way | Wave the phone in a figure 8 to settle its compass. |
| Undergrowth stops on its own | Android **Settings → Apps → Undergrowth → Battery**: choose **Unrestricted**. |
| The screen is blank after opening | Wait a few seconds; the first start after installing or updating takes longest. If it stays blank, press **Stop** in the notification and open it again. |

If none of these fit, take a screenshot and send it to whoever set you up.

## Making a release

This part is for whoever builds the app. The app is built on a Windows
computer with the Android tools set up (`android/build-app.mjs` in the
Undergrowth code lists them), as part of the release for every other computer.

Double-click `release\Make a release.cmd` and pick **Android app**, or **All
four** to make the computers' bundles too. When it offers to put the release on
GitHub, the app goes onto the same release page, where phones download it.

Every version must be signed with **the same key**,
`%LOCALAPPDATA%\Android\undergrowth.keystore`. A phone only updates to an app
signed with the key it already has. Signed with any other key, the old app has
to be uninstalled first, and the phone's records go with it. So never make a
new one, and keep a copy away from this computer: in Make a release, **Back up
the release key and the Android app's key** copies both keys onto a thumb drive
or backup drive you pick.
