## Start here: what is this module about?

Many user complaints ("Teams is broken", "the internet is slow") are **network problems in disguise**. This module brings together the network basics a support technician needs: **network types**, **wired and wireless**, **IP addressing**, **gateways**, **DNS and DHCP**, **firewalls**, and the **commands** that prove what works.

> 🧠 **In one sentence:** Check the layers **in order**: **link** (cable/Wi-Fi) → **IP address** (`ipconfig`) → **gateway** (`ping`) → **DNS** (`nslookup`) → **firewall**; and read `ipconfig` like a doctor reads a blood test: **169.254** = no DHCP, empty gateway = local only, no DNS = names fail.

![Link, IP, gateway, DNS, firewall](img/its3m2-layers.svg)

> 💡 If you did the **Network Technician** path, much of this is a review. Diagrams from there are reused here.

You will learn:

1. **Network types** and documentation.
2. **Wired** networks and their problems.
3. **Wireless** networks and their problems.
4. **IP addressing** (IPv4 and IPv6).
5. **Communicating between networks**: the default gateway.
6. **DNS and DHCP**.
7. **Firewalls**.
8. **Commands** to verify connectivity.

## 1. Network types

- **Documentation** (diagrams, device lists, IP plans) lets you see the network without guessing, helps new staff and keeps configuration consistent.
- Diagram **icons**: **hosts** (PCs, phones, printers), **intermediary devices** (routers, switches, APs), **media** (cables, wireless).

![End devices, intermediary devices, media](img/nb02-components.svg)

| Type | Size | Example |
| --- | --- | --- |
| **PAN** | Personal | Phone + Bluetooth headset |
| **LAN / WLAN** | Home, office, school (wired / wireless) | Office network |
| **WMN** | Wireless **mesh** | Mesh Wi-Fi at home *(example is mine)* |
| **MAN** | A city | City network |
| **WAN** | Long distances | The internet |

**Wired vs wireless:** wired (Ethernet) is usually **faster, more stable and harder to intercept**; wireless gives **mobility** but needs good design and **range**.

??? A phone connected to a Bluetooth headset forms which network type? :: A **PAN** (personal area network).

## 2. Wired networks

- **Ethernet**: devices connect by cable to a **switch** or router; the **NIC** shows **link lights**.
- Each NIC has a **MAC address**; switches deliver frames inside the LAN with it.
- **UTP** (unshielded twisted pair): 4 colour-coded pairs, twisted against interference, but **not well protected from EMI**: keep away from **motors and fluorescent lights**. **Fiber** = light, long distance, high speed.

**Common problems:** wrong cable type, **damage**, **too long**, **faulty port**, **interference**.

> 🎯 **Fix order:** check the **link light** → try **another port** → **replace the cable** → only then change settings.

??? A PC has no network and no link light. What do you check before any settings? :: The **cable** and **port**: try another port and replace the cable.

## 3. Wireless networks

- Wi-Fi uses **unlicensed** radio bands: **2.4 GHz** (farther) and **5 GHz** (faster, shorter range). Standards: **IEEE 802.11** b, g, n, ac, ax.
- A device needs a **wireless NIC**; if missing, add a **USB wireless adapter**.
- A **home router** = **access point** + **switch** + **router**; it advertises the **SSID**.

![2.4 GHz vs 5 GHz](img/nb04-bands.svg)

| Setting | Note |
| --- | --- |
| Network mode | e.g. 802.11n or **mixed** |
| SSID | Network name |
| Channel | Frequency slot |
| SSID broadcast | Disabled → users must **type the SSID manually** |

- **Access points** extend range. **Autonomous** APs are configured one by one (small sites); **controller-based** APs are managed centrally (large sites).
- A client **discovers** an AP → **authenticates** → **associates**. Both must agree on **SSID and security**.

**Common problems:** **range/coverage**, **bandwidth bottlenecks**, **compatibility** (security type, standard), **power**, **configuration errors** (wrong password). Check **distance**, **band**, **password**, supported **security type**.

??? A laptop can't see the office Wi-Fi, but others can connect. One possible reason? :: **SSID broadcast** is off (enter it manually), or the laptop doesn't support the **band/standard/security type**.
??? Which band reaches farther: 2.4 GHz or 5 GHz? :: **2.4 GHz**.

## 4. IP addressing

- **MAC** stays the same; the **IP** changes when a device moves to another network.
- **IPv4**: 32 bits, four decimal numbers. **IPv6**: 128 bits, hex, about **340 undecillion** addresses; shorten with **leading zeros omitted** and **one `::`**.
- `ipconfig /all` shows **MAC (physical address), IPv4, IPv6, mask, gateway, DNS**.
- *Example:* **192.168.200.8 / 255.255.255.0** → host **8** on network **192.168.200.0**.

| | Static | Dynamic (DHCP) |
| --- | --- | --- |
| Who sets it | Admin, **by hand** (IP, mask, gateway, DNS) | **DHCP server**, automatically |
| For | **Servers, printers** | Most **clients** |

- **Subnet mask** (/24 = 255.255.255.0) decides **local or remote**.
- **Private IPv4**: **10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16**: not routed on the internet.
- **IPv4 types**: unicast, **broadcast**, multicast. **IPv6 types**: unicast, multicast, **anycast** (nearest interface); **no broadcast** (all-nodes multicast instead).
- **IPv6 GUA** (global unicast, **2000::/3**) is routable; **LLA** (link-local, **FE80**) works only on the local link.

![GUA parts](img/c3m04-gua.svg)

??? Is 172.20.5.9 a private or public address? :: **Private** (in 172.16.0.0/12).
??? An IPv6 address starts with fe80. What kind is it? :: A **link-local address** (only valid on the local link).

## 5. Communicating between networks

- A **router** connects networks using **IP (Layer 3)**; a **switch** uses **MAC (Layer 2)**.
- A host sends to **itself** (loopback **127.0.0.1 / ::1**), to a **local** device directly, or to a **remote** device **via the default gateway**.

![Default gateway as the door out](img/nb12-gateway.svg)

- *Example:* a PC can ping its **neighbour** but **not the internet** → **default gateway missing**.
- `route print` or `netstat -r` shows the routing table; **0.0.0.0** = the **default route** to the gateway.
- **Gateway problems**: wrong gateway, wrong mask, or **DHCP handing out a wrong gateway** → no or partial internet.

??? A PC reaches local printers but no websites. Which setting is the prime suspect? :: The **default gateway**.
??? In route print, what does the 0.0.0.0 line mean? :: The **default route** (everything not local goes to the gateway).

## 6. DNS and DHCP

- **DNS** turns names into IPs; a server answers itself or **asks other servers**. If a server's IP changes, the **name stays**, so users notice nothing.
- **APIPA**: no DHCP answer → Windows uses **169.254.x.x**: **local only, no internet**. IPv6 devices always make a **link-local** address.
- **DHCP server**: a dedicated server, the **ISP**, or the **home router**.

![Discover, Offer, Request, Acknowledge](img/nb11-dora.svg)

- **DORA**: DISCOVER → OFFER → REQUEST → ACKNOWLEDGE; addresses come from a **scope** and are **leased**.
- **IPv6**: **SLAAC** (host builds its own address from the router's prefix). **Stateless DHCPv6**: address from SLAAC, DHCP gives only **DNS and domain name**. **Stateful DHCPv6**: DHCP gives the **address and everything else**.

??? A laptop shows 169.254.33.10. What does that mean? :: **No DHCP server answered** (APIPA): local only, no internet.
??? In stateless DHCPv6, where does the IPv6 address come from? :: From **SLAAC**; DHCPv6 only gives **DNS and domain name**.

## 7. Firewalls

- A **firewall** stops **unwanted traffic** entering (and can block internal traffic leaving).
- **Host-based firewall**: software on the PC (e.g. **Windows Defender Firewall**).
- **Exceptions**: Control Panel › Windows Defender Firewall › **Allow an app or feature**. Allow **only what's needed**.

*Course scenario:* a user can't connect to a **collaboration platform** from a Windows 11 laptop → check whether the app is **allowed** on the **right network profile** (private/public), then test again.

??? An app works at home but not on the office network profile. What firewall detail do you check? :: Whether the app is allowed on the **right network profile** (domain/private/public).

## 8. Commands to verify connectivity

![What each ipconfig result means](img/its3m2-ipconfig.svg)

| Command | Question | Notes |
| --- | --- | --- |
| `ipconfig` / `ipconfig /all` (Windows), `ifconfig` / `ip addr` (Linux/macOS) | My IP settings? | APIPA, duplicates, gateway, mask, DNS |
| `ping` / `ping -6` | Does it answer? | **127.0.0.1 → gateway → remote IP → name** |
| `tracert` (Windows) / `traceroute` (Linux/macOS); `tracert -6` / `traceroute6` | Where does it stop or slow down? | Long delays or a stop at one hop show **where** |
| `nslookup` | Does DNS work? | Test **A** (IPv4) and **AAAA** (IPv6); query **another DNS server** to test the server |
| `netstat` / `ss` (Linux) | Connections and **listening ports** | Is the service listening on the expected port? |

On modern Linux, **iproute2** replaces old tools: `ip addr` instead of `ifconfig`, `ss` instead of `netstat`.

??? nslookup fails with the company DNS server but works with another server. What does that tell you? :: The problem is the **company DNS server**, not the client.
??? Which Linux command replaces ifconfig in the iproute2 suite? :: **ip addr**.

## Summary: the 7 things to remember

1. Check **link → IP → gateway → DNS → firewall**, then the app.
2. Network types: **PAN, LAN, WLAN, WMN, MAN, WAN**; wired = stable, wireless = mobile.
3. Wired fixes: **link light, port, cable** first. Wireless: **range, band, password, security type, SSID broadcast**.
4. IP: static for servers/printers, **DHCP** for clients; private ranges; IPv6 **GUA (2000::/3)** and **LLA (FE80)**.
5. **Default gateway** missing → local only; `route print` shows **0.0.0.0**.
6. **169.254** = no DHCP; DORA; SLAAC, stateless and stateful DHCPv6.
7. Tools: **ipconfig, ping, tracert, nslookup, netstat** (Linux: **ip addr, ss**).

## Glossary (English, Deutsch, simple meaning)

| English | Deutsch | Simple meaning |
| --- | --- | --- |
| Network topology | Netzwerktopologie | How devices are connected |
| PAN / LAN / WAN | PAN / LAN / WAN | Personal / local / wide network |
| Mesh network (WMN) | Mesh-Netzwerk | Wi-Fi nodes linked to each other |
| NIC | Netzwerkkarte | Network interface card |
| Link light | Link-LED | Shows a physical connection |
| UTP | UTP-Kabel | Unshielded twisted-pair cable |
| EMI | elektromagnetische Störung | Interference from motors, lights |
| SSID | SSID | Wi-Fi name |
| Access point | Access Point | Gives wireless access |
| Autonomous / controller-based AP | autonomer / controllerbasierter AP | Set up alone / managed centrally |
| Association | Assoziierung | Client joins an AP |
| Static / dynamic addressing | statische / dynamische Adressierung | By hand / DHCP |
| Private IP address | private IP-Adresse | Not routed on the internet |
| Anycast | Anycast | To the nearest of several |
| GUA / LLA | GUA / LLA | Global / link-local IPv6 address |
| Default gateway | Standardgateway | Router to other networks |
| Default route | Standardroute | 0.0.0.0, to the gateway |
| APIPA | APIPA | 169.254.x.x when DHCP fails |
| Scope / lease | Bereich / Lease | Address pool / loan time |
| SLAAC | SLAAC | IPv6 self-configured address |
| Stateless / stateful DHCPv6 | zustandsloses / zustandsbehaftetes DHCPv6 | Only DNS info / full address |
| Host-based firewall | hostbasierte Firewall | Firewall on the PC itself |
| Exception | Ausnahme | Allowed app or port |
| Listening port | lauschender Port | Port waiting for connections |

## Interview tip (German)

**Frage:** „Ein Mitarbeiter sagt: ‚Teams geht nicht.‘ Wie gehen Sie vor?“

**Antwort:** „Ich prüfe die Schichten der Reihe nach. Erst die Verbindung: Kabel, Link-LED oder WLAN. Dann ipconfig /all: Hat der PC eine gültige Adresse oder 169.254, stimmen Maske, Gateway und DNS? Dann pinge ich das Gateway und eine externe Adresse, und mit nslookup prüfe ich die Namensauflösung. Funktioniert das alles, schaue ich in der Windows-Firewall, ob Teams für das aktuelle Netzwerkprofil erlaubt ist, und erst danach in die Anwendung selbst.“

## Note

- These notes follow Netacad IT Support Specialist, Course 3, Module 2, rewritten in simpler words with my own diagrams and self-checks. Several diagrams are shared with the Network Technician path (same topics).
- Some course content was behind click-to-expand boxes or blank screens; those parts use general networking knowledge. My own additions: the mesh Wi-Fi example and the fix-order tip.
- Videos, labs, Check Your Understanding items and the quiz are not copied.
