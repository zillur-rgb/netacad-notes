## Start here: what is this module about?

Good technicians **don't guess**. They follow a **clear process**. This module teaches the **8-step troubleshooting process**, how to help users **remotely**, how to **research** a problem (AI, search, forums, knowledge bases), and how to fix common **application and email** problems.

> 🧠 **In one sentence:** Back up the data, then **define → gather → probable cause → plan → change one thing → observe → repeat if needed → document**; support users remotely with screen sharing; research with **AI, precise searches, forums and knowledge bases** (and check the answers); install apps from **official sources**.

> 🧠 **Picture:** a **doctor**: symptoms first (define, gather), then a diagnosis (probable cause), a treatment plan, one medicine at a time, check if it works, and write it in the patient file.

You will learn:

1. The **8 steps** of troubleshooting.
2. **Remote access** support.
3. **Researching** with AI and other tools.
4. Common **application issues**.

## 1. The troubleshooting process

![Eight steps with a loop from step 7 back to step 1](img/its1m2-eight-steps.svg)

Problems come from **user reports** or **preventive maintenance**.

> ⚠️ **Protect the data first.** Before repairs like **replacing a hard drive** or **reinstalling the OS**, make a **backup**. Lost data can be a disaster for the user or the company.

| Step | What you do |
| --- | --- |
| **1. Define the problem** | What exactly happens? Error message? **Scope**: one device or many? One place? |
| **2. Gather information** | **When** did it start? Did it ever work? **What changed** (update, new program)? |
| **3. Identify a probable cause** | **Obvious and easy causes first**, then complex ones; use logs, notes, research. Test **one theory at a time** |
| **4. Plan** | Exact steps **plus a backup plan** |
| **5. Make changes** | **One change at a time**, so you know what fixed it |
| **6. Observe the results** | Fixed? Stable? Test the **whole** result |
| **7. Not fixed? Repeat** | Back to step 1; look for missed details (firewall, hardware…) |
| **8. Document** | Original issue, steps taken, final solution |

**Good habits when gathering information:** ask **direct** questions, **no jargon**, **don't talk down** to the user, **never accuse** them.

### The course example

![Laptop fails, phone and PC work: the laptop is the problem](img/its1m2-wifi-case.svg)

A teacher's **laptop** won't connect to the school Wi-Fi, but her **phone** and the **classroom PC** work. So the Wi-Fi itself is fine: the problem is **the laptop**.

- **Plan:** update the **Wi-Fi driver** → test. Still broken → **reset network settings** → test.
- **Document:** "Laptop couldn't connect to Wi-Fi. Updated Wi-Fi driver and reset network settings. Laptop connects."

??? Why change only one thing at a time? :: So you **know which change** fixed the problem.
??? What must you do before replacing a hard drive or reinstalling the OS? :: **Back up the data**.
??? Only one laptop has no Wi-Fi; all other devices work. Where is the problem likely? :: On **that laptop** (driver, settings, hardware), not the Wi-Fi network.

## 2. Remote access support

**Remote access software** lets you work on a user's device **over the internet** as if you were sitting next to it.

![Technician ↔ user's computer: screen sharing and file transfer](img/its1m2-remote.svg)

- **Screen sharing**: see the user's screen live.
- **File transfer**: move files between the computers.
- **Why:** solve problems far away **without travelling**.

**How it works:** 1. install/set up the tool → 2. **user accepts** the session → 3. work on the device → 4. **end the session**.

### Prepare first

- **Understand the problem**: What's the issue? Since when? Anything installed recently? What have you tried already?
- Make sure the tool works on **both** devices.
- **Tell the user what will happen** during the session.

### Tools mentioned in the course

**Microsoft Remote Desktop**, **Windows Remote Assistance**, **Cisco Webex**, **Remote Desktop for macOS**. (pcAnywhere appears in older exam material, but support ended in **2014**.) Other common tools *(general knowledge)*: TeamViewer, AnyDesk, Quick Assist.

??? Before a remote session, what should you tell the user? :: **What will happen** during the session (and get their **acceptance**).
??? Name the two main features of remote access software. :: **Screen sharing** and **file transfer**.

## 3. Researching a problem

![AI, search engines, forums, knowledge bases](img/its1m2-research.svg)

| Source | Tips |
| --- | --- |
| **AI tools** (ChatGPT, Claude, Gemini) | Suggest causes and answers; **predictive AI** spots trouble before it happens (e.g. unusual server behaviour). Answers depend on your question and **can be wrong**: always **check** |
| **Search engines** (Google, Bing) | **Precise** queries: not "Wi-Fi not working" but "**laptop not detecting Wi-Fi after update**"; add **error codes/messages**; trust **manufacturer sites** and known blogs; beware old/unverified fixes |
| **Technical forums** (Stack Overflow, Spiceworks, Reddit IT communities) | Ask **clear, short** questions; **share your fix** afterwards |
| **Knowledge bases** | **Industry** (Microsoft, Cisco) for official fixes; frameworks like **ITIL / ITSM**; **internal** KB: add every solution so the team answers **the same way** |

??? Which search is better: "printer broken" or "HP LaserJet error 49.4C02 after firmware update"? :: The **second**: precise, with model and **error code**.
??? Can you trust an AI tool's answer without checking? :: **No.** AI can be **wrong**: always verify.
??? What is an internal knowledge base for? :: Saving your company's **own solutions** so the team saves time and answers consistently.

## 4. Common application issues

### Installing apps

| Source | Risk |
| --- | --- |
| **Official marketplaces** (Google Play, Apple App Store, Microsoft Store) | Usually reliable, but can fail: **permissions denied**, **compatibility**, **interrupted downloads** |
| **Untrusted / unknown sources** | **Unsafe**: malware, corrupt files |

*Course example:* Ava, a graphic designer with a deadline, gets "**Corrupt Installation File**" from an app downloaded from a **third-party site**. Fix: find out where the file came from, **get it from the official source**, install again.

### Email and collaboration apps

| Problem | Typical cause | Fix |
| --- | --- | --- |
| **Can't log in** | Forgotten password, wrong **2FA** settings | Check credentials, help with password recovery |
| **Doesn't sync** | Poor connection, wrong sync settings | Check the connection and the **server settings (IMAP, POP, SMTP)**; check the device's **date and time** |

> 💡 A wrong **date/time** on a device can break logins and secure connections (certificates). *(General knowledge behind the course tip.)*

??? A user's email app shows the wrong mails on phone and laptop. Which settings do you check? :: The **connection**, the **sync settings** and the **server settings (IMAP/POP/SMTP)**; also the device's **date and time**.
??? A downloaded installer says "Corrupt Installation File". First step? :: Check **where it came from** and download it again from the **official source**.

## Summary: the 6 things to remember

1. **Back up** before risky repairs.
2. Eight steps: **define, gather, probable cause, plan, change one thing, observe, repeat, document**.
3. Gather info politely: direct questions, no jargon, never accuse.
4. Remote access: **screen sharing + file transfer**; prepare, get acceptance, explain.
5. Research: **AI** (verify!), **precise searches with error codes**, **forums**, **knowledge bases** (vendor + internal, ITIL/ITSM).
6. Apps from **official stores**; email issues: credentials, 2FA, sync, **IMAP/POP/SMTP**, date/time.

## Glossary (English, Deutsch, simple meaning)

| English | Deutsch | Simple meaning |
| --- | --- | --- |
| Troubleshooting | Fehlersuche | Finding and fixing step by step |
| Scope | Umfang | How many devices/places are affected |
| Probable cause | wahrscheinliche Ursache | Most likely reason |
| Backup plan | Plan B / Ausweichplan | What you do if plan A fails |
| Backup | Datensicherung / Backup | Copy of data in case of loss |
| Preventive maintenance | vorbeugende Wartung | Regular care to avoid problems |
| Remote access | Fernzugriff / Fernwartung | Working on a device from far away |
| Screen sharing | Bildschirmfreigabe | Showing a screen to someone else |
| File transfer | Dateiübertragung | Moving files between devices |
| Driver | Treiber | Software that makes hardware work |
| Predictive AI | vorausschauende KI | Spots problems before they happen |
| Forum | Forum | Site where people answer questions |
| Knowledge base | Wissensdatenbank | Collection of solutions |
| ITIL / ITSM | ITIL / ITSM | Frameworks for IT service management |
| Marketplace / app store | App-Store | Official place for apps |
| Corrupt file | beschädigte Datei | Damaged, unusable file |
| Two-factor authentication | Zwei-Faktor-Authentifizierung | Password + second code |
| Synchronization | Synchronisation | Same data on several devices |
| IMAP / POP / SMTP | IMAP / POP / SMTP | Email protocols |
| Documentation | Dokumentation | Written record |

## Interview tip (German)

**Frage:** „Beschreiben Sie Ihre Vorgehensweise bei der Fehlersuche.“

**Antwort:** „Zuerst sichere ich die Daten, wenn eine riskante Reparatur nötig sein könnte. Dann definiere ich das Problem und sammle Informationen: Seit wann? Was wurde geändert? Betrifft es nur ein Gerät? Ich prüfe zuerst die einfachsten wahrscheinlichen Ursachen, mache einen Plan mit Plan B und ändere immer nur eine Sache. Danach teste ich das Ergebnis. Wenn es nicht hilft, fange ich von vorn an. Zum Schluss dokumentiere ich Problem, Schritte und Lösung im Ticket und in der Wissensdatenbank.“

**Zusatzfrage:** „Wie recherchieren Sie ein unbekanntes Problem?“ – „Mit der genauen Fehlermeldung in der Suchmaschine, in der Herstellerdokumentation, in Foren und mit KI-Tools, deren Antworten ich aber immer überprüfe.“

## Note

- These notes follow Netacad IT Support Specialist, Course 1, Module 2, rewritten in simpler words with my own diagrams, the doctor comparison and self-checks.
- My own additions: the extra remote tool names, the precise-search example with a printer error, and the date/time and certificates explanation.
- Videos, practice items, Check Your Understanding items and the quiz are not copied.
