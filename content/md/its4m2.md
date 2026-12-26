## Start here: what is this module about?

**Upgrading a desktop PC** safely and correctly. Most upgrade problems come from three things: parts that **don't fit together**, **not enough power**, or **drivers and software** that weren't checked.

> 🧠 **In one sentence:** **Check compatibility first** (socket, chipset, RAM generation, slot, size, power, BIOS; use the **HCL/QVL**) → **install** → **update drivers** (Windows Update or manufacturer, fix in Device Manager) → **wipe data and recycle** old parts with a certified recycler.

You will learn:

1. **System architecture and compatibility**.
2. **Core hardware components**.
3. **Interfaces and expansion** (PCIe, USB, GPU, wireless cards).
4. **Drivers and Device Manager**.
5. **E-waste and responsible disposal**.

## 1. System architecture and compatibility

![CPU, RAM, storage, PSU, GPU, cooling around the motherboard](img/its4m2-parts.svg)

| Part | Job |
| --- | --- |
| **CPU** | Calculations, runs instructions |
| **Motherboard** | Main circuit board that **connects everything** |
| **RAM** | Fast **temporary** storage for running programs |
| **Storage** (HDD/SSD) | Keeps OS and files **permanently** |
| **Power supply** | Converts **AC** wall power to **DC** |
| **GPU** | Graphics |
| **Cooling** | Controls heat |

![Power supply, firmware, storage, RAM, CPU](img/its4m2-boot.svg)

- **Software** controls hardware: **firmware** (built in), the **OS**, **drivers**, **applications**. Upgrades often need **software updates** too.

### Why compatibility matters

A **CPU** must match the motherboard **socket and chipset**, **RAM** the right **generation and speed**, a **graphics card** needs a **free slot** and **enough power**. Mistakes → parts **don't fit**, **boot failures**, **instability**.

![CPU, RAM, GPU, clearance, power, BIOS](img/its4m2-checklist.svg)

**Plan before you touch anything:** check specifications → use compatibility tools → check **dimensions and clearance** → calculate **power needs** → check for **BIOS updates**.

- **HCL** (Hardware Compatibility List) / **QVL** (Qualified Vendor List): parts the maker **tested** with the product. A memory QVL lists **model, capacity, voltage, tested speed**.

??? Name four things to check before buying a new graphics card. :: **Free PCIe slot**, **PCIe power connector**, **enough watts**, **fits in the case** (clearance). (Also drivers/BIOS.)
??? What is a QVL? :: A **Qualified Vendor List**: parts the maker tested with that motherboard (e.g. RAM models).

## 2. Core hardware components

### Cases and power supplies

- The **case** gives structure, protection, **airflow** (fans push warm air out) and protection against static. Forms: horizontal, **full tower**, **compact tower**, **all-in-one**.
- **Power supply** form factors: **AT** (obsolete), **ATX**, **ATX12V** (most common today, extra **CPU power** connector), **EPS12V** (servers, high-end).

![Connectors and voltages](img/its4m2-psu.svg)

- Connectors are **keyed** (fit one way only). *Example:* a graphics card needing an **8-pin PCIe** plug won't run if the PSU doesn't have one.
- Voltages: **3.3 V and 5 V** for digital circuits, **12 V** for motors (fans, drives). Designs: **single-, dual- or multi-rail**. Small fluctuations are fine; big ones can make the PSU fail.

### Motherboard, chipset, form factor

- The **motherboard** (system board, main board) is the **backbone**: a printed circuit board with **buses**; parts are soldered on or connect via **sockets, slots, ports**.
- Connection points: **CPU socket**, **RAM slots**, PSU connector, **PCIe slots**, **SATA** connectors, chipset, external ports, fan headers.
- The **chipset** manages data flow between the CPU and the rest. It decides **how many USB ports, PCIe lanes, memory channels**; higher-end chipsets add e.g. **overclocking** and faster storage.

![ATX, MicroATX, Mini-ITX](img/its4m2-formfactor.svg)

> 💡 **Chipset = what the board CAN do. Form factor = how much room it has to do it.** A high-end chipset on Mini-ITX still has fewer slots and less cooling space than on ATX.

### CPU sockets and cooling

- The **socket** decides which CPUs fit. **Intel and AMD sockets are not interchangeable**. Intel uses **LGA** (Land Grid Array, pins **in the socket**); AMD (traditionally) has pins **on the processor**.
- **Active cooling** uses power (case fans, CPU fan coolers). **Passive cooling** uses none (**heat sinks**).

### Memory and storage

- **ROM**: keeps instructions when **off** (e.g. startup instructions). **RAM**: fast, **lost when power is off**.

![HDD vs SSD, SATA, NVMe, M.2](img/its4m2-storage.svg)

- Also mentioned: **tape** and **optical** drives.

??? Can you put an AMD processor in an Intel motherboard? :: **No**: the **sockets are different** and not interchangeable.
??? An M.2 drive is plugged in. Is it automatically NVMe? :: **No**: M.2 is a **shape**; it can be **SATA or NVMe**.
??? Which voltage mainly powers fans and drive motors? :: **12 V**.

## 3. Interfaces and expansion technologies

- **Expansion slots** add graphics, wireless or sound cards. **PCI** = old, slow. **PCIe** = modern, fast. Wrong slot or old card → failures or poor performance.
- **USB**: **plug-and-play**, **hot-swapping** (connect without restarting). **Type-C** newer, **Type-A** older. Speeds from **12 Mbit/s to 40 Gbit/s** depending on version; the **wrong cable** → slow transfers, unrecognised devices, charging problems.

| Graphics | Integrated | Discrete |
| --- | --- | --- |
| Where | In the **CPU or chipset** | Separate **graphics card** |
| Memory | **Shares system RAM** | **Own memory** (VRAM) |
| Good for | Office, cheap, **energy-efficient** | **Gaming, 3D** work |

- **Wi-Fi and Bluetooth cards**: laptops have them built in, **desktops often don't** → add an **internal card** or a **USB adapter**.

??? A desktop needs Wi-Fi quickly without opening the case. What do you use? :: A **USB wireless adapter**.
??? What does hot-swapping mean? :: Connecting/disconnecting a device **without restarting** the computer.

## 4. Driver management and Device Manager

- A **driver** is the **translator** between the OS and the hardware. Wrong or missing driver → device **not recognised**, missing features, poor performance.

| Install method | Notes |
| --- | --- |
| **Plug and Play** | Automatic **basic** driver, often **limited features** |
| **Windows Update** | **Tested** drivers (**WHQL**: Windows Hardware Quality Labs); reliable for common devices |
| **Manual** | Most control: **new or high-performance** hardware (e.g. gaming GPUs) from the **manufacturer** |

- **Device Manager**: detected hardware, driver status, resources. **Yellow warning** = problem.
- Fix: right-click › **Properties** › **Driver** tab → **Update**, **Roll Back** (new driver broke it), **Uninstall** (restart → Windows reinstalls), **Disable**.

![Device Manager icons and actions](img/its4m1-devmgr.svg)

??? A new GPU driver causes crashes. Fastest fix in Device Manager? :: **Roll Back Driver**.
??? Why might you download a GPU driver from the manufacturer instead of Windows Update? :: New or high-performance hardware often needs the **newest/full** driver from the maker.

## 5. E-waste and responsible disposal

- Old PCs, PSUs, drives, printers contain metals, plastics and **toxic substances** (**lead, mercury, arsenic, cadmium**) → **hazardous waste**. In landfills they leak into **soil and water**; informal recyclers **burn wires** → toxic fumes.

![Wipe, document, separate, certified recycler](img/its4m2-ewaste.svg)

### Data security first

- **Deleting or formatting is not enough**: basic tools can recover the data.
- **Wipe** with approved software (**NIST 800-88**, DoD 5220.22-M) or **physically destroy** (shred, crush). **Document** the process.
- Mistakes can break privacy laws: **HIPAA**, **FERPA**, **GDPR** (DSGVO).

### Rules and certified recycling

- Laws differ by country; in the **EU** the **WEEE directive** applies. *(In Germany: ElektroG, return points at recycling centres and many shops; my addition.)*
- Certified recyclers **destroy data securely**, **sort and recover** materials (copper, gold, lithium; working parts resold), handle **hazardous materials** safely. Standards: **R2**, **e-Stewards**, **ISO 14001**.
- Best practice: label and separate devices, group **batteries and printers**, keep **records**, wipe/destroy drives, **train** colleagues.

??? A colleague formatted an old laptop drive before giving it away. Is the data safe? :: **No**: formatted data can be recovered. **Wipe to a standard** (e.g. NIST 800-88) or **destroy** it.
??? Name one e-waste recycling certification. :: **R2**, **e-Stewards** or **ISO 14001**.

## Summary: the 7 things to remember

1. **Plan first:** specs, **HCL/QVL**, clearance, **power**, **BIOS update**.
2. Parts: CPU, motherboard, RAM, storage, PSU (AC→DC), GPU, cooling; boot: **PSU → BIOS/UEFI → storage → RAM → CPU**.
3. PSU: **ATX12V** common; keyed connectors **24-pin, 4/8-pin CPU, SATA, PCIe**; **3.3/5 V** digital, **12 V** motors.
4. Motherboard: **chipset** = features, **form factor** (ATX, MicroATX, Mini-ITX) = space; **Intel ≠ AMD sockets**.
5. Storage: **HDD** cheap, **SSD** fast; **SATA**, **NVMe** (PCIe), **M.2** = shape.
6. Expansion: **PCIe**, USB (hot-swap, right cable), **integrated vs discrete** GPU, Wi-Fi/Bluetooth cards; drivers via **PnP, Windows Update (WHQL), manual**; **Roll Back** in Device Manager.
7. Disposal: **wipe/destroy + document**, separate, **certified recycler** (R2, e-Stewards, ISO 14001), WEEE.

## Glossary (English, Deutsch, simple meaning)

| English | Deutsch | Simple meaning |
| --- | --- | --- |
| Compatibility | Kompatibilität | Parts work together |
| HCL / QVL | Kompatibilitätsliste / QVL | Tested parts lists |
| Clearance | Platz / Einbauraum | Room inside the case |
| Motherboard | Mainboard | Main board connecting all parts |
| Chipset | Chipsatz | Manages data flow, sets features |
| Form factor | Formfaktor | Size and layout |
| CPU socket | CPU-Sockel | Holder for the processor |
| Power supply (PSU) | Netzteil | AC → DC |
| Keyed connector | verpolungssicherer Stecker | Fits only one way |
| Rail | Spannungsschiene | Power line in a PSU |
| Active / passive cooling | aktive / passive Kühlung | With / without power (fan / heat sink) |
| Heat sink | Kühlkörper | Metal that spreads heat |
| ROM / RAM | ROM / Arbeitsspeicher | Permanent / temporary memory |
| HDD / SSD | Festplatte / SSD | Spinning / flash storage |
| SATA / NVMe / M.2 | SATA / NVMe / M.2 | Interface / fast interface / card shape |
| Expansion slot | Erweiterungssteckplatz | Slot for add-on cards |
| PCIe | PCIe | Fast expansion bus |
| Hot-swapping | Hot-Swapping | Plug in without restart |
| Integrated / discrete graphics | integrierte / dedizierte Grafik | Shared RAM / own card |
| Driver | Treiber | OS ↔ hardware translator |
| Plug and Play | Plug and Play | Automatic setup |
| WHQL | WHQL | Microsoft-tested driver |
| Roll back | zurücksetzen | Back to old driver |
| E-waste | Elektroschrott | Old electronics |
| Data sanitisation | sichere Datenlöschung | Making data unrecoverable |
| Certified recycler | zertifizierter Recycler | Recycles to a standard |
| WEEE directive | WEEE-Richtlinie (ElektroG) | EU e-waste law |

## Interview tip (German)

**Frage:** „Ein Mitarbeiter braucht eine neue Grafikkarte im Desktop-PC. Wie gehen Sie vor?“

**Antwort:** „Ich plane zuerst: Gibt es einen freien PCIe-Steckplatz, passt die Karte von der Länge ins Gehäuse, hat das Netzteil genug Leistung und den richtigen PCIe-Stromanschluss? Ich prüfe auch, ob ein BIOS-Update nötig ist. Dann baue ich die Karte mit ESD-Schutz ein, installiere den aktuellen Treiber vom Hersteller und prüfe im Geräte-Manager, ob alles ohne Warnsymbol läuft. Alte Teile entsorge ich über einen zertifizierten Recycler, Datenträger werden vorher sicher gelöscht oder zerstört.“

## Note

- These notes follow Netacad IT Support Specialist, Course 4, Module 2, rewritten in simpler words with my own diagrams and self-checks. The Device Manager diagram is shared with Course 4, Module 1.
- Some course content was behind tabs or cut-off tables (sockets, memory, storage interfaces, GPUs, form factors, regulations); those parts use general hardware knowledge. My own additions: the chipset vs form factor tip, the German ElektroG note and the integrated/discrete table.
- Videos, labs, Check Your Understanding items and the quiz are not copied.
