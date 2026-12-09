// Course 2: Networking Devices and Initial Configuration. Notes come from content/md/c2mXX.md.
// Quiz questions are written in my own words: about 3 easy, the rest tricky, interview or exam style.
(function () {
  const M = window.STUDY_DATA.modules;
  const G = "Course 2";
  const add = (id, title, quiz) => M.push({ id, group: G, title, notes: [], quiz });

  add("c2m01", "Module 1: Network Design", [
    { level: "easy", q: "Which characteristic keeps a network working when one link fails?", options: ["Scalability", "Fault tolerance", "QoS", "Encryption"], answer: 1, why: "Fault tolerance uses redundant paths so one failure does not stop the network." },
    { level: "easy", q: "Which layer of the hierarchical design is where PCs and printers connect?", options: ["Core", "Distribution", "Access", "Application"], answer: 2, why: "End devices connect at the access layer." },
    { level: "easy", q: "What does QoS do?", options: ["Encrypts traffic", "Gives priority to important traffic", "Assigns IP addresses", "Blocks viruses"], answer: 1, why: "QoS decides which traffic goes first when the network is busy." },
    { level: "tricky", q: "A video call stutters while someone downloads a large file. Which feature would fix this best?", options: ["Fault tolerance", "Quality of Service", "More MAC addresses", "Hierarchical addressing"], answer: 1, why: "QoS gives voice and video priority over bulk downloads during congestion." },
    { level: "tricky", q: "Which address changes when a laptop moves to another network?", options: ["The MAC address", "The IP address", "Both", "Neither"], answer: 1, why: "The IP (logical) address depends on location; the MAC (physical) address stays with the NIC." },
    { level: "tricky", q: "Which layer should be fast and reliable, with no complicated rules?", options: ["Access", "Distribution", "Core", "Physical"], answer: 2, why: "The core is the high-speed backbone and should only move traffic quickly." },
    { level: "tricky", q: "Locking the server room door is an example of which kind of security?", options: ["Information security", "Infrastructure security", "QoS", "Scalability"], answer: 1, why: "Infrastructure security protects the devices themselves, including physical access." },
    { level: "interview", q: "Interview: 'Why do companies use a three-layer network design?' Best answer?", options: ["It is cheaper to buy one big switch", "Each layer has a clear job, so the network is easier to grow, manage and troubleshoot", "It removes the need for routers", "It makes IP addresses unnecessary"], answer: 1, why: "Clear roles per layer make growth and fault-finding easier." },
    { level: "exam", q: "What is packet switching?", options: ["Sending all data over one fixed path", "Splitting data into packets that can take different paths", "Changing MAC addresses", "Switching off unused ports"], answer: 1, why: "Packets can be sent over another link if one path fails." },
    { level: "exam", q: "Congestion happens when…", options: ["demand for bandwidth is more than what is available", "a cable is too short", "DHCP is turned off", "a switch learns MAC addresses"], answer: 0, why: "Congestion is too much traffic for the available capacity." }
  ]);

  add("c2m02", "Module 2: Cloud and Virtualization", [
    { level: "easy", q: "Which cloud service gives you finished software over the internet, like webmail?", options: ["IaaS", "PaaS", "SaaS", "DaaS"], answer: 2, why: "SaaS means you only use the finished program." },
    { level: "easy", q: "What is a virtual machine?", options: ["A very fast physical server", "A software computer running inside a physical computer", "A type of network cable", "A cloud provider"], answer: 1, why: "A VM runs its own operating system on shared physical hardware." },
    { level: "easy", q: "Which software creates and runs virtual machines?", options: ["Hypervisor", "Router", "DNS", "Firewall"], answer: 0, why: "The hypervisor adds the layer that lets VMs share the hardware." },
    { level: "tricky", q: "A company rents virtual servers and installs its own operating system on them. Which model is this?", options: ["SaaS", "PaaS", "IaaS", "Community cloud"], answer: 2, why: "With IaaS you manage the OS and applications yourself." },
    { level: "tricky", q: "You install VirtualBox on your Windows laptop to run Linux. Which hypervisor type is that?", options: ["Type 1", "Type 2", "Type 3", "Bare metal"], answer: 1, why: "A Type 2 (hosted) hypervisor runs on top of an existing operating system." },
    { level: "tricky", q: "Hospitals share a cloud built for their privacy rules. Which cloud type is this?", options: ["Public", "Private", "Hybrid", "Community"], answer: 3, why: "A community cloud serves one group with shared needs, such as healthcare rules." },
    { level: "tricky", q: "Which problem of dedicated servers does virtualization solve?", options: ["Too many IP addresses", "Server sprawl: many underused servers wasting energy and space", "Slow DNS", "Missing MAC addresses"], answer: 1, why: "Consolidation puts many workloads on fewer physical servers." },
    { level: "interview", q: "Interview: 'Is cloud computing the same as virtualization?' Best answer?", options: ["Yes, they are two names for the same thing", "No. Virtualization is the foundation; cloud computing is the service built on it", "No, cloud computing replaced virtualization", "Yes, but only for SaaS"], answer: 1, why: "The course stresses that they are different, but cloud depends on virtualization." },
    { level: "exam", q: "Where is a Type 1 hypervisor installed?", options: ["On top of Windows", "Directly on the hardware", "In the browser", "On the router"], answer: 1, why: "Type 1 is 'bare metal'." },
    { level: "exam", q: "What must a host machine have to run Type 2 VMs well?", options: ["A fiber connection", "Enough RAM, CPU and disk", "A public IP address", "A second NIC only"], answer: 1, why: "VMs share the host's resources, so it needs enough of them." }
  ]);

  add("c2m03", "Module 3: Number Systems", [
    { level: "easy", q: "How many bits are in one octet?", options: ["4", "8", "16", "32"], answer: 1, why: "An octet is 8 bits." },
    { level: "easy", q: "Which digits does hexadecimal use?", options: ["0 and 1", "0 to 9", "0 to 9 and A to F", "A to Z"], answer: 2, why: "Hex is base 16." },
    { level: "easy", q: "How long is an IPv4 address?", options: ["8 bits", "32 bits", "64 bits", "128 bits"], answer: 1, why: "Four octets of 8 bits each." },
    { level: "tricky", q: "What is 192 in binary?", options: ["11000000", "10100000", "11100000", "10000001"], answer: 0, why: "128 + 64 = 192." },
    { level: "tricky", q: "What is 00001010 in decimal?", options: ["8", "10", "12", "20"], answer: 1, why: "8 + 2 = 10." },
    { level: "tricky", q: "Which hex digit equals binary 1011?", options: ["9", "A", "B", "D"], answer: 2, why: "1011 = 8 + 2 + 1 = 11 = B." },
    { level: "tricky", q: "How many bits does one hexadecimal digit represent?", options: ["2", "4", "8", "16"], answer: 1, why: "That is why hex is so much shorter than binary." },
    { level: "interview", q: "Interview: 'Convert 11 to binary and explain how.' Best answer?", options: ["00001011, because 8 + 2 + 1 = 11 using the place values 128 down to 1", "00010001, because 1 and 1", "11000000, because it starts with 11", "00000111, because 7 + 4"], answer: 0, why: "Using place values is the method the course teaches." },
    { level: "exam", q: "Where do you normally see hexadecimal in networking?", options: ["IPv4 addresses", "IPv6 and MAC addresses", "Port numbers only", "Subnet masks only"], answer: 1, why: "IPv6 and MAC addresses are written in hex." },
    { level: "exam", q: "What is 255 in binary?", options: ["11111110", "11111111", "10000000", "01111111"], answer: 1, why: "All eight bits set to 1 = 255." }
  ]);

  add("c2m04", "Module 4: Ethernet Switching", [
    { level: "easy", q: "Which standard defines Ethernet?", options: ["IEEE 802.11", "IEEE 802.3", "RFC 1918", "ISO 9001"], answer: 1, why: "802.3 is wired Ethernet; 802.11 is Wi-Fi." },
    { level: "easy", q: "How long is an Ethernet MAC address?", options: ["32 bits", "48 bits", "64 bits", "128 bits"], answer: 1, why: "48 bits, written as 12 hex digits." },
    { level: "easy", q: "What is the broadcast MAC address?", options: ["00-00-00-00-00-00", "FF-FF-FF-FF-FF-FF", "01-00-5E-00-00-01", "33-33-00-00-00-01"], answer: 1, why: "All ones means every device on the LAN." },
    { level: "tricky", q: "A switch receives a frame for a MAC address that is not in its table. What does it do?", options: ["Drops it", "Floods it out of all ports except the incoming port", "Sends it to the router", "Asks DNS"], answer: 1, why: "Unknown destinations are flooded." },
    { level: "tricky", q: "Which address does a switch use to LEARN where a device is?", options: ["Destination MAC", "Source MAC", "Destination IP", "Source IP"], answer: 1, why: "It records the source MAC with the incoming port." },
    { level: "tricky", q: "A frame of 50 bytes arrives. What is it called, and what happens?", options: ["Jumbo frame, forwarded", "Runt frame, normally discarded", "Broadcast, flooded", "Unicast, forwarded"], answer: 1, why: "Frames under 64 bytes are runts." },
    { level: "tricky", q: "A multicast MAC address for IPv4 starts with…", options: ["FF-FF", "01-00-5E", "33-33", "00-00"], answer: 1, why: "IPv6 multicast MACs start with 33-33." },
    { level: "interview", q: "Interview: 'How does a switch build its MAC address table?' Best answer?", options: ["The administrator types every address", "It reads the source MAC of each incoming frame and stores it with the port; unknown destinations are flooded", "It asks the router", "It uses DHCP"], answer: 1, why: "Learn, forward, flood and filter is the full picture." },
    { level: "exam", q: "Which field in the Ethernet frame is used for error detection?", options: ["Preamble", "FCS", "Type", "Data"], answer: 1, why: "The Frame Check Sequence detects errors." },
    { level: "exam", q: "Which data link sublayer tells which network protocol (IPv4 or IPv6) is in the frame?", options: ["MAC", "LLC", "PHY", "FCS"], answer: 1, why: "LLC communicates with the upper layers." }
  ]);

  add("c2m05", "Module 5: Network Layer", [
    { level: "easy", q: "Which device works mainly at the network layer?", options: ["Hub", "Switch", "Router", "Repeater"], answer: 2, why: "Routers use IP addresses to move packets between networks." },
    { level: "easy", q: "How long is an IPv6 address?", options: ["32 bits", "48 bits", "64 bits", "128 bits"], answer: 3, why: "IPv6 uses 128-bit addresses." },
    { level: "easy", q: "What is a packet?", options: ["Data with an IP header", "A cable type", "A MAC address", "A switch port"], answer: 0, why: "Encapsulation adds an IP header to the segment." },
    { level: "tricky", q: "IP is called 'best effort'. What does that mean?", options: ["It always delivers", "It does not guarantee delivery; higher layers like TCP handle reliability", "It uses the fastest cable", "It encrypts data"], answer: 1, why: "IP sends but does not check delivery." },
    { level: "tricky", q: "A packet's TTL reaches 0 at a router. What happens?", options: ["The router forwards it anyway", "The router drops it and sends ICMP Time Exceeded to the sender", "The router resets TTL to 255", "The packet goes to DNS"], answer: 1, why: "TTL stops packets from looping forever." },
    { level: "tricky", q: "Which IPv6 field replaces the IPv4 TTL?", options: ["Flow Label", "Traffic Class", "Hop Limit", "Next Header"], answer: 2, why: "Hop Limit has the same job." },
    { level: "tricky", q: "Why is the IPv6 header faster for routers to process?", options: ["It is encrypted", "It has a fixed 40-byte length with fewer fields", "It has no addresses", "It uses MAC addresses"], answer: 1, why: "A simpler, fixed header is easier to handle." },
    { level: "interview", q: "Interview: 'What is the difference between a switch and a router?' Best answer?", options: ["No difference", "A switch forwards by MAC inside a LAN; a router forwards by IP between networks", "A router is only for Wi-Fi", "A switch assigns IP addresses"], answer: 1, why: "This is the classic Layer 2 vs Layer 3 answer." },
    { level: "exam", q: "What size is a normal IPv4 header?", options: ["8 bytes", "20 bytes", "40 bytes", "64 bytes"], answer: 1, why: "20 bytes, up to 60 with options." },
    { level: "exam", q: "Which is NOT one of the three main IPv4 problems that IPv6 solves?", options: ["Address depletion", "Lack of end-to-end connectivity", "Limited header", "MAC addresses too short"], answer: 3, why: "MAC address length is not an IPv4 problem." }
  ]);

  add("c2m06", "Module 6: IPv4 Address Structure", [
    { level: "easy", q: "Which prefix length equals 255.255.255.0?", options: ["/8", "/16", "/24", "/32"], answer: 2, why: "24 ones in the mask." },
    { level: "easy", q: "What does the subnet mask show?", options: ["The MAC address", "Which bits are network and which are host", "The DNS server", "The gateway"], answer: 1, why: "1s = network, 0s = host." },
    { level: "easy", q: "In logical AND, what is 1 AND 0?", options: ["0", "1", "2", "10"], answer: 0, why: "Only 1 AND 1 gives 1." },
    { level: "tricky", q: "Host 192.168.10.10 /24. What is its network address?", options: ["192.168.10.0", "192.168.0.0", "192.168.10.255", "192.168.10.1"], answer: 0, why: "AND with 255.255.255.0 sets the host part to 0." },
    { level: "tricky", q: "Which prefix length equals 255.255.255.192?", options: ["/25", "/26", "/27", "/28"], answer: 1, why: "192 = 11000000, so 24 + 2 = 26." },
    { level: "tricky", q: "Hosts 10.1.1.5/24 and 10.1.2.5/24 want to talk. What is needed?", options: ["Nothing, they are on the same network", "A router (default gateway), because the networks differ", "A crossover cable", "A DNS server"], answer: 1, why: "Different network addresses need routing." },
    { level: "tricky", q: "Which four settings does a host need to reach the internet by name?", options: ["MAC, port, VLAN, SSID", "IP address, subnet mask, default gateway, DNS server", "Hostname, password, banner, domain", "TTL, protocol, version, checksum"], answer: 1, why: "These are the standard IPv4 host settings." },
    { level: "interview", q: "Interview: 'How does a PC know whether a destination is local?' Best answer?", options: ["It pings it", "It ANDs its own address and the destination with its mask; if the network parts match, it is local", "It asks the switch", "It checks the MAC table"], answer: 1, why: "This shows you understand the AND operation." },
    { level: "exam", q: "Which prefix equals 255.255.0.0?", options: ["/8", "/16", "/24", "/30"], answer: 1, why: "Two octets of ones = 16 bits." },
    { level: "exam", q: "The prefix length is…", options: ["the number of 1 bits in the subnet mask", "the number of hosts", "the first octet", "the TTL value"], answer: 0, why: "That is the definition." }
  ]);

  add("c2m07", "Module 7: Address Resolution", [
    { level: "easy", q: "What does ARP find?", options: ["The IP for a name", "The MAC address for a known IPv4 address", "The default gateway", "The DNS server"], answer: 1, why: "ARP resolves IPv4 to MAC." },
    { level: "easy", q: "Which Windows command shows the ARP table?", options: ["ipconfig", "arp -a", "show ip arp", "netstat -r"], answer: 1, why: "show ip arp is the Cisco command." },
    { level: "easy", q: "How is an ARP request sent?", options: ["Unicast", "Broadcast", "Multicast", "Anycast"], answer: 1, why: "Every device on the LAN receives it." },
    { level: "tricky", q: "PC1 sends to a server on another network. Whose MAC does PC1 put in the frame?", options: ["The server's", "The default gateway's", "The DNS server's", "Its own"], answer: 1, why: "Frames for remote networks go to the router." },
    { level: "tricky", q: "PC1 wants to reach a remote host but has no ARP entry for the gateway. What does it ARP for?", options: ["The remote host's IP", "The default gateway's IP", "The DNS server's IP", "Nothing"], answer: 1, why: "It needs the gateway's MAC." },
    { level: "tricky", q: "What is ARP spoofing?", options: ["A faster ARP", "An attacker sends fake ARP replies so victims send traffic to the attacker", "Deleting the ARP cache", "Using IPv6 instead of ARP"], answer: 1, why: "Also called ARP poisoning." },
    { level: "tricky", q: "Why do old ARP entries disappear?", options: ["The switch deletes them", "An ARP cache timer removes unused entries", "DHCP clears them", "They never disappear"], answer: 1, why: "Windows keeps entries for about 15 to 45 seconds." },
    { level: "interview", q: "Interview: 'How does a PC find the MAC of a local target?' Best answer?", options: ["It asks DNS", "It checks its ARP table; if missing, it broadcasts an ARP request and the target replies with its MAC", "It guesses", "It uses the router's table"], answer: 1, why: "Mention the cache, the broadcast and the reply." },
    { level: "exam", q: "Which Cisco command shows the ARP table on a router?", options: ["arp -a", "show ip arp", "show mac address-table", "show ip route"], answer: 1, why: "show ip arp on IOS." },
    { level: "exam", q: "Where is the ARP table stored?", options: ["NVRAM", "Flash", "RAM", "ROM"], answer: 2, why: "It is a temporary cache in RAM." }
  ]);

  add("c2m08", "Module 8: IP Addressing Services", [
    { level: "easy", q: "What does DNS do?", options: ["Gives IP addresses", "Turns names into IP addresses", "Encrypts traffic", "Finds MAC addresses"], answer: 1, why: "DNS is the internet's phone book." },
    { level: "easy", q: "What does DHCP do?", options: ["Resolves names", "Gives devices their IP settings automatically", "Routes packets", "Filters spam"], answer: 1, why: "IP, mask, gateway and DNS server." },
    { level: "easy", q: "Which DNS record maps a name to an IPv4 address?", options: ["A", "AAAA", "MX", "NS"], answer: 0, why: "AAAA is for IPv6, MX for mail." },
    { level: "tricky", q: "What is the correct DHCP message order?", options: ["Request, Offer, Discover, Ack", "Discover, Offer, Request, Ack", "Offer, Discover, Ack, Request", "Discover, Request, Offer, Ack"], answer: 1, why: "DORA." },
    { level: "tricky", q: "Which DNS record points to a mail server?", options: ["A", "AAAA", "MX", "NS"], answer: 2, why: "MX = mail exchange." },
    { level: "tricky", q: "What happens when a DHCP lease ends?", options: ["The device keeps the address forever", "The device must renew the lease", "The router reboots", "DNS stops working"], answer: 1, why: "Addresses are loaned for a fixed time." },
    { level: "tricky", q: "Which Windows command shows cached DNS answers?", options: ["ipconfig /displaydns", "nslookup", "arp -a", "netstat"], answer: 0, why: "The cache speeds up later lookups." },
    { level: "interview", q: "Interview: 'Explain how a PC gets its IP address on a new network.' Best answer?", options: ["The admin types it", "DHCP: Discover, Offer, Request, Ack; the address is leased for a time", "DNS assigns it", "ARP assigns it"], answer: 1, why: "Name DORA and the lease." },
    { level: "exam", q: "Which command queries a DNS server manually?", options: ["ping", "nslookup", "tracert", "ipconfig /renew"], answer: 1, why: "nslookup works on Windows and Linux." },
    { level: "exam", q: "The part of the DNS tree managed by one server is called a…", options: ["Pool", "Zone", "Lease", "Segment"], answer: 1, why: "Zones spread the load across servers." }
  ]);

  add("c2m09", "Module 9: Transport Layer", [
    { level: "easy", q: "Which transport protocol is connection-oriented and reliable?", options: ["UDP", "TCP", "IP", "ICMP"], answer: 1, why: "TCP sets up a session and confirms data." },
    { level: "easy", q: "What is a socket?", options: ["A cable connector", "IP address plus port number", "A MAC address", "A VLAN"], answer: 1, why: "For example 192.168.1.10:21." },
    { level: "easy", q: "Which range are well-known ports?", options: ["0 to 1023", "1024 to 49151", "49152 to 65535", "0 to 255"], answer: 0, why: "Standard services use well-known ports." },
    { level: "tricky", q: "What is the order of the TCP three-way handshake?", options: ["ACK, SYN, SYN-ACK", "SYN, SYN-ACK, ACK", "SYN, ACK, FIN", "FIN, ACK, SYN"], answer: 1, why: "Client SYN, server SYN-ACK, client ACK." },
    { level: "tricky", q: "How big is the UDP header?", options: ["8 bytes", "20 bytes", "40 bytes", "60 bytes"], answer: 0, why: "4 fields, 8 bytes; TCP is 20 bytes." },
    { level: "tricky", q: "Which TCP field controls how much data can be sent before waiting for an ACK?", options: ["Sequence number", "Window size", "Checksum", "Urgent"], answer: 1, why: "Window size is flow control." },
    { level: "tricky", q: "Why do DNS and DHCP usually use UDP?", options: ["They need encryption", "They are simple request-reply exchanges where low overhead matters", "UDP is more reliable", "TCP cannot use port 53"], answer: 1, why: "A small query and reply does not need TCP's setup." },
    { level: "interview", q: "Interview: 'When would you choose UDP over TCP?' Best answer?", options: ["Never", "For real-time voice and video or simple queries where speed matters more than perfect delivery", "For file downloads", "For email"], answer: 1, why: "Give examples: VoIP, live video, DNS." },
    { level: "exam", q: "How many exchanges does it take to close a TCP connection completely?", options: ["2", "3", "4", "5"], answer: 2, why: "A FIN and an ACK in each direction." },
    { level: "exam", q: "A common TCP Maximum Segment Size is…", options: ["512 bytes", "1,460 bytes", "1,518 bytes", "65,535 bytes"], answer: 1, why: "1,500-byte MTU minus 20 IP and 20 TCP header bytes." }
  ]);

  add("c2m10", "Module 10: The Cisco IOS Command Line", [
    { level: "easy", q: "Which prompt shows privileged EXEC mode?", options: ["Router>", "Router#", "Router(config)#", "Router(config-if)#"], answer: 1, why: "> is user EXEC, # is privileged." },
    { level: "easy", q: "Which command moves you from user EXEC to privileged EXEC?", options: ["configure terminal", "enable", "exit", "login"], answer: 1, why: "enable gives you the # prompt." },
    { level: "easy", q: "Which command shows the current configuration?", options: ["show version", "show running-config", "show arp", "show ip route"], answer: 1, why: "It shows the configuration in RAM." },
    { level: "tricky", q: "In 'ping 192.168.10.5', what is 192.168.10.5?", options: ["A keyword", "An argument", "A mode", "A prompt"], answer: 1, why: "Arguments are user-supplied values." },
    { level: "tricky", q: "Why does 'con' not work as a shortcut for configure?", options: ["It is too short to be unique; other commands also start with con", "Shortcuts are not allowed", "It must be in capitals", "It only works in user EXEC"], answer: 0, why: "Abbreviations must be unique." },
    { level: "tricky", q: "Which mode do you need to set an IP address on one interface?", options: ["User EXEC", "Privileged EXEC", "Global configuration", "Interface configuration"], answer: 3, why: "Router(config-if)#." },
    { level: "tricky", q: "Managing a router through the console cable is…", options: ["In-band", "Out-of-band", "SSH", "Telnet"], answer: 1, why: "It does not use the data network." },
    { level: "interview", q: "Interview: 'Walk me through changing a router's hostname.' Best answer?", options: ["hostname R1 from Router>", "enable, configure terminal, hostname R1", "configure terminal from Router>", "show hostname R1"], answer: 1, why: "You must go through privileged EXEC to global config." },
    { level: "exam", q: "Which command shows the IOS version and uptime?", options: ["show running-config", "show version", "show interfaces", "show protocols"], answer: 1, why: "show version." },
    { level: "exam", q: "In command syntax, [x] means…", options: ["required", "optional", "a keyword", "a comment"], answer: 1, why: "{x} is required, [x] is optional." }
  ]);

  add("c2m11", "Module 11: Build a Small Cisco Network", [
    { level: "easy", q: "Which remote access method encrypts the session?", options: ["Telnet", "SSH", "HTTP", "Console"], answer: 1, why: "Telnet is plain text." },
    { level: "easy", q: "What does an SVI give a switch?", options: ["More ports", "An IP address for remote management", "Routing", "PoE"], answer: 1, why: "Usually interface vlan 1." },
    { level: "easy", q: "Which command saves the configuration?", options: ["copy running-config startup-config", "save all", "write erase", "reload"], answer: 0, why: "It copies RAM to NVRAM." },
    { level: "tricky", q: "Which command hides plain-text passwords in the config file?", options: ["enable secret", "service password-encryption", "login local", "no shutdown"], answer: 1, why: "It encrypts the stored passwords." },
    { level: "tricky", q: "Why must a device have a hostname before SSH keys are created?", options: ["SSH keys use the hostname and domain name", "It is not needed", "Telnet requires it", "DHCP requires it"], answer: 0, why: "The RSA key is named from hostname and domain." },
    { level: "tricky", q: "A switch can be managed locally but not from another network. What is most likely missing?", options: ["A hostname", "ip default-gateway", "A banner", "service password-encryption"], answer: 1, why: "Remote management from another network needs a gateway." },
    { level: "tricky", q: "Which line configures SSH/Telnet access?", options: ["line console 0", "line vty 0 4", "interface vlan 1", "line aux 0"], answer: 1, why: "VTY lines are for remote access." },
    { level: "interview", q: "Interview: 'How do you secure a new router?' Best answer?", options: ["Leave defaults", "Set hostname, enable secret, console and VTY passwords with login, enable SSH instead of Telnet, encrypt passwords, save the config", "Disable all interfaces", "Only set a banner"], answer: 1, why: "A complete checklist shows practical skill." },
    { level: "exam", q: "Which command creates SSH encryption keys?", options: ["crypto key generate rsa", "ip ssh version 2", "transport input ssh", "username admin secret"], answer: 0, why: "Then you choose a key size." },
    { level: "exam", q: "Minimum recommended password length in the course?", options: ["4", "6", "8", "20"], answer: 2, why: "At least 8, preferably 10 or more." }
  ]);

  add("c2m12", "Module 12: ICMP", [
    { level: "easy", q: "Which ICMP messages does ping use?", options: ["Time Exceeded", "Echo Request and Echo Reply", "Redirect", "Neighbor Solicitation"], answer: 1, why: "Ping sends Echo Requests." },
    { level: "easy", q: "Which address tests your own TCP/IP stack in IPv4?", options: ["0.0.0.0", "127.0.0.1", "255.255.255.255", "169.254.0.1"], answer: 1, why: "::1 for IPv6." },
    { level: "easy", q: "Which tool shows each router on the path?", options: ["ping", "traceroute / tracert", "ipconfig", "nslookup"], answer: 1, why: "It lists every hop." },
    { level: "tricky", q: "Which ICMP message does traceroute rely on?", options: ["Echo Reply", "Time Exceeded", "Destination Unreachable code 3", "Redirect"], answer: 1, why: "Each hop sends Time Exceeded when TTL hits 0." },
    { level: "tricky", q: "ICMPv4 Destination Unreachable code 3 means…", options: ["Net unreachable", "Host unreachable", "Protocol unreachable", "Port unreachable"], answer: 3, why: "0 net, 1 host, 2 protocol, 3 port." },
    { level: "tricky", q: "Ping to 127.0.0.1 works. What does that prove?", options: ["The gateway works", "IP is installed and working on the host, nothing more", "The internet works", "DNS works"], answer: 1, why: "It does not test addresses, gateway or cables." },
    { level: "tricky", q: "A ping times out but the server is up. What is a likely reason?", options: ["The cable is too fast", "A firewall blocks ICMP", "TTL is too high", "DNS is broken"], answer: 1, why: "Networks often block ICMP for security." },
    { level: "interview", q: "Interview: 'How do you test connectivity step by step?' Best answer?", options: ["Reboot everything", "Ping loopback, then the default gateway, then a remote host; use tracert to find where it fails", "Replace the cable first", "Call the ISP"], answer: 1, why: "Inside-out testing shows a structured method." },
    { level: "exam", q: "Which IPv6 feature uses ICMPv6 instead of ARP?", options: ["DHCPv6", "Neighbor Discovery", "SLAAC only", "NAT64"], answer: 1, why: "ND uses NS and NA messages." },
    { level: "exam", q: "What does round-trip time (RTT) measure?", options: ["Cable length", "Time for a packet to go and come back", "Number of hops", "TTL value"], answer: 1, why: "Ping and traceroute report it." }
  ]);
})();
