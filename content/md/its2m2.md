## Start here: what is this module about?

Most users run Windows, but you will also meet **Linux** (servers, developers) and **macOS**. You don't need to memorise every command: know **what each tool is for** and recognise the right command when you need it.

> 🧠 **In one sentence:** Linux and macOS share **Unix** roots, so they work alike: you talk to the **kernel** through a **shell** in a **terminal**; files have **read/write/execute** permissions for **owner, group and others**; admin tasks use **sudo**; and on macOS your main tools are **Activity Monitor, Disk Utility, Time Machine, iCloud** and **Privacy & Security**.

> 💡 Forgot what a command does? Type `man` and the command, e.g. `man ls`. Linux commands are **case-sensitive**: `ls` works, `LS` doesn't.

You will learn:

1. Linux and macOS **tools and features**.
2. **Best practices**: scheduling, updates, security.
3. **Virtualization** on Linux.
4. Basic **Linux commands and permissions**.
5. **Troubleshooting macOS**.

## 1. Linux and macOS: tools and features

- **Windows and macOS** dominate desktops; **Linux** is small on desktops but common on **servers** and developer machines.
- **Unix** came in the late 1960s/1970s. **Linux** started in **1991** as a free Unix-like system; **macOS** is built on Unix too. That's why many commands work the same.

### Desktops (GUIs)

| | Linux (example: Ubuntu 24.04, GNOME) | macOS |
| --- | --- | --- |
| Desktop | No single desktop: each **distribution (distro)** has its own; GNOME has a top bar, activities overview, side dock | **Finder** (files), **Dock** (apps), **System Settings** (sidebar groups) |
| Terminal app | GNOME Terminal, Konsole | **Terminal** |

### Shell and kernel

![You → shell → kernel → hardware](img/its2m2-shell.svg)

- The **shell** reads what you type, passes it to the OS and shows the result.
- The **kernel** is the **core** of the OS: shares **CPU time and memory** between programs and manages the **file system**.
- A **terminal emulator** is the window where the shell runs. `uname -a` shows the kernel version and system details.

### Backup and recovery

The main goal of a backup is **recovery**.

| | Tool | Notes |
| --- | --- | --- |
| **Linux** | No single built-in tool; **Déjà Dup** (GNOME) is easy | Local, remote, cloud; **encryption, compression, incremental, scheduled** backups |
| **macOS** | **Time Machine** | External drive, network storage or macOS Server; **System Settings › General › Time Machine › Add Backup Disk** |

![Hourly, daily, weekly backups](img/its2m2-timemachine.svg)

### Disk utilities

| OS | Tool | Can… |
| --- | --- | --- |
| Ubuntu | **Disks** | Check a file system, show **SMART** health data |
| macOS | **Disk Utility** | Check and **repair**, **erase/format** a drive |

*Example:* an external drive won't open → open the disk tool, **check the file system**, run a **repair** (back up first if you can).

??? What is the kernel? :: The **core** of the OS: it shares **CPU and memory** between programs and manages the **file system**.
??? What is Time Machine? :: The **macOS built-in backup tool** (hourly for 24 h, daily for a month, weekly after that).
??? Why do Linux and macOS have many similar commands? :: Both come from **Unix**.

## 2. Best practices

| Practice | How |
| --- | --- |
| **Scheduled tasks** | Backups and disk checks run automatically at quiet times with **cron**; the schedule is the **crontab**, edited with the `crontab` command |
| **Updates (patches)** | Released on a schedule, plus **extra** ones for serious vulnerabilities; the system alerts you, but you can check any time |
| **Security** | Install updates, **strong password**, antivirus/antimalware when needed |

> 💡 A crontab line like `0 2 * * * /home/anna/backup.sh` runs a backup **every night at 2:00**. *(Example is my own.)*

??? Which Linux/macOS service runs tasks on a schedule? :: **cron** (schedule stored in the **crontab**).

## 3. Virtualization on Linux

- **Host** = the real computer; **guest** = the virtual computer running inside it. Tools like **VirtualBox** create and run **virtual machines**.
- Advantage: **lower cost**: fewer physical servers, less **equipment, energy and space**.

![Type 1 bare metal vs Type 2 hosted](img/c2m02-hypervisors.svg)

| Hypervisor | Runs on | Example |
| --- | --- | --- |
| **Type 1 (bare metal)** | Directly on hardware | Data centres |
| **Type 2** | As an app on a normal OS | **VirtualBox** |

??? Your Ubuntu runs inside VirtualBox on a Windows laptop. Which is the host and which is the guest? :: **Host** = the Windows laptop; **guest** = Ubuntu.

## 4. Basic Linux commands and permissions

The command line is **faster and more flexible** than the GUI for batch file work and network diagnostics. The prompt shows **user, host and current folder**: `user@host:~$` (`~` = your **home folder**).

| Command *(common commands; the course practises listing, moving, copying, deleting)* | Does |
| --- | --- |
| `ls` / `ls -l` | List files / long list with details |
| `cd folder` | Change folder |
| `pwd` | Show current folder |
| `cp a b` | Copy |
| `mv a b` | Move / rename |
| `rm file` | Delete a file (no recycle bin!) |
| `mkdir name` | Create a folder |
| `man ls` | Manual for a command |
| `sudo …` | Run with **admin (root)** rights |

### Reading ls -l

![-rwxr-xr-- split into type, owner, group, others](img/its2m2-permissions.svg)

Each line has **7 parts**: **permissions, links, owner, group, size, date/time, name**.

- First character: **`-` = file**, **`d` = directory**.
- Then three sets of three: **owner**, **group**, **others**.
- **r** = read, **w** = write, **x** = execute (run a file / **enter** a folder); `-` = not allowed.

*Example:* `drwx------` = a **folder** that **only the owner** can read, write or enter.

### Root and sudo

- **root** = the all-powerful admin user; it **can override** file permissions.
- On Ubuntu, run a command as root with **sudo**: `sudo apt update` (asks for **your** password).

*Example:* a user can't install a program → check they have **admin rights**, then install with `sudo`.

> ⚠️ `sudo` + `rm` can delete system files. Double-check before pressing Enter. *(My own warning.)*

??? What does -rw-r--r-- mean? :: A **file**; owner can **read and write**; group and others can only **read**.
??? What does the x permission mean on a folder? :: You may **enter** it (open it with cd).
??? How do you run "apt update" with admin rights on Ubuntu? :: `sudo apt update`.

## 5. Troubleshooting macOS

| Problem | Where to look / what to do |
| --- | --- |
| **Display** (blurry, wrong resolution, flicker, colours) on Retina screens | **System Settings › Displays**: resolution, brightness, **True Tone**, colour profile |
| App can't use **camera, microphone, files, screen recording, location** | **System Settings › Privacy & Security**: grant the permission |
| **External drive** (USB, Thunderbolt, SD) not showing | Cable, power, **Disk Utility** (macOS **mounts** a drive to show it in Finder) |
| **Web page** not working | Try another browser (Safari, Chrome, Firefox), clear cache, check **extensions** |
| **AirDrop** fails | See the 3 checks below |
| App **frozen** | **Activity Monitor** (= Task Manager): select → **Quit / Force Quit** |
| **Power** (won't wake, drains, shuts down, won't charge) | **System Settings › Battery** and **Lock Screen**; check **battery health** |
| **Accessibility** | **System Settings › Accessibility**: ask first what they need; **Display** (text size) or **Zoom** |

### AirDrop

![Distance, who can find me, Bluetooth and Wi-Fi](img/its2m2-airdrop.svg)

AirDrop shares files between Apple devices: **Bluetooth** to find devices, **Wi-Fi** to send. Check: **within ~9 m**, AirDrop set to **Contacts Only or Everyone**, **Bluetooth and Wi-Fi on**.

### Backups on macOS

**iCloud** syncs photos, documents and app data across Apple devices; **Time Machine** makes **local** backups. Use **both**.

| Windows | macOS | Linux |
| --- | --- | --- |
| Task Manager | **Activity Monitor** | `top` / System Monitor *(general knowledge)* |
| File Explorer | **Finder** | Files (Nautilus) |
| Settings / Control Panel | **System Settings** | Settings |
| OneDrive | **iCloud** | — |
| File History | **Time Machine** | Déjà Dup |

??? A video call app on a Mac can't access the camera. Where do you look? :: **System Settings › Privacy & Security**, and grant the **camera** permission.
??? What is the macOS equivalent of Windows Task Manager? :: **Activity Monitor**.
??? AirDrop doesn't find the other iPhone. Name the three checks. :: **Close enough** (~9 m), AirDrop visibility (**Contacts Only/Everyone**), **Bluetooth and Wi-Fi** on.

## Summary: the 7 things to remember

1. Linux and macOS are **Unix-based**; commands are similar and **case-sensitive**; use `man`.
2. **Shell** ↔ **kernel**; the terminal is the window.
3. Backups: **Déjà Dup** (Linux), **Time Machine** + **iCloud** (macOS); disk tools: **Disks**, **Disk Utility**.
4. **cron/crontab** schedules tasks; keep systems **patched**.
5. Virtualization: **host** and **guest**; Type 1 bare metal, Type 2 (VirtualBox).
6. Permissions: **rwx** for **owner, group, others**; **root** overrides; use **sudo**.
7. macOS fixes: **Displays**, **Privacy & Security**, **Disk Utility**, **Activity Monitor**, AirDrop checks, Battery, Accessibility.

## Glossary (English, Deutsch, simple meaning)

| English | Deutsch | Simple meaning |
| --- | --- | --- |
| Shell | Shell | Reads your commands |
| Kernel | Kernel / Betriebssystemkern | Core of the OS |
| Terminal | Terminal | Window for typing commands |
| Command line (CLI) | Kommandozeile | Text-based control |
| Distribution (distro) | Distribution | A Linux version with its own desktop/software |
| Home folder | Home-Verzeichnis | Your personal folder (~) |
| Backup | Datensicherung | Copy for restoring |
| Incremental backup | inkrementelles Backup | Only changes since the last backup |
| SMART | SMART | Disk self-health data |
| Mount | einhängen | Make a drive's files available |
| Cron / crontab | Cron / Crontab | Task scheduler / its schedule |
| Permissions | Berechtigungen | Who may read, write, run |
| Owner / group / others | Besitzer / Gruppe / Andere | The three permission sets |
| Root user | Root-Benutzer | All-powerful admin |
| sudo | sudo | Run as admin |
| Host / guest | Host / Gast | Real / virtual computer |
| Hypervisor | Hypervisor | Runs virtual machines |
| Activity Monitor | Aktivitätsanzeige | macOS Task Manager |
| Disk Utility | Festplattendienstprogramm | macOS disk tool |
| Time Machine | Time Machine | macOS backup tool |
| AirDrop | AirDrop | Apple file sharing nearby |
| Privacy & Security | Datenschutz & Sicherheit | macOS app permissions |

## Interview tip (German)

**Frage:** „Wie gut kennen Sie Linux und macOS?“

**Antwort:** „Ich kenne die wichtigsten Linux-Befehle wie ls, cd, cp, mv und sudo und kann Berechtigungen mit ls -l lesen, also Lesen, Schreiben und Ausführen für Besitzer, Gruppe und Andere. Bei unbekannten Befehlen schaue ich mit man nach. Auf dem Mac nutze ich die Aktivitätsanzeige für hängende Programme, das Festplattendienstprogramm für Laufwerke, Time Machine und iCloud für Backups und unter Datenschutz & Sicherheit vergebe ich App-Berechtigungen. Außerdem betreibe ich virtuelle Maschinen mit VirtualBox zum Üben.“

## Note

- These notes follow Netacad IT Support Specialist, Course 2, Module 2, rewritten in simpler words with my own diagrams and self-checks. The hypervisor diagram is shared with Network Technician Course 2, Module 2.
- Some course screens were blank when read (updates, part of hypervisors, browser, power), so those parts are short. My own additions: the command table beyond the course's list, the crontab example, the sudo warning and the comparison table.
- Videos, Check Your Understanding items, Syntax Checker and lab activities, and the quiz are not copied.
