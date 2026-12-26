## Start here: what is this module about?

These are the everyday help-desk calls: "I can't log in", "I can't see the shared folder", "the printer doesn't print", "my headset/webcam doesn't work". Don't memorise every menu; learn the **logic**: **what changed?**, **check the simplest cause first**, then the next layer.

> 🧠 **In one sentence:** Company sign-ins go through a **directory service** (**Active Directory**), whose **groups** decide which **shared drives** and **Group Policy** settings a user gets; lockouts often come from an **old saved password** somewhere; and peripherals are fixed **connection → hardware → queue → restart → driver → permissions**.

You will learn:

1. **Directory services**, MFA, **shared and cloud drives**, **Group Policy**.
2. **User account** problems: resets and lockouts.
3. **Peripherals**: printers, scanners, audio, input devices, webcams, conferencing, external drives.

## 1. Directory services and shared drives

A **directory service** stores **users, computers and group memberships** in one central place. In Windows networks this is usually **Active Directory (AD)**, running on a **domain controller**.

![PC signs in at the domain controller, gets groups, shares and policies](img/its3m1-ad.svg)

When a user signs in, AD **checks the password** and tells the PC **which groups** the user is in. The **groups** decide which **shared folders** and **settings** they get.

### MFA

**Multifactor authentication** adds a second proof, e.g. a code from a phone app. *Problem:* the right password, but the code never arrives → check the **phone's time**, **resend** the code, check the **authenticator app** is linked to the **right account**.

### Shared and cloud drives

| Type | What | Typical problem → fix |
| --- | --- | --- |
| **Shared drive** | Folder on a server, often **mapped** as a drive letter: `Z:` → `\\fileserver\marketing` (protocol **SMB**) | Not visible → user **not in the right group** or **server unreachable**. Check **group membership** before changing the path |
| **Cloud drive** (OneDrive, Google Drive, SharePoint) | Files in the cloud, **synced** to the PC | **Sync error icon** → pause/resume sync, or sign out and in; desktop app must be signed in to the **correct account** |

### Group Policy

**Group Policy** pushes settings from AD to computers. To apply changes **now** instead of waiting:

```
gpupdate /force
```

Then **sign out and in** if the change affects the user profile.

*Course scenario ("Midnight Patch"):* a policy push fails for some users → work from the symptoms, check the computers are in the right **organizational unit (OU)**, then force an update.

> 💡 `gpresult /r` shows which policies were actually applied to a user and PC. *(General knowledge.)*

??? A user can't see the Marketing share, but colleagues can. What do you check first? :: The user's **group membership** in Active Directory.
??? A new policy isn't showing on a PC yet. Which command applies it now? :: **gpupdate /force** (then sign out and in if needed).
??? Which protocol is used for Windows file shares? :: **SMB**.

## 2. User account problems

| Problem | What to do |
| --- | --- |
| **Password reset** | **Local** account → reset on the PC. **AD** account → reset in the directory by an admin. **Always verify the user's identity first** |
| **Account lockout** | Too many wrong attempts → locked for a set time. Find the **source** of the attempts, then **unlock** |
| **Can't reach a resource** | Find the **scope**: one user, one group, or everyone? |

![Old phone with a saved password keeps locking the account](img/its3m1-lockout.svg)

*Example:* a user's **phone keeps trying an old saved password** in the background and **locks the account** again and again. Unlocking alone won't help: **update the password on the phone**.

![One user vs many users](img/its3m1-scope.svg)

> ⚠️ **Social engineering alert:** a caller who "forgot the password" may not be the real user. **Verify identity** before any reset. *(Links to Network Technician Course 4, Module 2.)*

??? A user's account gets locked every morning, even after you unlock it. Likely cause? :: A device (phone, old laptop, mapped drive) still uses an **old saved password**: find the **source**.
??? Only one user can't open the file server; 50 colleagues can. Server problem or user problem? :: Most likely the **user** (account, group, local settings), since everyone else works.

## 3. Peripherals

A **peripheral** is any device connected to the computer: printer, scanner, headset, keyboard, mouse, webcam… via **USB, Bluetooth, Wi-Fi or the network**.

### Printers, scanners, fax

![Connection → hardware → queue → restart → driver](img/its3m1-printer.svg)

| Device | Common problems | Fix |
| --- | --- | --- |
| **Printer** | No connection, **paper jam**, **full/stuck print queue**, empty **toner** | **Clear the queue**, restart printer and the **print spooler** service, check the **driver** |
| **Scanner** | Blurry or cropped scans; scan lands in the wrong folder | Clean the **glass**, check **scan settings**; change the **default save location** |
| **Fax** | Won't send | **Phone line** or **fax settings**, not usually the PC |

A **multifunction device (MFD)** prints, scans, copies and faxes.

> 💡 Restart the spooler from an admin prompt: `net stop spooler` then `net start spooler`. *(General knowledge.)*

### Audio and input devices

| Device | Check |
| --- | --- |
| **Headphones** | **How** do they connect? Wired: plug fully in the **right port**. Wireless: **paired and charged** |
| **Microphone** | Right **input device** in sound settings, **mute** button, Bluetooth pairing |
| **Keyboard** | Wired: plugged in. Wireless: **paired**, batteries. Dead after battery change → **re-pair** |
| **Mouse** | Dead/jumping/too fast → **sensor**, **surface**, **pointer speed** setting |
| **Touchscreen / whiteboard** | Touches in the wrong spot → **recalibrate**, check the **display driver** |

### Teleconferencing, webcams, external drives

- **Teleconferencing tools:** **Webex, Zoom, Microsoft Teams**. All-in-one units (e.g. **Cisco Desk** devices) won't join → check the **network** and the **account** they're signed in to.
- **Webcam:** **permission blocked** in the app, camera **in use by another program**, missing **driver**.
- **External drives** (USB stick, HDD, SSD, optical, **NAS**): connection, driver conflict, **formatting**, hardware failure. Check **Disk Management** first: does the drive appear at all?

??? A printer shows "online" but prints nothing. What do you check first? :: The **print queue** for **stuck jobs**; then restart the printer and **spooler**, then the **driver**.
??? A webcam works in the Camera app but not in Teams. Likely causes? :: Teams has **no camera permission**, or another program is **using** the camera.
??? An external disk doesn't show in File Explorer. Where do you check if Windows sees it at all? :: **Disk Management**.

## Summary: the 6 things to remember

1. **Active Directory** stores users, computers, groups; **groups** decide shares and settings.
2. **MFA** problems: phone time, resend, right account.
3. Shares are **mapped** (`Z:` → `\\server\share`, SMB); check **group membership**; cloud drives: **sync** and the right account.
4. **gpupdate /force** applies Group Policy now.
5. Resets: **verify identity**; lockouts: find the **source** (old saved password).
6. Peripherals: **connection → hardware → queue → restart (spooler) → driver → permissions**; Disk Management for drives.

## Glossary (English, Deutsch, simple meaning)

| English | Deutsch | Simple meaning |
| --- | --- | --- |
| Directory service | Verzeichnisdienst | Central list of users, computers, groups |
| Active Directory (AD) | Active Directory | Microsoft's directory service |
| Domain controller | Domänencontroller | Server running AD |
| Group | Gruppe | Set of users with the same rights |
| Organizational unit (OU) | Organisationseinheit | Folder in AD for policies |
| Group Policy | Gruppenrichtlinie | Settings pushed from AD to PCs |
| MFA | Multi-Faktor-Authentifizierung | Extra proof besides the password |
| Shared drive | Freigabe | Server folder many users open |
| Mapped drive | Netzlaufwerk | Share shown as a drive letter |
| SMB | SMB | Windows file-sharing protocol |
| Cloud drive | Cloud-Speicher | Online storage that syncs |
| Password reset | Passwortrücksetzung | Setting a new password |
| Account lockout | Kontosperrung | Blocked after failed logins |
| Peripheral | Peripheriegerät | Device connected to the PC |
| Multifunction device (MFD) | Multifunktionsgerät | Print, scan, copy, fax |
| Print queue | Druckwarteschlange | Waiting print jobs |
| Print spooler | Druckspooler | Windows service that manages printing |
| Paper jam / toner | Papierstau / Toner | Stuck paper / laser printer powder |
| Driver | Treiber | Software that controls a device |
| Pairing | Kopplung | Connecting via Bluetooth |
| Calibrate | kalibrieren | Adjust (e.g. touch position) |
| Teleconferencing | Videokonferenz | Meeting with audio and video |
| NAS | NAS | Storage box on the network |
| Disk Management | Datenträgerverwaltung | Windows tool for drives |

## Interview tip (German)

**Frage:** „Ein Benutzer kann nicht auf das Netzlaufwerk zugreifen. Wie gehen Sie vor?“

**Antwort:** „Ich frage zuerst, was sich geändert hat und ob andere Kollegen betroffen sind. Ist es nur er, prüfe ich sein Konto: Ist es gesperrt, ist er in der richtigen AD-Gruppe, stimmt der Pfad zur Freigabe? Bei einer neuen Gruppenmitgliedschaft oder Richtlinie führe ich gpupdate /force aus und lasse ihn sich neu anmelden. Sind viele betroffen, prüfe ich den Server und das Netzwerk. Vor jedem Passwort-Reset überprüfe ich die Identität des Anrufers.“

**Zusatzfrage:** „Drucker druckt nicht.“ – „Verbindung und Papier prüfen, Druckwarteschlange leeren, Drucker und Spooler-Dienst neu starten, dann den Treiber prüfen.“

## Note

- These notes follow Netacad IT Support Specialist, Course 3 (Security and Connectivity Support), Module 1, rewritten in simpler words with my own diagrams and self-checks.
- Several course answers were behind click-to-expand boxes; those fixes are general good practice, not copied answers. My own additions: `gpresult /r`, the spooler commands and the social-engineering link.
- Videos, labs, Packet Tracer activities, Check Your Understanding items and the quiz are not copied.
