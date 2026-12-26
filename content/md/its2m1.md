## Start here: what is this module about?

This module covers the Windows problems customers call about most: **screens and power**, **accessibility**, **security and updates**, **cloud backup**, and **startup problems**. Think of each topic as a question a user asks you on the phone.

> 🧠 **In one sentence:** Check display and power problems **from simple to complex** (power, cable, input, settings, driver); know **where** the accessibility tools are; keep Windows, drivers and apps **updated** (and **roll back** a bad driver); protect data with **BitLocker** and **cloud backup**; and fix startup problems with the **boot order** and **Safe Mode**.

You will learn:

1. **Display and power** problems.
2. **Accessibility** features.
3. **Security and updates**: BitLocker, Windows Update, drivers, cache, Task Manager.
4. **Cloud backup**: OneDrive, Google Drive, Dropbox.
5. **Boot and startup** problems.

## 1. Display and power

### Display problems

![Power → cable → input → Windows → driver](img/its2m1-display.svg)

Start with the **basics**: is the monitor **on**? Are the cables (**HDMI, DisplayPort, USB-C**) firm at **both ends**? Using a **docking station**? Is it powered?

*Example:* a designer's **right monitor stays black**. Check the power light → the cable → does Windows see it (**Settings › System › Display › Identify / Detect**)?

| Symptom | Check |
| --- | --- |
| Power but **no image** | Cable, **input source** on the monitor, connection |
| **Flickering** | Cable, **refresh rate**, **graphics driver** |
| **Dim** image | Brightness, power-saving setting |
| Dead pixels / wrong colours | The monitor itself, colour profile |
| Distorted / wrong size | **Resolution** and **scaling** |

### Power management

**Settings › System › Power & Battery**: power mode (**Best Performance / Balanced / Best Power Efficiency**), screen timeout, sleep, which apps use the most battery, battery warnings, hibernation.

| Customer says… | Usual cause → fix |
| --- | --- |
| Won't **wake from sleep** | Driver or setting → update driver, change power setting |
| **Battery drains** fast | Background app, power mode → close app, set Balanced |
| Screen **dims** unexpectedly | Power-saving setting |
| **Shuts down when unplugged** | Battery or power setting |
| **Fan** runs all the time | Busy background app (check Task Manager) |

??? A second monitor stays black. What do you check first? :: The **basics**: monitor **power**, the **cable** at both ends, the **input source**. Then Windows **Display › Detect**.
??? A laptop battery drains fast. Name two things to check. :: The **power mode** (e.g. Balanced) and **which app uses the most battery**.

## 2. Accessibility

Windows 11 has tools for people with **vision, hearing, dexterity, mobility or communication** needs, in **Settings › Accessibility**.

![Vision, hearing, interaction](img/its2m1-accessibility.svg)

| Group | Tools |
| --- | --- |
| **Vision** | Text size, mouse pointer size/colour, **Magnifier**, colour filters, contrast themes, **Narrator** (screen reader) |
| **Hearing** | Audio settings, **visual alerts** for sounds, **captions**, **Mono audio** |
| **Interaction** | **On-Screen Keyboard** (Win + Ctrl + O), Touch Keyboard, touch/touchpad **gestures** (pinch to zoom, swipe, three-finger swipe) |

- **Mono audio**: Windows plays stereo by default. A user with **one earbud** misses half the sound; mono sends **both channels to one speaker**.
- **On-Screen Keyboard**: helps users who can't use a keyboard, **and you** when a physical keyboard is broken.

> 💡 **Your job:** know **where** the tools are so you can guide users quickly. You don't need to remember every option.

*Example:* "I can't read the text." → **Settings › Accessibility › Text size**; still too small → offer the **Magnifier**.

??? A user listens with only one earbud and misses parts of videos. Which setting helps? :: **Mono audio**.
??? The physical keyboard is broken and you need to type a password. What can you use? :: The **On-Screen Keyboard** (Win + Ctrl + O).

## 3. Security and updates

### BitLocker

**BitLocker** = Microsoft's **full-disk encryption**. Without the password, PIN, USB key or **TPM** chip, a thief can't read the drive. **BitLocker To Go** encrypts **USB sticks**. Location: **Control Panel › System and Security › BitLocker Drive Encryption**.

### Windows Update

![Quality, feature, driver/firmware, optional](img/its2m1-updates.svg)

| Update type | What |
| --- | --- |
| **Quality** | Monthly **security and reliability** fixes, usually on **Patch Tuesday** (2nd Tuesday) |
| **Feature** | **Big** updates with new functions (e.g. Windows 10 → 11) |
| **Driver / firmware** | For hardware parts |
| **Optional** | Installed **by hand** |

### Drivers and firmware

A **driver** lets Windows talk to a piece of hardware. Hardware broken after an update? **Device Manager › device › Properties › Driver › Roll Back Driver** (greyed out if no older driver exists). **Firmware** (software built into hardware) updates are rarer and need care: a **failed firmware update can brick** the device.

### Apps, browser cache, Task Manager

- **App updates**: many update themselves; others manually (e.g. Firefox: Menu › Help › About Firefox).
- **Browser cache**: stored images/scripts make pages load faster, but **old or broken cache** causes page errors → **clear it** (Edge: Settings › Privacy, search, and services › Choose what to clear).
- **Task Manager** (**Ctrl + Shift + Esc**): end **frozen programs**, see **CPU/memory** hogs, disable **startup programs** that slow the PC.

??? A printer stopped working right after a driver update. What do you try? :: **Device Manager › Properties › Driver › Roll Back Driver**.
??? When does Microsoft usually release monthly security updates? :: On **Patch Tuesday**, the **second Tuesday** of the month.
??? Which shortcut opens Task Manager directly? :: **Ctrl + Shift + Esc**.

## 4. Cloud backup

Data is lost through **hardware failure**, **accidental deletion** and **cyberattacks**. External drives used to be the standard; today **cloud storage** is most common: files are copied to an internet server and survive a lost or broken laptop.

![Sync to the cloud, restore on a new laptop](img/its2m1-cloud.svg)

| Service | Notes |
| --- | --- |
| **OneDrive** | **Built into Windows**; choose folders (Desktop, Documents, Pictures); syncs automatically; cloud files appear in **File Explorer** |
| **Google Drive** | **15 GB free** (shared across Google services); install Google Drive for Windows from the official page |
| **Dropbox** | **2 GB free** (Basic); install the desktop app from dropbox.com |

*Example:* a customer's laptop is **stolen**. OneDrive was set up → sign in on the new laptop → **Documents are back**.

> ⚠️ Sync is **not** a perfect backup: a file **deleted** or **encrypted by ransomware** on the PC can be synced too. Check the service's **recycle bin / version history**. *(General knowledge.)*

??? Name three common causes of data loss. :: **Hardware failure**, **accidental deletion**, **cyberattacks**.
??? How much free storage does a Google account include? :: **15 GB** (shared across Google services).

## 5. Boot and startup problems

![Power on → firmware → boot order → Windows; boot menu and Safe Mode](img/its2m1-boot.svg)

### Firmware: BIOS and UEFI

| | **BIOS** | **UEFI** |
| --- | --- | --- |
| Era | 1980s | Modern PCs |
| Type | 16-bit, limited | 64-bit, **graphical** |
| Features | Basic | **Large drives**, better **security** |

The firmware checks devices in a set **order** and starts the **first bootable** one.

### Changing the boot order

To install Windows from a **USB stick**: restart, press the firmware key (**F2** often on Dell; **F10, Esc, Delete** on others), find **Boot Order / Boot Priority**, move the USB drive to the top, **save and exit**.

### Safe Mode

**Safe Mode** starts Windows with only **critical parts**, **no third-party drivers** or extra services.

- Problem **gone** in Safe Mode → **third-party software** (driver, app) is probably the cause.
- How: **Settings › System › Recovery › Advanced startup › Restart now** → Troubleshoot › Advanced options › **Startup Settings**.

*Example:* a PC crashes at every start. In Safe Mode it runs fine → **uninstall the newest program** added before the crashes started.

??? A PC crashes normally but works in Safe Mode. What does that suggest? :: **Third-party software** (a driver or program) is probably the cause.
??? Name two differences between BIOS and UEFI. :: UEFI is **64-bit and graphical**, supports **large drives** and has **better security**; BIOS is old, 16-bit, limited.
??? You need to install Windows from a USB stick, but the PC always boots from the hard drive. What do you change? :: The **boot order** in BIOS/UEFI (put USB first).

## Summary: the 7 things to remember

1. Display: **power → cable → input → Windows Detect/resolution → driver**.
2. Power: **Settings › System › Power & Battery**; check battery-hungry apps.
3. Accessibility: **Settings › Accessibility** (Vision, Hearing, Interaction); Narrator, Magnifier, Mono audio, On-Screen Keyboard.
4. **BitLocker** (disk) and **BitLocker To Go** (USB) encrypt data.
5. Updates: **quality (Patch Tuesday), feature, driver/firmware, optional**; **Roll Back Driver** if broken.
6. **Clear cache** for page errors; **Task Manager** (Ctrl+Shift+Esc) for frozen apps and startup items.
7. **Cloud backup** (OneDrive, Google Drive 15 GB, Dropbox 2 GB); boot problems → **boot order** and **Safe Mode**.

## Glossary (English, Deutsch, simple meaning)

| English | Deutsch | Simple meaning |
| --- | --- | --- |
| Display | Anzeige / Bildschirm | The screen |
| Input source | Eingangsquelle | Which cable input the monitor shows |
| Refresh rate | Bildwiederholrate | How often the picture is redrawn |
| Resolution / scaling | Auflösung / Skalierung | Number of pixels / size of items |
| Docking station | Dockingstation | Box that connects a laptop to screens and ports |
| Power mode | Energiemodus | Performance vs battery setting |
| Sleep / hibernation | Energiesparmodus / Ruhezustand | Low-power states |
| Accessibility | Barrierefreiheit | Help for people with disabilities |
| Narrator | Sprachausgabe | Reads text aloud |
| Magnifier | Bildschirmlupe | Zooms the screen |
| Mono audio | Mono-Audio | Both channels in one speaker |
| On-Screen Keyboard | Bildschirmtastatur | Keyboard on the screen |
| BitLocker | BitLocker | Windows drive encryption |
| Encryption | Verschlüsselung | Making data unreadable without a key |
| Patch Tuesday | Patchday | Monthly Microsoft update day |
| Driver | Treiber | Software that makes hardware work |
| Roll back driver | Treiber zurücksetzen | Go back to the older driver |
| Firmware | Firmware | Software built into hardware |
| Cache | Cache / Zwischenspeicher | Stored copies to speed up loading |
| Task Manager | Task-Manager | Shows and ends running programs |
| Cloud backup | Cloud-Backup | Copy of files on the internet |
| Sync | synchronisieren | Keep files the same in two places |
| BIOS / UEFI | BIOS / UEFI | Start-up firmware of a PC |
| Boot order | Bootreihenfolge | Order of devices checked at start |
| Safe Mode | abgesicherter Modus | Windows with only basic parts |

## Interview tip (German)

**Frage:** „Ein Windows-PC stürzt nach jedem Start ab. Was tun Sie?“

**Antwort:** „Zuerst frage ich, was sich zuletzt geändert hat, zum Beispiel ein Update, ein neuer Treiber oder ein neues Programm. Dann starte ich im abgesicherten Modus. Läuft der PC dort stabil, liegt es wahrscheinlich an Drittanbieter-Software oder einem Treiber. Ich deinstalliere das zuletzt installierte Programm oder setze den Treiber im Geräte-Manager zurück. Vor größeren Eingriffen sichere ich die Daten, zum Beispiel über OneDrive, und am Ende dokumentiere ich alles im Ticket.“

**Zusatzfrage:** „Ein Nutzer kann den Text nicht lesen.“ – „Unter Einstellungen › Barrierefreiheit erhöhe ich die Textgröße, sonst biete ich die Bildschirmlupe an.“

## Note

- These notes follow Netacad IT Support Specialist, Course 2 (Operating Systems Support), Module 1, rewritten in simpler words with my own diagrams and self-checks.
- My own additions: the power-problem table wording, the sync-is-not-backup warning and the interview answer.
- Videos, Check Your Understanding items, labs, the interactive tabs I couldn't fully read, and the quiz are not copied.
