## Start here: what is this module about?

**Hardware** = the physical parts of a computer, the **ports and cables** that connect devices, and the steps to find and fix hardware faults. A good technician works **safely first**, collects **information second**, and only then changes parts.

> 🧠 **In one sentence:** **Safety** (ESD, grounding, high voltage) → **information** (Task Manager, System Information, Event Viewer / About This Mac, Activity Monitor, Console) → **power** → **Device Manager and drivers** → **software causes**; and know your **ports, cables, adapters and converters**.

![Safety, information, power, devices, software](img/its4m1-order.svg)

You will learn:

1. **Basic safety**: electricity, grounding, ESD.
2. **Device information tools** on Windows and macOS.
3. **Ports and cables**.
4. **Hardware issues**: reboot, power, compatibility, Device Manager, software.

## 1. Basic safety procedures

### Electrical safety

- Equipment can be dangerous **even after it's switched off**: some parts (e.g. **power supplies** in printers) keep **high voltage**. Check the **manual** before opening a device.
- Devices must be **grounded**, so a fault sends current **safely into the ground**.
- Use the **right adapter**: a wrong **AC adapter** can damage both the adapter and the laptop.
- Fire safety: know where the **fire extinguisher** is and how to use it.

> ⚠️ **Never open a power supply.** Its capacitors can hold a dangerous charge long after unplugging. Replace the whole unit. *(My addition, standard practice.)*

### ESD (electrostatic discharge)

![3,000 V you feel vs 30 V that damages](img/its4m1-esd.svg)

- Static builds up on people and surfaces. You **feel** a shock at about **3,000 V**, but **less than 30 V** can already **damage a component**: you won't even notice.
- **Touch grounded metal** first, wear an **anti-static wrist strap**, hold parts **by the edges**.

??? Why can a technician damage a RAM module without feeling anything? :: Damage starts below **30 V**; you only feel a discharge at about **3,000 V**.
??? A printer is unplugged. Is every part inside now safe to touch? :: **No**: some parts (e.g. the power supply) keep **high voltage**; check the manual.

## 2. Device information tools

Before fixing anything, collect: **host name, CPU, RAM, disk space, OS version** (and IP/MAC).

![Windows and macOS tools side by side](img/its4m1-tools.svg)

### Windows

| Tool | What it shows | How to open |
| --- | --- | --- |
| **Task Manager** | CPU name, installed memory, live disk activity; IPv4/IPv6 under Ethernet/Wi-Fi | Ctrl + Shift + Esc |
| **System Information** | Master list: RAM, disk, CPU, Windows version, IP, MAC | Search "System Information" (msinfo32) |
| **Event Viewer** | **History** of what happened | Windows + R → **eventvwr** |
| **ipconfig** | IP, mask, gateway (`/all` for everything) | Command Prompt |

*Examples:*
- Before recommending a software upgrade, check in **System Information** whether there is **enough RAM**.
- A laptop **shuts down randomly** → look in **Event Viewer** for a **Kernel-Power** error (power was lost unexpectedly).

### macOS

| Tool | What it shows | How to open |
| --- | --- | --- |
| **About This Mac** | CPU, memory, macOS version, storage | Apple menu (top left) |
| **Activity Monitor** | Like Task Manager; **Memory** tab = total and used RAM | Finder › Applications › Utilities |
| **System Settings** | Host name, IP/MAC, storage | Apple menu |
| **Console** | Logs like Event Viewer: **Crash, Spin, Log, Diagnostic Reports** | Utilities |
| **ifconfig** | Interfaces: **en0** (often Wi-Fi), **inet** = IPv4, **inet6** = IPv6, **ether** = MAC | Terminal |

??? A laptop turns off randomly. Which Windows tool and which error do you look for? :: **Event Viewer**, a **Kernel-Power** error.
??? In macOS ifconfig output, which line shows the MAC address? :: **ether**.

## 3. Ports and cables

- **Legacy ports**: **serial** and **parallel**, mostly replaced by **USB**, still on some **industrial/older** devices.
- **Video ports**: **analog** (**VGA**) vs **digital** (**HDMI**, **DisplayPort**). The **graphics card** sends the signal.

![USB 1.0 to USB 3.2](img/its4m1-usb.svg)

| USB version | Speed |
| --- | --- |
| USB 1.0 | 1.5 Mbit/s (low speed, keyboards/mice), 12 Mbit/s (full speed) |
| USB 2.0 | 480 Mbit/s |
| USB 3.0 | 5 Gbit/s |
| USB 3.1 | 10 Gbit/s |
| USB 3.2 with USB-C | up to 20 Gbit/s |

> 💡 **USB-C is a connector shape, not a speed.** A USB-C cable can be slow (USB 2.0) or very fast; check the specification. *(My addition.)*

- **Power cables** differ: heavy-duty for big equipment, small for laptops and phones. Use the **right one**.

![Adapter vs converter](img/its4m1-adapter.svg)

??? Is VGA analog or digital? :: **Analog**.
??? A USB 3.0-to-SATA cable lets you use an old hard disk like a flash drive. Adapter or converter? :: A **converter**: it changes the signal.

## 4. Hardware issues

### Did you reboot?

A **power cycle** (fully off, then on) is often the **fastest fix** for freezing or connectivity issues.

### Power problems

Check the **power connection** first, then the **power supply** and the **outlet**. This prevents unnecessary part replacements.

### Application compatibility

"This program won't install" or "why does it keep crashing?" → compare the computer with the **minimum requirements**:

| Requirement | Example question |
| --- | --- |
| **Processor architecture** | x64 or ARM? |
| **RAM** | Enough memory? |
| **GPU** | Graphics card good enough? |
| **Disk space** | Enough free space? |

### Device Manager

![Yellow warning, red X, driver actions](img/its4m1-devmgr.svg)

- Lists all devices **by type**. You can **update**, **roll back** (go back to the previous driver), **uninstall** a driver, or **disable** a device.
- **Yellow warning** = driver problem. **Red X / down arrow** = disabled or failed.
- **Firmware updates** can help, but a **failed update** can also cause problems.

> 🎯 Printer stopped working **right after a driver update**? → **Roll Back Driver** is the quick fix.

### A note about software

Many "hardware" problems are really **software**: outdated OS or apps, **malware**, hardware **incompatible after an update**, **memory strain** from too many programs. → Keep software updated, scan for malware, close unused programs, manage **startup programs**.

??? A device shows a yellow warning icon in Device Manager. What does it usually mean? :: A **driver problem**.
??? A new design app crashes on an older laptop. Which four requirements do you compare? :: **Processor architecture, RAM, GPU, disk space**.
??? A PC is slow, but the hardware tests are fine. Name two software causes. :: **Too many programs/startup apps**, **malware**, outdated software.

## Summary: the 7 things to remember

1. Order: **safety → information → power → devices → software**.
2. High voltage stays after switch-off; devices must be **grounded**; use the right adapter.
3. **ESD**: damage below **30 V**, feel only at **3,000 V** → wrist strap, grounded metal, hold by edges.
4. Windows: **Task Manager, System Information, Event Viewer (Kernel-Power), ipconfig**. macOS: **About This Mac, Activity Monitor, System Settings, Console, ifconfig**.
5. Ports: **VGA analog**, **HDMI/DisplayPort digital**; USB **480 Mbit/s → 5 → 10 → 20 Gbit/s**.
6. **Adapter** changes the plug, **converter** changes the signal.
7. **Reboot**, check **power**, check **requirements**, **Device Manager** (yellow = driver, red = disabled, roll back), rule out **software**.

## Glossary (English, Deutsch, simple meaning)

| English | Deutsch | Simple meaning |
| --- | --- | --- |
| Hardware | Hardware | Physical computer parts |
| Power supply (PSU) | Netzteil | Delivers power to the PC |
| Grounding | Erdung | Safe path for current to the ground |
| High voltage | Hochspannung | Dangerous voltage |
| ESD | ESD (elektrostatische Entladung) | Static discharge that damages parts |
| Anti-static wrist strap | ESD-Armband | Keeps you at the same charge |
| Fire extinguisher | Feuerlöscher | Puts out fires |
| CPU / RAM | Prozessor / Arbeitsspeicher | Processor / working memory |
| Disk space | Speicherplatz | Free room on a drive |
| Task Manager | Task-Manager | Running apps and performance |
| System Information | Systeminformationen | Hardware and software list |
| Event Viewer | Ereignisanzeige | Log of system events |
| Activity Monitor | Aktivitätsanzeige | macOS Task Manager |
| Console | Konsole | macOS log viewer |
| Port | Anschluss | Connection point |
| Serial / parallel port | serielle / parallele Schnittstelle | Old ports |
| VGA / HDMI / DisplayPort | VGA / HDMI / DisplayPort | Analog / digital video ports |
| Adapter | Adapter | Changes the plug |
| Converter | Konverter | Changes the signal |
| Power cycle | Aus- und wieder Einschalten | Fully off, then on |
| Compatibility | Kompatibilität | Works together |
| Processor architecture | Prozessorarchitektur | e.g. x64 or ARM |
| Device Manager | Geräte-Manager | Lists and manages devices |
| Driver | Treiber | Lets the OS use a device |
| Roll back | zurücksetzen (Treiber) | Go back to the old driver |
| Firmware | Firmware | Software built into a device |
| Startup program | Autostart-Programm | Starts with the computer |

## Interview tip (German)

**Frage:** „Ein Laptop schaltet sich zufällig aus. Wie gehen Sie vor?“

**Antwort:** „Zuerst achte ich auf Sicherheit und prüfe die Stromversorgung: richtiges Netzteil, Kabel, Steckdose, Akku. Dann sammle ich Informationen: In der Ereignisanzeige suche ich nach einem Kernel-Power-Fehler und prüfe, wann es passiert. Ich schaue auch auf Überhitzung und im Geräte-Manager auf Treiberprobleme. Zum Schluss schließe ich Software-Ursachen wie Updates oder Malware aus. Erst wenn alles andere ausgeschlossen ist, tausche ich Hardware.“

## Note

- These notes follow Netacad IT Support Specialist, Course 4, Module 1, rewritten in simpler words with my own diagrams and self-checks.
- Some course content was behind click-to-expand boxes or partly loaded (requirement sections, some macOS tool pages); those parts use general hardware knowledge. My own additions: the power-supply warning, the USB-C tip, keyboard shortcuts and the roll-back example.
- Videos, labs, Check Your Understanding items and the quiz are not copied.
