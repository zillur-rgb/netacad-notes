// Networking Basics, Modules 1 to 4. Notes come from content/md/nb01.md to nb04.md (read from Netacad).
// Quiz questions are written in my own words: about 3 easy, the rest tricky, interview or exam style.
(function () {
  const M = window.STUDY_DATA.modules;
  const G = "Networking Basics";
  const add = (id, title, quiz) => M.push({ id, group: G, title, notes: [], quiz });

  add("nb01", "Module 1: Communication in a Connected World", [
    { level: "easy", q: "Who owns the internet?", options: ["The US government", "Cisco", "Nobody: it is a collection of interconnected networks", "The biggest ISP"], answer: 2, why: "Networks cooperate using common standards; no single group owns it." },
    { level: "easy", q: "What is the smallest piece of data?", options: ["Byte", "Bit", "Packet", "Frame"], answer: 1, why: "A bit is a binary digit, 0 or 1." },
    { level: "easy", q: "How many bits are in a byte?", options: ["4", "8", "16", "32"], answer: 1, why: "A byte is a group of 8 bits." },
    { level: "tricky", q: "Your plan says 100 Mbps but a speed test shows 70 Mbps. What is the 70 Mbps?", options: ["Bandwidth", "Throughput", "Latency", "Goodput only"], answer: 1, why: "Throughput is what actually gets through; bandwidth is the capacity." },
    { level: "tricky", q: "A path has links of 1 Gbps, 100 Mbps and 1 Gbps. What is the maximum throughput?", options: ["1 Gbps", "2.1 Gbps", "100 Mbps", "700 Mbps"], answer: 2, why: "Throughput cannot be faster than the slowest link." },
    { level: "tricky", q: "A credit score is which type of personal data?", options: ["Volunteered", "Observed", "Inferred", "Encrypted"], answer: 2, why: "It is worked out from volunteered or observed data." },
    { level: "tricky", q: "Location data recorded while you use your phone is…", options: ["Volunteered data", "Observed data", "Inferred data", "Metadata only"], answer: 1, why: "It is captured by recording your actions." },
    { level: "interview", q: "Interview: 'What is the difference between bandwidth and throughput?' Best answer?", options: ["They are the same", "Bandwidth is the capacity of the medium; throughput is the actual measured rate, lowered by traffic, data type and latency", "Throughput is always higher", "Bandwidth is measured in bytes"], answer: 1, why: "Name both and what lowers throughput." },
    { level: "exam", q: "Which network type lets a home office connect to a corporate network?", options: ["Small home network", "SOHO network", "World wide network", "Smart home network"], answer: 1, why: "SOHO = small office / home office." },
    { level: "exam", q: "Which item can be placed on a package so it can be tracked?", options: ["NIC", "RFID tag", "Actuator", "Router"], answer: 1, why: "RFID tags let objects be tracked." }
  ]);

  add("nb02", "Module 2: Network Components, Types, and Connections", [
    { level: "easy", q: "What decides whether a computer is a client or a server?", options: ["Its size", "The software installed on it", "Its IP address", "Its cable"], answer: 1, why: "The installed software decides the role." },
    { level: "easy", q: "What does an ISP provide?", options: ["Web browsers", "The link between your network and the internet", "MAC addresses", "Printers"], answer: 1, why: "ISP = Internet Service Provider." },
    { level: "easy", q: "Which is an end device?", options: ["Switch", "Router", "Network printer", "Firewall appliance"], answer: 2, why: "Switches, routers and firewalls are intermediary devices." },
    { level: "tricky", q: "Which is a disadvantage of a peer-to-peer network?", options: ["Hard to set up", "Very expensive", "No centralized administration", "Needs dedicated servers"], answer: 2, why: "P2P is cheap and easy, but has no central administration, less security and poor scalability." },
    { level: "tricky", q: "Why should you NOT connect a PC directly to the ISP modem?", options: ["It is too fast", "The computer is not protected on the internet", "It needs a crossover cable", "DSL does not allow it"], answer: 1, why: "A router provides security and addressing for inside hosts." },
    { level: "tricky", q: "Which three things does a wireless integrated router include?", options: ["Modem, DNS, firewall only", "A switch for wired hosts, a wireless AP, and IP addressing and security for inside hosts", "Only a wireless AP", "A server and a printer"], answer: 1, why: "That is the most common home connection option." },
    { level: "tricky", q: "DSL speed mostly depends on…", options: ["The number of PCs", "Phone line quality and distance from the central office", "The Wi-Fi channel", "The coaxial cable"], answer: 1, why: "The farther from the central office, the slower." },
    { level: "interview", q: "Interview: 'Client-server or peer-to-peer for a company with 200 users?' Best answer?", options: ["Peer-to-peer, it is cheaper", "Client-server with dedicated servers, for central administration, security and scalability", "No network at all", "Only Bluetooth"], answer: 1, why: "Large traffic needs dedicated servers." },
    { level: "exam", q: "Which internet option is a good choice where there is no DSL or cable, but needs a clear line of sight?", options: ["Dial-up", "Satellite", "Cellular", "Fiber"], answer: 1, why: "Satellite dishes need a clear view of the sky." },
    { level: "exam", q: "On cable internet, the data signal travels on…", options: ["the telephone line", "the same coaxial cable as cable TV", "fiber only", "radio waves"], answer: 1, why: "A cable modem separates the internet signal." }
  ]);

  add("nb03", "Module 3: Wireless and Mobile Networks", [
    { level: "easy", q: "Which technology tells a phone its location using satellites?", options: ["NFC", "GPS", "Bluetooth", "GSM"], answer: 1, why: "GPS is accurate to about 10 meters." },
    { level: "easy", q: "What is an SSID?", options: ["The Wi-Fi password", "The name of a wireless network", "A Bluetooth PIN", "A mobile data plan"], answer: 1, why: "The passphrase is the password." },
    { level: "easy", q: "What is the most common type of cellular network?", options: ["GSM", "NFC", "Bluetooth", "Ethernet"], answer: 0, why: "3G, 4G and 5G are faster data networks." },
    { level: "tricky", q: "Why should a phone use Wi-Fi instead of mobile data when possible?", options: ["Wi-Fi is always encrypted", "It does not use the data plan and uses less battery", "Mobile data is illegal indoors", "Wi-Fi has no range limit"], answer: 1, why: "Both reasons are given in the course." },
    { level: "tricky", q: "Paying with your phone at a card terminal uses…", options: ["Bluetooth", "NFC", "GPS", "Wi-Fi Direct"], answer: 1, why: "NFC works over a few centimeters." },
    { level: "tricky", q: "A phone does not offer to join a known Wi-Fi network. What is a likely reason?", options: ["The battery is low", "SSID broadcast is off, so you must enter the SSID manually", "Bluetooth is on", "GPS is off"], answer: 1, why: "Then set up the connection manually." },
    { level: "tricky", q: "What must a Bluetooth device be in so another device can find it?", options: ["Airplane mode", "Discoverable (visible) mode", "Tethering mode", "Mixed mode"], answer: 1, why: "Discoverable devices send their name, class and services." },
    { level: "interview", q: "Interview: 'A user wants to send company files over café Wi-Fi. What do you advise?' Best answer?", options: ["It is fine", "Use a VPN, never send passwords in plaintext, and only use networks with WPA2 or higher", "Turn off Bluetooth only", "Use NFC instead"], answer: 1, why: "These are the precautions from the course." },
    { level: "exam", q: "How many Bluetooth devices can be connected at the same time?", options: ["2", "4", "Up to 8", "Unlimited"], answer: 2, why: "Up to eight at any one time." },
    { level: "exam", q: "Sharing a phone's internet connection with a laptop is called…", options: ["Pairing", "Tethering", "Roaming", "Hotspotting only over NFC"], answer: 1, why: "Tethering works over Bluetooth, Wi-Fi or USB." }
  ]);

  add("nb04", "Module 4: Build a Home Network", [
    { level: "easy", q: "Which router port connects to the cable or DSL modem?", options: ["An Ethernet (LAN) port", "The Internet (WAN) port", "The console port", "Any port"], answer: 1, why: "LAN ports are for local devices." },
    { level: "easy", q: "Which organization creates the 802.11 wireless standards?", options: ["Wi-Fi Alliance", "IEEE", "ISP", "IANA"], answer: 1, why: "The Wi-Fi Alliance tests devices; IEEE writes the standards." },
    { level: "easy", q: "Which frequency bands do home Wi-Fi networks use?", options: ["900 MHz only", "2.4 GHz and 5 GHz", "60 Hz", "1 THz"], answer: 1, why: "These bands are unlicensed." },
    { level: "tricky", q: "An old laptop with only 802.11g cannot join the router. What setting fixes this?", options: ["Disable SSID broadcast", "Enable mixed (legacy) network mode", "Change the channel to 1", "Turn off DHCP"], answer: 1, why: "If the AP accepts only n/ac, older devices cannot connect." },
    { level: "tricky", q: "Is hiding the SSID enough to keep strangers out?", options: ["Yes", "No, you still need strong encryption", "Only on 5 GHz", "Only with Bluetooth"], answer: 1, why: "Hidden SSIDs can still be found." },
    { level: "tricky", q: "Why should the SSID not contain the router brand or model?", options: ["It is too long", "Attackers can look up default settings and known weaknesses for that model", "It breaks DHCP", "It slows the network"], answer: 1, why: "It gives away too much information." },
    { level: "tricky", q: "Bluetooth and 802.11 both use 2.4 GHz. What is the main difference?", options: ["Bluetooth is faster", "802.11 sends at higher power, so it has more range and throughput", "Bluetooth uses fiber", "802.11 cannot carry data"], answer: 1, why: "Bluetooth is low-speed and short-range." },
    { level: "interview", q: "Interview: 'How would you let visitors use your Wi-Fi safely?' Best answer?", options: ["Give them the main password", "Set up guest access: a separate SSID with internet-only access", "Turn off encryption", "Disable DHCP"], answer: 1, why: "Guests cannot reach your home devices." },
    { level: "exam", q: "How long can an SSID be?", options: ["8 characters", "16 characters", "Up to 32 characters", "Unlimited"], answer: 2, why: "It is case-sensitive and alphanumeric." },
    { level: "exam", q: "Which is the most common LAN cable, with 4 twisted pairs?", options: ["Coaxial", "Category 5e", "Fiber", "RJ-11"], answer: 1, why: "Cat 5e is the most common LAN wiring." }
  ]);
})();
