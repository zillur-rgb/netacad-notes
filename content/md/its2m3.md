## Start here: what is this module about?

Phones and tablets are part of almost every support call today. This module covers what makes mobile devices **different**, how to **troubleshoot** them step by step, how to keep them **secure**, how companies **manage** many devices (MDM), app **permissions**, app and email problems, and the **cloud**.

> 🧠 **In one sentence:** Know whether it's **Android or iOS** and which **radio** fails (cellular, Wi-Fi, Bluetooth, NFC, GPS); troubleshoot with the **same steps** as for PCs, **cheapest fix first**; protect devices with **updates, screen locks, biometrics, locator apps, remote lock/wipe** and **MDM**; and give apps **only the permissions they need**.

You will learn:

1. **Mobile device features** and **MDM**.
2. The **troubleshooting process** for mobile devices.
3. **Mobile OS security**.
4. Common **power, connectivity and hotspot** issues.
5. **Apps and permissions**, app and email problems.
6. **The cloud**: providers, services, models.

## 1. Mobile device features

| Topic | What to know |
| --- | --- |
| **OS** | **Android** (Google, many makers) or **iOS** (Apple only). Menus, settings and recovery differ, so ask first |
| **Connections** | **Cellular** (calls + data), **Wi-Fi**, **Bluetooth** (headphones, car), **NFC** (tap-to-pay), **GPS** (location). Each can fail **separately** |
| **Screen rotation** | Uses an **accelerometer/gyroscope**. Not rotating? Usually **Auto-rotate off / orientation lock**, not broken hardware |
| **Calibration / brightness** | **Auto-brightness** uses a **light sensor** (a case can cover it); **Dark Mode** saves battery on **OLED** screens |
| **GPS** | Needs a **clear view of the sky**; indoors it can be off by many metres → go outside or enable **Wi-Fi/cellular location** |

### Mobile Device Management (MDM)

![Admin manages company and BYOD phones](img/its2m3-mdm.svg)

- **BYOD** (Bring Your Own Device): employees use **their own** phone for work. Or **company-owned** devices.
- **Enrolment** = adding a device to MDM.
- MDM can **enforce a passcode**, **install apps**, check **compliance** (updated? secure?), **remote wipe**.
- *Example:* an employee's phone is stolen → the admin wipes **only the work data**.

??? A user says "my phone has no internet". What do you check first? :: **Which connection** is missing: **Wi-Fi or cellular** data (each can fail separately).
??? What does BYOD mean? :: **Bring Your Own Device**: employees use their **own** phone/tablet for work.
??? The screen doesn't turn when the phone is tilted. Most likely cause? :: **Auto-rotate / orientation lock** is turned off.

## 2. Troubleshooting mobile devices

The **same step-by-step method** as for computers. **Protect data first**: repairs can lose data.

| Step | Mobile details |
| --- | --- |
| **Identify the problem** | Open: What happens? Which apps? Which **OS version**? Which **provider**? Closed: Happened before? **Warranty**? **Modified** (rooted/jailbroken)? |
| **Probable cause** | No cellular connection, **OS out of date**, battery empty, **forgotten passcode**, apps not updated, **storage full**, wrong settings |
| **Research** | Help-desk repair logs, colleagues, manufacturer FAQs, manuals, forums |
| **Implement** | **Cheapest and safest first** |
| **Observe** | Reboot, browse on **mobile data**, connect **Wi-Fi**, **call**, **text**, take a **photo**, open apps |
| **Document** | What you did, **parts used**, **time taken**, resolved or **escalated** |

![Restart → free storage → update → reinstall → reset](img/its2m3-fix-order.svg)

*Example:* "My phone is slow" → you learn **three new apps** were installed last week.

??? Which fix do you try first: factory reset or restart? :: **Restart**: cheapest and safest. A reset is the **last resort** (after a backup).
??? After a fix, how do you check the phone works? :: Test everything: **mobile data, Wi-Fi, a call, a text, a photo, the apps**.

## 3. Mobile OS security

- **OS updates** add features and **patch security holes**: one of the best protections.
- **Screen locks**: **PIN/passcode**, **pattern**, **fingerprint**, **face**.
- **Failed login limits**: many devices **lock or wipe** after too many wrong tries. On Android, forgetting the **Google account** on the phone can make recovery very hard.
- **Biometrics** are hard to copy but can fail with **dirty sensors**: always set a **backup PIN**.

### Locator apps, remote lock and wipe

![Locate → sound and message → lock → wipe](img/its2m3-lost.svg)

- **Find My (iOS)** / **Find My Device (Android)**: **locate**, **play a sound**, **show a message**, **lock**.
- Must be **set up before** the loss, and the device must be **on and online**.
- *Example:* phone lost on a busy train → **lock** it, **show a contact number**, **wipe only if** it can't be recovered.

??? Why should you set a backup PIN even with fingerprint unlock? :: Biometrics can **fail** (dirty sensor, wet fingers): the PIN is the fallback.
??? When is a remote wipe the right choice? :: When the device **can't be recovered**; first try locate, message and lock.

## 4. Common issues

| Area | Problems | Checks |
| --- | --- | --- |
| **Security** | Unwanted Bluetooth pairing, app leaking data, locked out, account used by someone else, app with **root access**, tracking/camera/mic without permission | **App permissions**, remove unknown **Bluetooth** devices, review **account logins**, **update the OS** |
| **Power** | Won't turn on, drains fast, won't charge, **overheats** | **Charger and cable**, battery-heavy apps, faulty battery, **out of direct sun** |
| **Connectivity** | Wi-Fi, cellular, Bluetooth, NFC, GPS | Check **each connection separately** |

### Hotspot

A phone can **share its internet** as a **hotspot**.

![Can't connect vs connected but no internet](img/its2m3-hotspot.svg)

| Symptom | Check |
| --- | --- |
| Others **can't connect** | Hotspot **on**? Right **password**? |
| Connected but **can't browse** | **Mobile signal**? **Data limit** (hotspot may have a separate, lower limit)? |

??? Laptops connect to a phone's hotspot but can't open websites. Name two things to check. :: The phone's **mobile data signal** and the **hotspot data limit**.
??? A phone gets very hot in the car. What do you advise? :: Move it **out of direct sun**, close **heavy apps**; check the battery if it continues.

## 5. Apps and permissions

- **Built-in apps** (communication, media, utilities, system, personal) and **installed apps** from an **app store**.
- Common permissions: **location** (maps, rides), **camera** (photos, scanning), **microphone** (calls, voice notes), **storage**, **contacts**.

**Best practices:**

- **Deny** permissions that **don't match** the app's purpose (why would a flashlight app need your contacts?).
- Prefer **"While Using the App"**: it ends when the app closes.
- **Review** permissions regularly; remove unneeded ones.

**Collaboration apps:** **Microsoft Teams, Cisco Webex, Google Workspace, Zoom** (chat, video, files, channels).

| Problem | Fix |
| --- | --- |
| **App**: slow, battery drain, connectivity, eats storage, broken after OS update | Close and reopen, **clear cache**, **update/reinstall**, **free storage**, check **OS version** |
| **Email**: wrong account settings (**server names, ports, security**), offline, **sync off** or interval too long, attachments won't open | Re-check **account and sync settings** and the connection |
| **Collaboration**: dropped calls, lag | Better **connection**; **camera/mic permissions**; updates; **notification** settings |

??? A flashlight app asks for access to contacts. What do you do? :: **Deny** it: the permission doesn't match the app's purpose.
??? A Teams call has no video on a new phone. What do you check? :: The app's **camera (and microphone) permissions**.

## 6. The cloud

| Provider | Strength |
| --- | --- |
| **AWS** (Amazon) | **Market leader**, widest range of services |
| **Microsoft Azure** | Strong for companies already using **Microsoft** |
| **Google Cloud Platform** | Strong in **data and analytics** |

![Who manages what in IaaS, PaaS, SaaS](img/c2m02-service-models.svg)

- **SaaS**: ready apps in the browser (e.g. **Gmail**).
- **PaaS**: platform for developers (e.g. a hosted database).
- **IaaS**: virtual servers, storage, networks you manage (e.g. a **rented virtual server**).
- **Models**: **public** (shared, pay per use), **private** (one organisation, more control and cost), **hybrid** (mix), **community** (shared by organisations with the same needs).

??? Gmail is which cloud service type? :: **SaaS**.
??? A company already uses Microsoft 365 and Windows servers. Which cloud provider fits naturally? :: **Microsoft Azure**.

## Summary: the 7 things to remember

1. **Android vs iOS**; radios: **cellular, Wi-Fi, Bluetooth, NFC, GPS**, each can fail alone.
2. **MDM**: enrolment, passcode, apps, compliance, **remote wipe**; **BYOD** vs company-owned.
3. Same troubleshooting steps; **back up**; **cheapest fix first**; test calls, data, Wi-Fi, apps; document.
4. Security: **updates, locks, biometrics + backup PIN, failed-login limits, locator apps, remote lock/wipe**.
5. Power, connectivity and **hotspot** (password, signal, **data limit**).
6. **Least permissions**, "While Using"; app fixes: cache, update, reinstall, storage; email: settings and sync.
7. Cloud: **AWS, Azure, Google Cloud**; **SaaS/PaaS/IaaS**; **public/private/hybrid/community**.

## Glossary (English, Deutsch, simple meaning)

| English | Deutsch | Simple meaning |
| --- | --- | --- |
| Operating system | Betriebssystem | Main software of the device |
| Cellular | Mobilfunk | Mobile network |
| NFC | NFC | Very short-range radio (tap-to-pay) |
| Accelerometer | Beschleunigungssensor | Detects tilt and movement |
| Auto-brightness | automatische Helligkeit | Brightness from the light sensor |
| MDM | Mobilgeräteverwaltung (MDM) | Managing company phones |
| BYOD | BYOD | Own device used for work |
| Enrolment | Registrierung | Adding a device to MDM |
| Compliance | Konformität / Compliance | Device meets company rules |
| Passcode | Code / PIN | Number that unlocks the device |
| Biometric authentication | biometrische Authentifizierung | Fingerprint or face unlock |
| Locator app | Ortungs-App | Finds a lost device |
| Remote lock / wipe | Fernsperre / Fernlöschung | Lock / erase from far away |
| Hotspot | Hotspot | Phone shares its internet |
| Data plan / limit | Datentarif / Datenlimit | Mobile data allowance |
| Permission | Berechtigung | What an app may access |
| Cache | Cache | Temporary app data |
| Sync | Synchronisation | Same data on several devices |
| Rooted / jailbroken | gerootet / gejailbreakt | Security limits removed |
| SaaS / PaaS / IaaS | SaaS / PaaS / IaaS | Software / platform / infrastructure as a service |
| Public / private / hybrid cloud | Public / Private / Hybrid Cloud | Shared / own / mixed cloud |
| Escalate | eskalieren | Pass to a higher level |

## Interview tip (German)

**Frage:** „Ein Mitarbeiter hat sein Firmenhandy im Zug verloren. Was tun Sie?“

**Antwort:** „Ich handle schnell: Zuerst versuche ich, das Gerät über ‚Wo ist?‘ bzw. ‚Mein Gerät finden‘ oder über das MDM zu orten, lasse einen Ton abspielen und zeige eine Nachricht mit Kontaktnummer an. Dann sperre ich es aus der Ferne. Wenn es nicht wiederzufinden ist, lösche ich per Remote Wipe, bei BYOD nur die Firmendaten. Außerdem lasse ich Passwörter ändern und dokumentiere alles im Ticket.“

**Zusatzfrage:** „Ein Handy ist langsam.“ – „Ich frage, was sich geändert hat, starte neu, gebe Speicher frei, aktualisiere System und Apps und prüfe zuletzt neu installierte Apps.“

## Note

- These notes follow Netacad IT Support Specialist, Course 2, Module 3, rewritten in simpler words with my own diagrams and self-checks. The cloud diagram is shared with Network Technician Course 2, Module 2.
- Some course details were behind click-to-expand boxes or blank screens (security and power scenarios, app issue list, module summary); those parts are written from the readable text and general knowledge. My own additions: the flashlight example, the fix-order diagram and the rooted/jailbroken term.
- Videos, labs, Check Your Understanding items and the quiz are not copied.
