// Networking Basics, Modules 11 to 13. Notes and quizzes written in my own words.
(function () {
  const M = window.STUDY_DATA.modules;

  M.push({
    id: "nb11",
    group: "Networking Basics",
    title: "Module 11: Dynamic Addressing with DHCP",
    notes: [
      { heading: "Before you start", text: "Every device needs an IP address. You can type it in by hand (static) or get it automatically (dynamic). Most networks use DHCP, because it saves time and avoids typing mistakes." },
      { heading: "11.1 Static and dynamic", text: "A static address is typed in by hand. A device needs at least an IP address, a subnet mask and a default gateway. Static suits printers, servers and network devices, which must always have the same address. Dynamic addressing uses DHCP, which gives the address, mask, gateway and other settings such as DNS. The address is leased for a time and then returns to the pool." },
      { heading: "11.1.3 DHCP servers", text: "A DHCP server holds a pool of addresses. In a home or small office, the wireless router usually acts as the DHCP server for local devices. The router's internet side is a DHCP client that gets a public address from the ISP." },
      { heading: "11.2 The DORA process", text: "Discover: the client broadcasts to find a DHCP server (destination 255.255.255.255, MAC FF:FF:FF:FF:FF:FF). Offer: the server offers an address. Request: the client asks to use it. Acknowledge: the server confirms it." }
    ],
    glossary: [
      { en: "Static addressing", de: "Statische Adressierung", meaning: "Address typed in by hand" },
      { en: "Dynamic addressing", de: "Dynamische Adressierung", meaning: "Address given automatically" },
      { en: "DHCP", de: "DHCP", meaning: "Protocol that gives devices their network settings automatically" },
      { en: "Address pool", de: "Adresspool", meaning: "Range of addresses a DHCP server can give out" },
      { en: "Lease", de: "Lease / Leihfrist", meaning: "Time for which an address is given to a device" },
      { en: "Default gateway", de: "Standard-Gateway", meaning: "Router a host uses to reach other networks" },
      { en: "DORA", de: "DORA-Prozess", meaning: "Discover, Offer, Request, Acknowledge" },
      { en: "DHCP client", de: "DHCP-Client", meaning: "Device that asks for an address automatically" }
    ],
    quiz: [
      { level: "easy", q: "What does DHCP stand for?", options: ["Dynamic Host Configuration Protocol", "Digital Host Control Process", "Dynamic Hub Connection Protocol", "Device Host Client Protocol"], answer: 0, why: "DHCP is Dynamic Host Configuration Protocol." },
      { level: "easy", q: "Which settings does a device need at minimum for a static address?", options: ["Only a MAC address", "IP address, subnet mask and default gateway", "Only a DNS name", "A port number and a MAC address"], answer: 1, why: "These three settings let the device work on its network and reach others." },
      { level: "easy", q: "What is a DHCP lease?", options: ["A permanent address", "The time for which an address is given to a device", "A type of cable", "A DNS entry"], answer: 1, why: "A lease expires and the address returns to the pool unless it is renewed." },
      { level: "tricky", q: "Which device would you normally give a static address?", options: ["A laptop used by visitors", "A network printer", "A phone on Wi-Fi", "A guest tablet"], answer: 1, why: "Printers and servers must always be reachable at the same address." },
      { level: "tricky", q: "In DORA, what does the client send first?", options: ["A request for a specific address", "A broadcast Discover message", "An acknowledgment", "A unicast offer"], answer: 1, why: "The client does not know the server's address, so it broadcasts Discover." },
      { level: "tricky", q: "What destination MAC address does a DHCP Discover use?", options: ["00:00:00:00:00:00", "FF:FF:FF:FF:FF:FF", "The server's MAC", "The router's MAC"], answer: 1, why: "Discover is a broadcast, so the destination is the broadcast MAC address." },
      { level: "tricky", q: "Why is a home router often also a DHCP server?", options: ["It cannot do anything else", "It hands out private addresses to devices in the house", "It is required by the ISP", "It gives public addresses to phones"], answer: 1, why: "The router gives local private addresses, gateway and mask to home devices." },
      { level: "tricky", q: "What does the DHCP server's address pool contain?", options: ["Every MAC address on the Internet", "A range of addresses it can offer to clients", "DNS names", "Routing tables"], answer: 1, why: "The pool is the set of addresses the server can assign." },
      { level: "interview", q: "Interview question: 'How does a laptop get an IP address when it joins a café Wi-Fi?' Which answer is best?", options: ["It uses its MAC address as the IP", "It sends a DHCP Discover broadcast, gets an Offer, then Request and Acknowledge", "It types an address from memory", "The ISP mails the address"], answer: 1, why: "A strong answer names DORA and explains the broadcast step." },
      { level: "exam", q: "What does a DHCP client receive from the server besides an IP address?", options: ["A MAC address", "Subnet mask, default gateway and other settings such as DNS", "A cable speed", "A firewall password"], answer: 1, why: "DHCP delivers a bundle of settings, not just the address." }
    ]
  });

  M.push({
    id: "nb12",
    group: "Networking Basics",
    title: "Module 12: Gateways to Other Networks",
    notes: [
      { heading: "Before you start", text: "A computer talks easily to its own network. To reach another network it needs a router, which is the gateway between networks." },
      { heading: "12.1 Routers and default gateways", text: "Each router interface belongs to a different network. A host sends traffic for other networks to its default gateway, which is the router's address on the host's own network. The host gets the gateway statically or from DHCP." },
      { heading: "12.1.3 Boundaries", text: "A wireless router gives private addresses to the internal network. Private addresses cannot be routed on the internet, so the internal network is not reachable from outside by default. This is a useful safety feature. The router's outside interface acts as a DHCP client and gets a public address from the ISP." },
      { heading: "12.3 NAT summary", text: "NAT (Network Address Translation) changes a private source address into the router's public address when a packet goes to the internet, and reverses this for replies. One public address can serve many internal hosts, because the router tracks which host is which. Only traffic leaving the local network needs translation." }
    ],
    glossary: [
      { en: "Router", de: "Router", meaning: "Device that connects different networks" },
      { en: "Gateway", de: "Gateway", meaning: "Device that lets one network reach others" },
      { en: "Default gateway", de: "Standard-Gateway", meaning: "Router a host sends remote traffic to" },
      { en: "Internal network", de: "internes Netzwerk", meaning: "Local network inside a home or office" },
      { en: "External network", de: "externes Netzwerk", meaning: "Network outside, such as the internet" },
      { en: "NAT", de: "NAT (Network Address Translation)", meaning: "Changes private addresses to public ones and back" },
      { en: "Wireless router", de: "WLAN-Router", meaning: "Router that also provides Wi-Fi" },
      { en: "Public address", de: "öffentliche Adresse", meaning: "Address reachable on the internet" }
    ],
    quiz: [
      { level: "easy", q: "What is a default gateway?", options: ["A file server", "The router address a host sends remote traffic to", "A DNS server", "A switch port"], answer: 1, why: "Remote traffic goes to the default gateway, which is the local router interface." },
      { level: "easy", q: "What does NAT do?", options: ["Encrypts data", "Translates private addresses to public ones and back", "Assigns MAC addresses", "Measures bandwidth"], answer: 1, why: "NAT translates private source addresses for internet traffic." },
      { level: "easy", q: "Are private IPv4 addresses routable on the internet?", options: ["Yes, always", "No, they must be translated first", "Only in IPv6", "Only on routers"], answer: 1, why: "Private addresses are not routable publicly, so NAT is used." },
      { level: "tricky", q: "A host on 192.168.1.20 wants to reach a server on 8.8.8.8. Where does its frame go first?", options: ["Directly to 8.8.8.8's MAC", "To the default gateway's MAC address", "To a broadcast address", "To the DNS server's IP"], answer: 1, why: "The destination network is remote, so the frame goes to the router's MAC address." },
      { level: "tricky", q: "Why is the internal network not directly reachable from the internet by default?", options: ["It is switched off", "Private addresses cannot be routed on the internet", "Routers block all traffic", "DHCP hides it"], answer: 1, why: "Private addresses have no public route, which acts as a basic safety boundary." },
      { level: "tricky", q: "How can many devices share one public address?", options: ["They use the same MAC", "NAT tracks which internal host each translation belongs to", "They take turns", "They use DHCP leases"], answer: 1, why: "The router keeps a translation table so replies return to the correct device." },
      { level: "tricky", q: "Where does a host get its default gateway address?", options: ["From DNS only", "Statically typed in, or from DHCP", "From the MAC table", "From the switch"], answer: 1, why: "Both methods are used, so the answer must include static and DHCP." },
      { level: "interview", q: "Interview question: 'What is NAT and why do we need it?' Which answer is best?", options: ["It is a type of cable", "It lets private addresses reach the internet by translating them to a public address, which saves public IPv4 addresses", "It makes the internet faster", "It is a firewall rule"], answer: 1, why: "A good answer mentions translation and the saving of public addresses." },
      { level: "exam", q: "Which device connects the internal network to the outside world in a typical home?", options: ["A switch", "A wireless router", "A hub", "A patch panel"], answer: 1, why: "The wireless router is the boundary between internal and external networks." }
    ]
  });

  M.push({
    id: "nb13",
    group: "Networking Basics",
    title: "Module 13: The ARP Process",
    notes: [
      { heading: "Before you start", text: "To send data a computer needs an IP address (Layer 3) and a MAC address (Layer 2). The IP tells the packet where to go. The MAC tells the frame which network card on the local network should receive it. ARP connects the two when only the IP is known." },
      { heading: "13.1 Same network or remote", text: "If the destination is on the same network, the frame's destination MAC is the destination device's MAC. If it is on a remote network, the frame's destination MAC is the default gateway's MAC. The IP addresses stay the same from start to end, while MAC addresses change on each link." },
      { heading: "13.2 Broadcast domains", text: "A broadcast reaches every device in its domain. Switch ports belong to the same broadcast domain. Routers split networks into separate broadcast domains and do not forward broadcasts." },
      { heading: "13.2.5 ARP steps", text: "1. The sender broadcasts an ARP request with the MAC address FF:FF:FF:FF:FF:FF, asking who has the destination IP. 2. The host with that IP replies with its MAC address. 3. The sender stores the pair in its ARP table, so next time it can send directly." },
      { heading: "Remember", text: "ARP is a broadcast, so the host that answers must be in the same broadcast domain as the sender." }
    ],
    glossary: [
      { en: "ARP", de: "ARP (Address Resolution Protocol)", meaning: "Finds the MAC address for a known IPv4 address" },
      { en: "ARP table", de: "ARP-Tabelle", meaning: "Stored list of IP and MAC address pairs" },
      { en: "MAC address", de: "MAC-Adresse", meaning: "Hardware address of a network card" },
      { en: "Broadcast MAC", de: "Broadcast-MAC-Adresse (FF:FF:FF:FF:FF:FF)", meaning: "MAC address that reaches all devices" },
      { en: "Broadcast domain", de: "Broadcast-Domäne", meaning: "Devices that receive each other's broadcasts" },
      { en: "Default gateway", de: "Standard-Gateway", meaning: "Router that forwards traffic to other networks" },
      { en: "Frame", de: "Frame / Rahmen", meaning: "Layer 2 unit of data on Ethernet" },
      { en: "Neighbor Discovery", de: "Neighbor Discovery (IPv6)", meaning: "IPv6 method to find MAC addresses" }
    ],
    quiz: [
      { level: "easy", q: "What does ARP do?", options: ["Assigns IP addresses", "Finds the MAC address for a known IPv4 address", "Routes packets between networks", "Encrypts traffic"], answer: 1, why: "ARP maps an IPv4 address to a MAC address on the same network." },
      { level: "easy", q: "What is the broadcast MAC address?", options: ["00:00:00:00:00:00", "FF:FF:FF:FF:FF:FF", "127.0.0.1", "255.255.255.0"], answer: 1, why: "FF:FF:FF:FF:FF:FF reaches every device on the local network." },
      { level: "easy", q: "Where are ARP results stored?", options: ["In the ARP table", "In DNS", "In the DHCP pool", "In the subnet mask"], answer: 0, why: "The learned IP and MAC pairs go in the ARP table." },
      { level: "tricky", q: "A host wants to reach a server on a remote network. Which MAC address goes in the frame?", options: ["The server's MAC", "The default gateway's MAC", "The DNS server's MAC", "The broadcast MAC"], answer: 1, why: "The frame is addressed to the router, which forwards the packet onward." },
      { level: "tricky", q: "Do IP addresses change along the path of a packet across routers?", options: ["Yes, at every router", "No, source and destination IPs stay the same; MAC addresses change on each link", "Only the source changes", "Only the destination changes"], answer: 1, why: "End-to-end IP addresses stay fixed. Layer 2 addresses are rewritten at each hop." },
      { level: "tricky", q: "Why do routers stop broadcasts?", options: ["Broadcasts are encrypted", "Routers split broadcast domains and do not forward broadcasts", "Routers have no MAC addresses", "Broadcasts are only for IPv6"], answer: 1, why: "The router is the edge of each broadcast domain." },
      { level: "tricky", q: "What happens after a host has learned a MAC address with ARP?", options: ["It repeats the ARP request every time", "It stores the pair in the ARP table and sends directly", "It asks the DNS server", "It changes its IP"], answer: 1, why: "The ARP table avoids repeating broadcasts." },
      { level: "interview", q: "Interview question: 'Your host sends traffic to a different subnet. What MAC address does the frame use?' Which answer is best?", options: ["The final server's MAC", "The MAC of the default gateway", "The broadcast MAC", "The switch's MAC"], answer: 1, why: "This is the key rule for remote traffic: the router's MAC, with the final IP inside." },
      { level: "exam", q: "What is the main difference between an IP address and a MAC address?", options: ["IP is hardware, MAC is logical", "IP is logical and routed; MAC is hardware and used on the local link", "They are the same", "MAC is 128 bits, IP is 32 bits"], answer: 1, why: "IP routes across networks, while MAC delivers frames on one local link." }
    ]
  });
})();
