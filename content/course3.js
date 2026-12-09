// Course 3: Network Addressing and Basic Troubleshooting. Notes come from content/md/c3mXX.md.
// Quiz questions are written in my own words: about 3 easy, the rest tricky, interview or exam style.
(function () {
  const M = window.STUDY_DATA.modules;
  const G = "Course 3";
  const add = (id, title, quiz) => M.push({ id, group: G, title, notes: [], quiz });

  add("c3m01", "Module 1: Physical Layer", [
    { level: "easy", q: "Which connector is used on UTP Ethernet cables?", options: ["SC", "RJ-45", "BNC", "LC"], answer: 1, why: "RJ-45 is the 8-pin Ethernet connector." },
    { level: "easy", q: "What does fiber use to send data?", options: ["Electrical pulses", "Light pulses", "Radio waves", "Sound"], answer: 1, why: "That is why it is immune to EMI." },
    { level: "easy", q: "What is attenuation?", options: ["Signal gets stronger", "Signal weakens over distance", "Two wires touch", "A cable is unplugged"], answer: 1, why: "It limits copper cable length." },
    { level: "tricky", q: "Which cable connects a PC to a switch?", options: ["Crossover", "Straight-through", "Rollover", "Coax"], answer: 1, why: "Unlike devices use straight-through." },
    { level: "tricky", q: "Which cable connects a PC to a Cisco console port?", options: ["Straight-through", "Crossover", "Rollover", "Fiber"], answer: 2, why: "Rollover is Cisco's console cable." },
    { level: "tricky", q: "Throughput is lower than bandwidth. Goodput is…", options: ["higher than throughput", "throughput minus overhead, so even lower", "the same as bandwidth", "the cable length"], answer: 1, why: "Goodput counts only usable data." },
    { level: "tricky", q: "Which fiber type goes hundreds of kilometers?", options: ["Multimode", "Single-mode", "UTP", "STP"], answer: 1, why: "MMF works up to about 500 m." },
    { level: "interview", q: "Interview: 'When would you use fiber instead of copper?' Best answer?", options: ["Always, it is cheaper", "For long distances, high bandwidth or places with electrical interference", "Only for phones", "Never in companies"], answer: 1, why: "Name distance, bandwidth and EMI immunity." },
    { level: "exam", q: "How does UTP reduce interference without a shield?", options: ["Thicker plastic", "Cancellation by twisting pairs, and different twist rates", "Using fiber inside", "Grounding"], answer: 1, why: "Twisting cancels magnetic fields." },
    { level: "exam", q: "Which encoding is used by 10 Mbps Ethernet?", options: ["4B/5B", "8B/10B", "Manchester", "NRZ only"], answer: 2, why: "Transition in the middle of each bit." }
  ]);

  add("c3m02", "Module 2: Data Link Layer", [
    { level: "easy", q: "In which topology do all devices connect to one central switch?", options: ["Bus", "Ring", "Star", "Mesh"], answer: 2, why: "The most common LAN topology." },
    { level: "easy", q: "Full-duplex means…", options: ["send or receive, one at a time", "send and receive at the same time", "only receive", "no collisions possible on hubs"], answer: 1, why: "A PC on a switch runs full-duplex." },
    { level: "easy", q: "Which access method do Wi-Fi networks use?", options: ["CSMA/CD", "CSMA/CA", "Token passing", "None"], answer: 1, why: "Wireless avoids collisions." },
    { level: "tricky", q: "One end of a link is half-duplex and the other is full-duplex. What happens?", options: ["It works perfectly", "Duplex mismatch: slow and error-prone link", "The link turns into fiber", "The switch reboots"], answer: 1, why: "Both ends must match." },
    { level: "tricky", q: "Branches can only talk to each other through the head office. Which WAN topology is this?", options: ["Point-to-point", "Hub and spoke", "Full mesh", "Bus"], answer: 1, why: "All traffic goes through the hub." },
    { level: "tricky", q: "Why don't modern switched Ethernet networks need CSMA/CD?", options: ["They use fiber only", "Switches and NICs run full-duplex, so collisions do not happen", "CSMA/CD is illegal", "They use tokens"], answer: 1, why: "Each port is its own collision domain in full-duplex." },
    { level: "tricky", q: "What does the data link layer look at to decide framing and access?", options: ["Physical topology", "Logical topology", "Cable colour", "IP address only"], answer: 1, why: "The logical topology drives framing." },
    { level: "interview", q: "Interview: 'CSMA/CD vs CSMA/CA?' Best answer?", options: ["They are the same", "CD detects collisions on wired shared media; CA avoids collisions on wireless because radios cannot reliably hear them", "CA is for fiber", "CD is for Wi-Fi"], answer: 1, why: "Name the medium and detect vs avoid." },
    { level: "exam", q: "Which topology connects every device to every other device?", options: ["Star", "Mesh", "Bus", "Hub and spoke"], answer: 1, why: "High availability, high cost." },
    { level: "exam", q: "Token Ring is an example of…", options: ["contention-based access", "controlled access", "CSMA/CA", "full-duplex"], answer: 1, why: "Nodes take turns." }
  ]);

  add("c3m03", "Module 3: Routing at the Network Layer", [
    { level: "easy", q: "What is the default route in IPv4?", options: ["127.0.0.1", "0.0.0.0/0", "255.255.255.255", "192.168.0.0/16"], answer: 1, why: "It matches any destination." },
    { level: "easy", q: "Which Windows command shows the host routing table?", options: ["ipconfig", "route print", "show ip route", "arp -a"], answer: 1, why: "netstat -r shows the same." },
    { level: "easy", q: "Which command shows the routing table on a Cisco router?", options: ["show ip route", "route print", "show arp", "show version"], answer: 0, why: "It lists routes with codes." },
    { level: "tricky", q: "A router has routes to 10.0.0.0/8 and 10.1.1.0/24. A packet goes to 10.1.1.10. Which route is used?", options: ["10.0.0.0/8", "10.1.1.0/24", "The default route", "Both"], answer: 1, why: "The longest (most specific) match wins." },
    { level: "tricky", q: "In show ip route, what does code 'O' mean?", options: ["Static", "OSPF", "Connected", "Local"], answer: 1, why: "C connected, L local, S static, D EIGRP." },
    { level: "tricky", q: "The R1-R2 link fails. Which routes adjust automatically?", options: ["Static routes", "Dynamic routes learned by OSPF or EIGRP", "Connected routes", "None"], answer: 1, why: "Static routes need manual changes." },
    { level: "tricky", q: "How does an IPv6 host learn whether a destination is local?", options: ["Subnet mask AND", "The router advertises the network prefix", "ARP", "DNS"], answer: 1, why: "IPv4 uses the mask; IPv6 uses router advertisements." },
    { level: "interview", q: "Interview: 'Static vs dynamic routing?' Best answer?", options: ["Static is automatic", "Static is typed by hand and does not adapt; dynamic protocols like OSPF learn routes and adapt to failures", "They are the same", "Dynamic is only for IPv6"], answer: 1, why: "Add when each fits: small vs larger networks." },
    { level: "exam", q: "Which entries go into a routing table automatically when an interface is up with an IP?", options: ["Static routes", "Directly connected networks", "OSPF routes", "Default routes"], answer: 1, why: "Code C and L entries." },
    { level: "exam", q: "Which command creates a static route on R1 to 10.1.1.0/24 via 209.165.200.226?", options: ["ip route 10.1.1.0 255.255.255.0 209.165.200.226", "route add 10.1.1.0", "static 10.1.1.0/24", "ip default-gateway 209.165.200.226"], answer: 0, why: "Network, mask, next hop." }
  ]);

  add("c3m04", "Module 4: IPv6 Addressing", [
    { level: "easy", q: "Which prefix do link-local addresses start with?", options: ["2000::/3", "fe80::/10", "fc00::/7", "ff00::/8"], answer: 1, why: "LLAs never leave the link." },
    { level: "easy", q: "Which prefix do multicast addresses start with?", options: ["ff00::/8", "fe80::/10", "2000::/3", "::1"], answer: 0, why: "Multicast is ff00::/8." },
    { level: "easy", q: "What is the usual IPv6 subnet prefix length?", options: ["/24", "/48", "/64", "/128"], answer: 2, why: "SLAAC needs /64." },
    { level: "tricky", q: "Which address type is routable on the internet?", options: ["LLA", "ULA", "GUA", "Loopback"], answer: 2, why: "GUAs come from 2000::/3." },
    { level: "tricky", q: "With SLAAC, where does the host get the prefix from?", options: ["DHCPv6 server", "Router Advertisement", "DNS", "ARP"], answer: 1, why: "It adds its own interface ID." },
    { level: "tricky", q: "What does EUI-64 insert into the middle of the MAC address?", options: ["00:00", "ff:fe", "fe:80", "ff:ff"], answer: 1, why: "And it flips the 7th bit." },
    { level: "tricky", q: "In show ipv6 route, a /128 entry with code L is…", options: ["a remote network", "the router's own interface address", "the default route", "a multicast group"], answer: 1, why: "L = local." },
    { level: "interview", q: "Interview: 'SLAAC vs DHCPv6?' Best answer?", options: ["Same thing", "With SLAAC the host builds its own address from the RA prefix; with stateful DHCPv6 a server assigns it; stateless DHCPv6 adds DNS settings to SLAAC", "SLAAC needs a server", "DHCPv6 is only for routers"], answer: 1, why: "Mentioning the mixed mode shows depth." },
    { level: "exam", q: "Which group do all IPv6 devices join, like an IPv4 broadcast?", options: ["ff02::2", "ff02::1", "fe80::1", "::1"], answer: 1, why: "ff02::2 is all routers." },
    { level: "exam", q: "Which Cisco command gives an interface a static LLA of fe80::1?", options: ["ipv6 address fe80::1 link-local", "ipv6 enable fe80::1", "ip address fe80::1", "ipv6 link fe80::1"], answer: 0, why: "Short LLAs are easier to read." }
  ]);

  add("c3m05", "Module 5: IPv6 Neighbor Discovery", [
    { level: "easy", q: "What replaces ARP in IPv6?", options: ["DHCPv6", "Neighbor Discovery", "DNS", "NAT"], answer: 1, why: "ND uses ICMPv6." },
    { level: "easy", q: "Which message asks 'who has this IPv6 address?'", options: ["NA", "NS", "RA", "RS"], answer: 1, why: "Neighbor Solicitation." },
    { level: "easy", q: "Which message does a router send with the prefix?", options: ["RS", "RA", "NS", "NA"], answer: 1, why: "Router Advertisement." },
    { level: "tricky", q: "Which pair is used between hosts for address resolution?", options: ["RS and RA", "NS and NA", "Echo Request and Reply", "Discover and Offer"], answer: 1, why: "RS/RA are between hosts and routers." },
    { level: "tricky", q: "Where are NS messages sent?", options: ["To the broadcast address", "To the solicited-node multicast address", "To ff02::2", "To the DNS server"], answer: 1, why: "So only the matching NIC reacts." },
    { level: "tricky", q: "Why is ND more efficient than ARP broadcasts?", options: ["It is encrypted", "It uses multicast, so other NICs can ignore frames without disturbing the CPU", "It uses TCP", "It never sends messages"], answer: 1, why: "Broadcasts make every host process the frame." },
    { level: "tricky", q: "How many ICMPv6 messages does ND use?", options: ["2", "3", "5", "7"], answer: 2, why: "NS, NA, RS, RA and Redirect." },
    { level: "interview", q: "Interview: 'How does an IPv6 PC find the MAC of a neighbour?' Best answer?", options: ["ARP broadcast", "It sends a Neighbor Solicitation to the solicited-node multicast address and gets a Neighbor Advertisement with the MAC", "It asks DNS", "It uses DHCPv6"], answer: 1, why: "Contrast it with ARP to show understanding." },
    { level: "exam", q: "Which ND message tells a host about a better next hop?", options: ["RA", "Redirect", "NA", "RS"], answer: 1, why: "Beyond the course scope, but good to know." },
    { level: "exam", q: "Which RFC defines IPv6 Neighbor Discovery?", options: ["RFC 1918", "RFC 4861", "RFC 791", "RFC 2131"], answer: 1, why: "From the glossary." }
  ]);

  add("c3m06", "Module 6: Cisco Switches and Routers", [
    { level: "easy", q: "Where is the startup configuration stored?", options: ["RAM", "Flash", "NVRAM", "ROM"], answer: 2, why: "IOS is in flash; running-config in RAM." },
    { level: "easy", q: "What does POST do when a switch starts?", options: ["Loads DNS", "Runs a self-test of the hardware", "Assigns IP addresses", "Deletes the config"], answer: 1, why: "SYST LED green = passed." },
    { level: "easy", q: "Which management method works even when the network is down?", options: ["SSH", "Telnet", "Console", "HTTP"], answer: 2, why: "Console is out-of-band." },
    { level: "tricky", q: "Which forwarding method checks the CRC before sending?", options: ["Cut-through", "Fast-forward", "Store-and-forward", "Fragment-free"], answer: 2, why: "It discards corrupt frames." },
    { level: "tricky", q: "You change the hostname but forget to save. What happens after a reboot?", options: ["The new name stays", "The old name returns from the startup config", "The switch has no name", "The IOS is erased"], answer: 1, why: "Running config is lost on reboot." },
    { level: "tricky", q: "A server on a 10 Gbps port talks to PCs on 1 Gbps ports. Which buffering helps most?", options: ["Port-based memory", "Shared memory", "No buffering", "NVRAM"], answer: 1, why: "Shared memory suits asymmetric switching." },
    { level: "tricky", q: "What does Auto-MDIX do?", options: ["Sets speed", "Detects the cable type so straight-through or crossover both work", "Encrypts traffic", "Assigns VLANs"], answer: 1, why: "Re-enable it with mdix auto." },
    { level: "interview", q: "Interview: 'Store-and-forward vs cut-through?' Best answer?", options: ["Same thing", "Store-and-forward receives the whole frame and checks CRC; cut-through forwards after reading the destination MAC, faster but may pass bad frames", "Cut-through is for routers", "Store-and-forward is obsolete"], answer: 1, why: "Name the trade-off: reliability vs latency." },
    { level: "exam", q: "Which variant of cut-through checks the first 64 bytes?", options: ["Fast-forward", "Fragment-free", "Store-and-forward", "Shared"], answer: 1, why: "It catches collision fragments." },
    { level: "exam", q: "Gigabit Ethernet ports work only in…", options: ["half-duplex", "full-duplex", "either", "simplex"], answer: 1, why: "From the duplex lesson." }
  ]);

  add("c3m07", "Module 7: Troubleshoot Common Network Problems", [
    { level: "easy", q: "Which troubleshooting method starts at the physical layer?", options: ["Top-down", "Bottom-up", "Divide-and-conquer", "Educated guess"], answer: 1, why: "Good when a cable problem is suspected." },
    { level: "easy", q: "Which command shows active TCP connections?", options: ["nslookup", "netstat", "tracert", "ipconfig"], answer: 1, why: "It shows local and foreign addresses and states." },
    { level: "easy", q: "What should you do after fixing a problem?", options: ["Nothing", "Document the solution", "Reboot all devices", "Delete the ticket"], answer: 1, why: "Documentation saves time later." },
    { level: "tricky", q: "A laptop sees the Wi-Fi network but never connects. Most likely cause?", options: ["Wrong cable", "Wrong Wi-Fi key", "DNS failure", "Bad MAC table"], answer: 1, why: "Authentication fails when keys do not match." },
    { level: "tricky", q: "Clients have correct IP settings and can reach the router but not a remote server. Check next?", options: ["The cable", "Firewall or filter rules", "The switch LEDs", "The SSID"], answer: 1, why: "The local side works, so look at filtering." },
    { level: "tricky", q: "A tracert hop shows * but later hops answer. What does it mean?", options: ["The path is broken", "That router probably blocks the reply, but forwards traffic", "DNS is down", "The cable is cut"], answer: 1, why: "The trace still reached the destination." },
    { level: "tricky", q: "Wireless client can ping the gateway, wired client can too, but wireless cannot ping wired. Where is the problem?", options: ["Wireless NIC", "Wired NIC", "The wireless router between them", "The ISP"], answer: 2, why: "This is the divide-and-conquer ping test." },
    { level: "interview", q: "Interview: 'A user says the internet does not work. What do you do?' Best answer?", options: ["Reboot the router", "Gather info (who, what changed, error), check bottom-up (cable, LEDs, IP, gateway), test with ping and tracert, fix, document in the ticket", "Escalate immediately", "Replace the PC"], answer: 1, why: "Structured method plus documentation." },
    { level: "exam", q: "What does a trouble ticket become when an on-site visit is needed?", options: ["A knowledge base article", "A work order", "A closed ticket", "A baseline"], answer: 1, why: "The technician gets a work order." },
    { level: "exam", q: "Which security features should be disabled on wireless routers, according to the course?", options: ["WPA2 and AES", "WPS and QSS", "SSID broadcast and DHCP", "NAT and firewall"], answer: 1, why: "They have known weaknesses." }
  ]);
})();
