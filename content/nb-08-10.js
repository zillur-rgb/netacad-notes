// Networking Basics, Modules 8 to 10. Notes and quizzes written in my own words.
(function () {
  const M = window.STUDY_DATA.modules;

  M.push({
    id: "nb08",
    group: "Networking Basics",
    title: "Module 8: The Internet Protocol",
    notes: [
      { heading: "Before you start", text: "IP gives each device an address so data knows where to go. Without an address, a packet is a letter with no street." },
      { heading: "8.1 Purpose of an IPv4 address", text: "An IPv4 address is a logical address that identifies one host on a network. It must be unique on its network. Each packet carries a source and a destination IP address. The address belongs to a network interface (the network card or Wi-Fi adapter). Routers have addresses on each interface, because they connect networks." },
      { heading: "8.2 Structure", text: "An IPv4 address is 32 bits, split into four 8-bit octets. It is written in dotted-decimal, for example 209.165.200.1. Each address has a network part and a host part. The subnet mask shows the split. With 192.168.5.11 and 255.255.255.0, the network is 192.168.5 and the host is 11." },
      { heading: "Why this helps", text: "Hierarchical addressing means routers only need the network part to forward a packet to the right network. Devices with the same network part can talk directly. Devices with a different network part need a router." },
      { heading: "Analogy", text: "A postal address works the same way. The postcode and city are the network part. The street and house number are the host part. Your own address on the letter is the source address." }
    ],
    glossary: [
      { en: "IPv4 address", de: "IPv4-Adresse", meaning: "32-bit address identifying a device on a network" },
      { en: "Octet", de: "Oktett", meaning: "A group of 8 bits" },
      { en: "Host", de: "Host / Endgerät", meaning: "Any device with an IP address" },
      { en: "Subnet mask", de: "Subnetzmaske", meaning: "Shows which part of an address is the network" },
      { en: "Network portion", de: "Netzwerkanteil", meaning: "The part of an address that names the network" },
      { en: "Host portion", de: "Hostanteil", meaning: "The part of an address that names the device" },
      { en: "Source IP address", de: "Quell-IP-Adresse", meaning: "Address of the sender" },
      { en: "Router", de: "Router", meaning: "Device that moves packets between networks" }
    ],
    quiz: [
      { level: "easy", q: "How many bits long is an IPv4 address?", options: ["8", "16", "32", "128"], answer: 2, why: "IPv4 addresses are 32 bits, written as four octets." },
      { level: "easy", q: "How many octets does an IPv4 address contain?", options: ["2", "4", "6", "8"], answer: 1, why: "Four octets of 8 bits each make 32 bits." },
      { level: "easy", q: "In 192.168.5.11 with mask 255.255.255.0, which part is the host?", options: ["192.168.5", "11", "192", "255"], answer: 1, why: "The first three octets are the network part. The last octet is the host." },
      { level: "tricky", q: "Why do routers only need the network part of a destination address?", options: ["Because hosts have no address", "Because they forward packets to the right network, not to each device", "Because the host part is encrypted", "Because the host part is always zero"], answer: 1, why: "Hierarchical addressing lets routers route by network, which keeps routing tables small." },
      { level: "tricky", q: "Which address is unique to one network interface on a device?", options: ["The subnet mask", "The IP address on that interface", "The default gateway name", "The port number"], answer: 1, why: "An IP address belongs to a network interface and must be unique on its network." },
      { level: "tricky", q: "A host with 10.1.1.5 wants to reach 10.1.2.9 with mask 255.255.255.0. Are they on the same network?", options: ["Yes, both start with 10", "No, the network parts are 10.1.1 and 10.1.2", "Yes, because both are private", "Only if the mask is /8"], answer: 1, why: "With a /24 mask the network parts are 10.1.1 and 10.1.2, so a router is needed." },
      { level: "tricky", q: "What does the source IP address in a packet tell the receiver?", options: ["Where the packet will go next", "Who sent the packet, so a reply can be sent back", "The MAC address of the switch", "The speed of the link"], answer: 1, why: "The source address is where replies are sent." },
      { level: "tricky", q: "What is dotted-decimal notation?", options: ["Writing addresses in binary with dots", "Writing an IPv4 address as four decimal numbers separated by dots", "Writing MAC addresses in hex", "Writing ports with colons"], answer: 1, why: "Each octet is shown in decimal and separated by dots." },
      { level: "interview", q: "Interview question: 'What is an IPv4 address made of?' Which answer is best?", options: ["A MAC address and a port", "A 32-bit logical address with a network part and a host part", "A domain name", "A cable type"], answer: 1, why: "A precise answer includes 32 bits, the network and host parts, and the mask's role." },
      { level: "interview", q: "A candidate says 'the subnet mask tells the device which part of the address is the network.' Is that correct?", options: ["No, the mask is the host address", "Yes, the mask marks the network bits", "No, the mask is a MAC address", "Yes, but only for IPv6"], answer: 1, why: "The mask marks which bits are the network part. It is the key to working out local versus remote." },
      { level: "exam", q: "Which of these is an example of a valid dotted-decimal IPv4 address?", options: ["192.168.256.1", "10.0.0.1", "300.1.1.1", "A1.B2.C3.D4"], answer: 1, why: "Each octet must be a decimal number from 0 to 255." }
    ]
  });

  M.push({
    id: "nb09",
    group: "Networking Basics",
    title: "Module 9: IPv4 and Network Segmentation",
    notes: [
      { heading: "Before you start", text: "You need three basics: binary (bit values 128, 64, 32, 16, 8, 4, 2, 1), the 32-bit structure of IPv4, and how a subnet mask splits network from host." },
      { heading: "Worked example", text: "192.168.1.10 /24: the network is 192.168.1.0, the broadcast is 192.168.1.255, and the usable hosts are 192.168.1.1 to 192.168.1.254 (254 devices). A bigger network has fewer network bits, so it has more host bits. /16 gives 65,534 hosts." },
      { heading: "9.1 Unicast, broadcast and multicast", text: "Unicast is one sender to one receiver, used for most normal traffic. Broadcast is one sender to everyone on the local network. The limited broadcast 255.255.255.255 never leaves the local network. Multicast is one sender to a chosen group, for example 224.0.0.0 to 239.255.255.255. Only group members process it." },
      { heading: "9.2 Address types", text: "Public addresses can be routed on the internet. Private addresses (RFC 1918) cannot: 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16. NAT changes private source addresses to a public address when traffic leaves a network. Loopback 127.0.0.1 means this device itself. Link-local 169.254.0.0/16 is used when DHCP fails. Classful addressing (classes A, B and C) is old; we use CIDR now." },
      { heading: "9.3 Segmentation", text: "Switches pass broadcasts on, so a switched network is one broadcast domain. Routers stop broadcasts. Large broadcast domains slow networks down, so we split them with subnets. Example: 400 users in 172.16.0.0/16 can be split into 172.16.0.0/24 and 172.16.1.0/24, which keep broadcasts inside each subnet. Segmentation also improves security and limits the damage from faults." }
    ],
    glossary: [
      { en: "Unicast", de: "Unicast", meaning: "One sender to one receiver" },
      { en: "Broadcast", de: "Broadcast (Rundsendung)", meaning: "One sender to all devices on the local network" },
      { en: "Multicast", de: "Multicast (Gruppenruf)", meaning: "One sender to a group of devices" },
      { en: "Broadcast domain", de: "Broadcast-Domäne", meaning: "Area where a broadcast is heard" },
      { en: "Subnet", de: "Subnetz", meaning: "A smaller network created from a larger one" },
      { en: "CIDR", de: "CIDR", meaning: "Prefix notation such as /24 for choosing network sizes" },
      { en: "NAT", de: "Network Address Translation", meaning: "Changes private addresses to public ones" },
      { en: "Loopback address", de: "Loopback-Adresse", meaning: "127.0.0.1, the device itself" }
    ],
    quiz: [
      { level: "easy", q: "What is the network address of 192.168.1.10 /24?", options: ["192.168.1.0", "192.168.1.10", "192.168.1.255", "192.168.0.0"], answer: 0, why: "Host bits set to zero give the network address, 192.168.1.0." },
      { level: "easy", q: "Which address is the limited broadcast?", options: ["127.0.0.1", "169.254.0.1", "255.255.255.255", "224.0.0.5"], answer: 2, why: "255.255.255.255 is the limited broadcast and is never forwarded by routers." },
      { level: "easy", q: "Which address range is private?", options: ["8.8.8.8", "172.16.0.0 to 172.31.255.255", "1.1.1.1", "224.0.0.0"], answer: 1, why: "172.16.0.0/12 is one of the three RFC 1918 private ranges." },
      { level: "tricky", q: "How many usable host addresses does a /24 network have?", options: ["256", "255", "254", "252"], answer: 2, why: "256 addresses minus the network and broadcast addresses leaves 254." },
      { level: "tricky", q: "Why does a switch not stop a broadcast, while a router does?", options: ["Switches are faster", "Switches forward at Layer 2 and pass broadcasts on; routers work at Layer 3 and stop them", "Routers use MAC addresses", "Switches cannot read frames"], answer: 1, why: "A switch floods broadcasts within its network. A router is the boundary of a broadcast domain." },
      { level: "tricky", q: "400 users are in 172.16.0.0/16 and each subnet should hold 200. Which split is correct?", options: ["One /24 subnet", "Two /24 subnets, for example 172.16.0.0/24 and 172.16.1.0/24", "Four /30 subnets", "One /8 subnet"], answer: 1, why: "A /24 holds 254 hosts, so two of them cover 400 users and keep broadcasts smaller." },
      { level: "tricky", q: "What does NAT do at the edge of a home network?", options: ["Encrypts all traffic", "Translates private source addresses into a public address and back", "Assigns MAC addresses", "Blocks all incoming ports"], answer: 1, why: "NAT lets many private hosts share one public address and tracks replies." },
      { level: "tricky", q: "What is the purpose of 127.0.0.1?", options: ["A default gateway for home routers", "A loopback test address meaning this device itself", "A link-local address", "A multicast group"], answer: 1, why: "Loopback traffic never leaves the device, so ping 127.0.0.1 tests the local IP stack." },
      { level: "interview", q: "Interview question: 'Why do we segment networks?' Which answer is strongest?", options: ["To use more cable", "To keep broadcasts small, improve performance, control access between parts and limit the impact of faults", "To remove the need for IP addresses", "Because routers require it"], answer: 1, why: "A complete answer covers performance, security and fault isolation." },
      { level: "interview", q: "A candidate says 'classful addressing is outdated; we use CIDR with variable prefix lengths.' Is that correct?", options: ["No, classful is still standard", "Yes, CIDR lets us choose network sizes that fit our needs", "No, CIDR only works in IPv6", "Yes, but CIDR removes private addresses"], answer: 1, why: "CIDR replaced fixed classes and allows efficient address use." },
      { level: "exam", q: "Which of these best describes multicast?", options: ["One sender to all devices on a network", "One sender to a chosen group of receivers", "One sender to one receiver", "A message that is never delivered"], answer: 1, why: "Multicast sends to a group that has subscribed, unlike broadcast which reaches everyone." }
    ]
  });

  M.push({
    id: "nb10",
    group: "Networking Basics",
    title: "Module 10: IPv6 Addressing Formats and Rules",
    notes: [
      { heading: "Before you start", text: "IPv4 has about 4.3 billion addresses, which is not enough. IPv6 uses 128-bit addresses to give every device its own address again." },
      { heading: "10.1 Why IPv6 and how it coexists", text: "NAT was a quick fix that let many private devices share one public IPv4 address. IPv6 is the long-term fix. During the transition, three methods help the two work together: dual stack (a device runs both), tunnelling (an IPv6 packet rides inside an IPv4 packet) and translation (NAT64 converts between them). Tunnelling and translation are only for the transition." },
      { heading: "10.2 Writing IPv6 addresses", text: "An IPv6 address has 128 bits, written in hexadecimal as 32 digits. These form eight groups of four hex digits, called hextets, separated by colons. Hex is base 16, using 0 to 9 and A to F. One hex digit stands for 4 bits. IPv6 is not case-sensitive." },
      { heading: "Rule 1: leading zeros", text: "You may drop leading zeros in a hextet, so 00ab becomes ab. You may NOT drop trailing zeros, because abc could mean 0abc or abc0." },
      { heading: "Rule 2: double colon", text: "A run of all-zero hextets can be replaced by :: once in an address. Using it twice would make the address ambiguous. Example: 2001:0db8:cafe:0001:0000:0000:0000:0001 becomes 2001:db8:cafe:1::1." }
    ],
    glossary: [
      { en: "IPv6", de: "IPv6", meaning: "Newer IP system with 128-bit addresses" },
      { en: "Hexadecimal", de: "Hexadezimal", meaning: "Base-16 number system using 0 to 9 and A to F" },
      { en: "Hextet", de: "Hextett", meaning: "A 16-bit group written as four hex digits" },
      { en: "Double colon", de: "Doppelpunkt-Notation (::)", meaning: "Shortcut for a run of zero hextets; used only once" },
      { en: "Dual stack", de: "Dual Stack", meaning: "A device runs IPv4 and IPv6 at the same time" },
      { en: "Tunnelling", de: "Tunneling", meaning: "IPv6 packet carried inside an IPv4 packet" },
      { en: "NAT64", de: "NAT64", meaning: "Translation between IPv4 and IPv6" },
      { en: "Leading zero", de: "Führende Null", meaning: "A zero at the start of a hextet, which can be dropped" }
    ],
    quiz: [
      { level: "easy", q: "How many bits is an IPv6 address?", options: ["32", "64", "128", "256"], answer: 2, why: "IPv6 addresses are 128 bits long." },
      { level: "easy", q: "How many hextets does an IPv6 address have?", options: ["4", "6", "8", "16"], answer: 2, why: "Eight hextets of four hex digits each make 128 bits." },
      { level: "easy", q: "Which symbol replaces a run of zero hextets?", options: ["..", "::", "--", "//"], answer: 1, why: "The double colon :: stands in for a run of all-zero hextets." },
      { level: "tricky", q: "Can you write 0abc as abc0 when shortening?", options: ["Yes, zeros can move", "No, you may only drop leading zeros, not trailing zeros", "Yes, but only in uppercase", "No, you cannot drop any zeros"], answer: 1, why: "Trailing zeros change the value, so they must stay." },
      { level: "tricky", q: "Why can :: appear only once in an address?", options: ["It is a reserved character", "If it appeared twice, nobody could tell how many zeros each one stands for", "IPv6 has only one hextet", "It is a security rule"], answer: 1, why: "Two double colons would make the zero count ambiguous." },
      { level: "tricky", q: "Shorten 2001:0db8:0000:0000:0000:ff00:0042:8329 following the rules.", options: ["2001:db8::ff00:42:8329", "2001:db8:0:0:0:ff00:42:8329 only", "2001:0db8::ff00:0042:8329", "2001:db8::ff00::42:8329"], answer: 0, why: "Drop leading zeros and replace the zero run with one double colon." },
      { level: "tricky", q: "Which technique lets IPv6 packets cross an IPv4-only network?", options: ["Dual stack", "Tunnelling", "Double colon", "Subnetting"], answer: 1, why: "Tunnelling wraps an IPv6 packet in an IPv4 packet for the crossing." },
      { level: "tricky", q: "What is the main reason IPv6 was created?", options: ["To make addresses shorter", "IPv4 address exhaustion", "To remove routers", "To replace the MAC address"], answer: 1, why: "There are not enough IPv4 addresses for all devices, so IPv6 provides a far larger space." },
      { level: "interview", q: "Interview question: 'Explain the two IPv6 shortening rules.' Which answer is best?", options: ["Remove any zero and use a dash", "Leading zeros can be dropped; one run of zero hextets can become ::", "Convert to binary", "Remove all colons"], answer: 1, why: "Stating both rules clearly, with the once-only limit for ::, shows solid understanding." },
      { level: "interview", q: "A candidate says 'dual stack means the device runs both IPv4 and IPv6 at the same time.' Is that right?", options: ["No, it means one protocol replaces the other", "Yes, both protocols run on the same device", "No, it means a tunnel", "Yes, but only on routers"], answer: 1, why: "Dual stack is exactly that: both stacks active, which helps during transition." },
      { level: "exam", q: "Which is a valid IPv6 notation?", options: ["2001:db8::1::2", "2001:db8::1", "2001:db8:::1", "2001-db8::1"], answer: 1, why: "Only one :: is allowed, and colons separate the groups." }
    ]
  });
})();
