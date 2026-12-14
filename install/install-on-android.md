# Installing on Android

[← Guide](../README.md)

Put the Undergrowth app on an Android phone or tablet in about ten minutes.
It's the full Undergrowth, and it puts the phone on the map with its GPS and
compass.

<table>
<tr><td><img src="../images/icons/download.svg" width="40" alt=""></td><td><b>1 · Download the app</b><br>In the phone's browser</td></tr>
<tr><td><img src="../images/icons/phone.svg" width="40" alt=""></td><td><b>2 · Install it</b><br>Allow it once</td></tr>
<tr><td><img src="../images/icons/pin.svg" width="40" alt=""></td><td><b>3 · Open it</b><br>Allow location, and you're on the map</td></tr>
</table>

> [!TIP]
> **Having trouble?** If any step doesn't go as described, see
> [Troubleshooting](#troubleshooting).

## What you need

<table>
<tr>
<td><img src="../images/icons/phone.svg" width="40" alt=""></td><td><b>Android 8 or newer</b><br>Phone or tablet, 64-bit: nearly every one since 2017. The Pixel 2 is tested; others should work.</td>
<td><img src="../images/icons/wifi.svg" width="40" alt=""></td><td><b>Internet and 200 MB free</b><br>Internet only while it downloads</td>
</tr>
</table>

No account needed. See [Hardware compatibility](hardware-compatibility.md#phones-and-tablets).

## <img src="../images/icons/download.svg" width="32" align="absmiddle" alt=""> 1. Download the app

1. On the phone, open
   **[the newest release](https://github.com/colepurbaugh/undergrowth-releases/releases/latest)**.
2. Under **Assets**, tap the file ending in `.apk`. The other files there are
   for computers. If the browser asks, tap **Download anyway**.

## <img src="../images/icons/phone.svg" width="32" align="absmiddle" alt=""> 2. Install it

Undergrowth isn't in the Play Store yet, so Android asks you to allow it once.

1. When it has downloaded, tap **Open**.
2. Android says the browser isn't allowed to install apps. Tap **Settings**,
   turn on **Allow from this source**, and go back.
3. Tap **Install**. If Play Protect doesn't recognise it, tap **More details**,
   then **Install anyway**.

## <img src="../images/icons/pin.svg" width="32" align="absmiddle" alt=""> 3. Open it

1. Tap **Open**.
2. For **location**, choose **Precise** and **While using the app**. That's how
   it puts the phone on the map.
3. For **notifications** (Android 13 and newer), tap **Allow**. That's how it
   keeps running with the screen off.
4. For **nearby devices** (Android 12 and newer), tap **Allow**. That's how it
   hears Bluetooth thermometers and switches Bluetooth plugs.

<img src="../images/install-android-phones.png" width="754" alt="Three phone screens: 1, Allow from this source turned on; 2, Install Undergrowth, tap Install; 3, location, Precise and While using the app">

**That's it.** The phone is already a node, named after its model, with an
arrow on the map pointing where it faces. Next, take
[a first look around](../learn/getting-started.md#a-first-look-around).

## Good to know

> [!WARNING]
> **Uninstalling the app deletes its records.** To keep a copy, archive them
> on the [Data](../dashboard/data.md) page first. To update, never uninstall:
> install the new app over the old one.

- **Running:** a notification says *Undergrowth is running*, even with the
  screen off. **Stop** in it closes Undergrowth; its icon starts it again. It
  doesn't start by itself when the phone turns on.
- **Updates:** download the new app the same way and tap **Update**. Your
  records stay. The [Data](../dashboard/data.md) page says when a new version is
  out, but can't install the app for you yet.
- **Its name:** open **⚙**, tap **Edit this node**, and change it.
- **Sharing:** Undergrowth computers on the same Wi-Fi find it by themselves,
  locked until they're introduced. Introduce them from **Nodes → + Add Node**.
  See [Sharing between computers](../dashboard/sharing.md).

## Troubleshooting

### <img src="../images/icons/download.svg" width="24" align="absmiddle" alt=""> Downloading and installing

| What you see | What to do |
|---|---|
| No `.apk` file under **Assets** | Tap **Show all assets**. If there still isn't one, use the newest release that has it. |
| *There was a problem parsing the package* | The download didn't finish, or the phone is older than Android 8. Download it again. |
| *App not installed* or *conflicts with an existing package* | An Undergrowth app built on another computer is already on the phone. Don't uninstall it before archiving its records; ask whoever set you up. |

### <img src="../images/icons/pin.svg" width="24" align="absmiddle" alt=""> Using it

| What you see | What to do |
|---|---|
| The phone isn't on the map | **Settings → Apps → Undergrowth → Permissions → Location**: choose **Allow only while using the app** and **Use precise location**. Then go outside, or near a window. |
| The arrow points the wrong way | Wave the phone in a figure 8 to settle its compass. |
| Undergrowth stops on its own | **Settings → Apps → Undergrowth → Battery**: choose **Unrestricted**. |
| **+ Add Node** says Undergrowth isn't allowed to find nearby devices | **Settings → Apps → Undergrowth → Permissions → Nearby devices**: **Allow**. On Android 11 and older, it's **Location** instead. |
| The screen is blank after opening | Wait a few seconds: the first start after installing or updating takes longest. If it stays blank, tap **Stop** in the notification and open it again. |

Still stuck? Take a screenshot and send it to whoever set you up.
