// Networking Basics, Modules 14 to 17. Notes and quizzes written in my own words.
(function () {
  const M = window.STUDY_DATA.modules;

  M.push({
    id: "nb14",
    group: "Networking Basics",
    title: "Module 14: Routing Between Networks",
    notes: [
      { heading: "Before you start", text: "Module 13 showed how a host finds a MAC address on its own network. Most traffic must leave that network, so this module covers routing: how a router picks the path using its routing table." },
      { heading: "14.1 Why routing", text: "A router connects Layer 3 networks. Switches forward by MAC address, but routers forward by the destination IP's network part. If source and destination are on different networks, a router must forward the packet." },
      { heading: "14.2 The routing table", text: "The routing table stores network addresses and the best path to each network, not every host. Entries are learned dynamically from other routers or added manually as static routes. If no entry matches and there is no default route, the router drops the packet. A default route is the fallback for unknown destinations." },
      { heading: "14.2.5 The default gateway in action", text: "For a same-network destination, the host uses ARP and sends directly. For a remote destination, the packet carries the final IP address, but the frame goes to the router's MAC address (the default gateway)." },
      { heading: "14.3 LANs", text: "A LAN is a network under one administration. Hosts can all sit on one segment and use ARP, or be split across segments connected by a router. An intranet is a private LAN used by one organisation." }
    ],
    glossary: [
      { en: "Routing", de: "Routing / Wegewahl", meaning: "Finding the best path for a packet" },
      { en: "Routing table", de: "Routing-Tabelle", meaning: "Router's list of networks and the path to each" },
      { en: "Static route", de: "statische Route", meaning: "Route typed in by an administrator" },
      { en: "Dynamic route", de: "dynamische Route", meaning: "Route learned from other routers" },
      { en: "Default route", de: "Standard-Route", meaning: "Fallback route for unknown networks" },
      { en: "Default gateway", de: "Standard-Gateway", meaning: "Router a host sends remote traffic to" },
      { en: "LAN", de: "LAN (lokales Netzwerk)", meaning: "Local network under one administration" },
      { en: "Distribution layer", de: "Verteilungsschicht", meaning: "Network layer that connects access devices and routes traffic" }
    ],
    quiz: [
      { level: "easy", q: "What does a router use to forward packets?", options: ["MAC address table", "Routing table and the destination IP's network part", "DNS table", "Cable colour"], answer: 1, why: "Routers use Layer 3 information and their routing table." },
      { level: "easy", q: "What is a default route?", options: ["The fastest route", "A fallback path used when no other route matches", "A route typed by DNS", "A broadcast path"], answer: 1, why: "It is the catch-all route for unknown destination networks." },
      { level: "easy", q: "What does a LAN mean?", options: ["Wide area network", "Local network under one administration", "Long-distance cable", "Public Wi-Fi"], answer: 1, why: "LAN stands for local area network." },
      { level: "tricky", q: "A router receives a packet whose destination network is not in its routing table and has no default route. What happens?", options: ["It broadcasts the packet", "It drops the packet", "It sends it back", "It creates a new route"], answer: 1, why: "Without a matching route or default, the packet is discarded." },
      { level: "tricky", q: "Which MAC address does a host use in a frame for a destination on a remote network?", options: ["The remote server's MAC", "The default gateway's MAC", "A multicast MAC", "The DNS server's MAC"], answer: 1, why: "The frame goes to the router, which then forwards the packet." },
      { level: "tricky", q: "What is the difference between static and dynamic routes?", options: ["Static is learned, dynamic is typed", "Static is typed by an administrator; dynamic is learned from other routers", "There is no difference", "Static is only for IPv6"], answer: 1, why: "The source of the route is the difference." },
      { level: "tricky", q: "Why does a router need routing information at all?", options: ["To change MAC addresses", "To choose the outgoing interface for a destination network", "To assign IP addresses", "To encrypt the message"], answer: 1, why: "The routing table gives the outgoing interface for each network." },
      { level: "interview", q: "Interview question: 'Walk me through a host sending to a remote server.' Which answer is best?", options: ["It sends directly to the server's MAC", "It sends the packet to the default gateway's MAC; the router then uses its routing table to forward it", "It broadcasts to all networks", "It asks DHCP for a route"], answer: 1, why: "A complete answer covers the gateway MAC, the IP destination and the routing table." },
      { level: "exam", q: "Which device makes forwarding decisions based on the Layer 3 IP address?", options: ["A switch", "A router", "A hub", "A repeater"], answer: 1, why: "Routers work at Layer 3, switches at Layer 2." }
    ]
  });

  M.push({
    id: "nb15",
    group: "Networking Basics",
    title: "Module 15: TCP and UDP",
    notes: [
      { heading: "Before you start", text: "Module 14 covered how packets travel between networks. TCP and UDP are transport-layer protocols. They decide how an application's messages are split, sent and delivered. Port numbers tell the computer which application a message belongs to." },
      { heading: "15.2 Ports", text: "Many services run on known server ports, such as DNS, web and email. Every message has a source port and a destination port. When you open a web page, your computer picks a random source port, and the web server listens on a known port, so replies reach the right program." },
      { heading: "Sockets", text: "A socket is an IP address plus a port number. A connection is identified by a pair of sockets, so two requests from one PC to one server stay separate because they use different source ports." },
      { heading: "netstat", text: "The netstat command lists active TCP connections and the local and foreign addresses and ports. It helps spot unexpected connections, which can be a security threat." }
    ],
    glossary: [
      { en: "TCP", de: "TCP (Übertragungssteuerungsprotokoll)", meaning: "Reliable, connection-based transport protocol" },
      { en: "UDP", de: "UDP (Benutzerdatagrammprotokoll)", meaning: "Fast transport protocol without connection setup" },
      { en: "Port number", de: "Portnummer", meaning: "Number that identifies a service or conversation" },
      { en: "Socket", de: "Socket", meaning: "IP address plus port number" },
      { en: "Source port", de: "Quellport", meaning: "Port of the sending side" },
      { en: "Destination port", de: "Zielport", meaning: "Port of the receiving side" },
      { en: "Segment", de: "Segment", meaning: "Transport-layer unit of data" },
      { en: "netstat", de: "netstat", meaning: "Command that shows active connections and ports" }
    ],
    quiz: [
      { level: "easy", q: "Which protocol is connection-based and reliable?", options: ["UDP", "TCP", "ICMP", "ARP"], answer: 1, why: "TCP sets up a connection and confirms delivery." },
      { level: "easy", q: "What does a port number identify?", options: ["A MAC address", "A service or conversation on a device", "A cable", "A subnet"], answer: 1, why: "Ports separate services and conversations on one host." },
      { level: "easy", q: "What does netstat show?", options: ["The MAC table", "Active network connections and ports", "The DNS cache", "The DHCP pool"], answer: 1, why: "netstat lists open connections and the ports they use." },
      { level: "tricky", q: "A video call needs low delay and can tolerate a little loss. Which transport is usually chosen?", options: ["TCP", "UDP", "Telnet", "ARP"], answer: 1, why: "UDP has no connection setup or retransmission delay, which suits real-time media." },
      { level: "tricky", q: "What is a socket?", options: ["A cable connector", "An IP address combined with a port number", "A MAC address with a VLAN", "A routing entry"], answer: 1, why: "A socket names one endpoint, using both address and port." },
      { level: "tricky", q: "Why can one PC open two web pages from one server at the same time?", options: ["Because the server has two IPs", "Because each connection uses a different source port", "Because TCP ignores ports", "Because routers copy packets"], answer: 1, why: "Different source ports keep the conversations separate." },
      { level: "tricky", q: "What does a socket pair describe?", options: ["Two cables", "A source socket and a destination socket together", "Two DNS servers", "Two switches"], answer: 1, why: "A connection is identified by its two sockets." },
      { level: "interview", q: "Interview question: 'What is the difference between TCP and UDP?' Which answer is best?", options: ["TCP is faster and UDP is safer", "TCP is connection-based and reliable with acknowledgments; UDP is faster but does not guarantee delivery", "They are identical", "UDP is only for email"], answer: 1, why: "A strong answer contrasts reliability and overhead with speed." },
      { level: "exam", q: "Which port number does DNS typically use?", options: ["53", "80", "25", "23"], answer: 0, why: "DNS uses port 53. HTTP uses 80, SMTP uses 25 and Telnet uses 23." }
    ]
  });

  M.push({
    id: "nb16",
    group: "Networking Basics",
    title: "Module 16: Application Layer Services",
    notes: [
      { heading: "Before you start", text: "The application layer is where the services people use live: web, file transfer, email, remote login and name lookup. Each service has a client (the program that asks) and a server (the program that answers)." },
      { heading: "16.1 Clients, servers and URLs", text: "A URI names a resource. A URL also says where it is and how to reach it, like https://www.example.com/index.html. A URN names a resource without a location." },
      { heading: "16.3 DNS", text: "DNS turns names like www.example.com into IP addresses. A home router usually gets the DNS server address from the ISP using DHCP and passes it on. The nslookup command asks DNS for the IP of a name." },
      { heading: "16.4 Web", text: "A browser sends an HTTP request to the server's IP on port 80 (HTTPS uses 443). The server returns an HTML page, which tells the browser how to draw it." },
      { heading: "16.5 FTP", text: "FTP moves files and uses two connections: a control connection on TCP port 21, and a separate data connection for the file." },
      { heading: "16.6 Telnet and SSH", text: "Telnet gives remote text access on TCP port 23, but it sends everything as plain text. SSH is the encrypted alternative and should be used instead." },
      { heading: "16.7 Email and messaging", text: "SMTP (port 25) sends mail between servers. POP3 and IMAP4 let a client fetch mail. VoIP turns voice into IP packets, and calls to normal phones pass through a gateway." }
    ],
    glossary: [
      { en: "Client", de: "Client", meaning: "Program or host that asks for a service" },
      { en: "Server", de: "Server", meaning: "Program or host that provides a service" },
      { en: "URL", de: "URL", meaning: "Address that says where a resource is and how to reach it" },
      { en: "DNS", de: "DNS (Domain Name System)", meaning: "Turns names into IP addresses" },
      { en: "HTTP", de: "HTTP", meaning: "Protocol for web pages" },
      { en: "FTP", de: "FTP", meaning: "Protocol for transferring files" },
      { en: "Telnet", de: "Telnet", meaning: "Old, unencrypted remote text access" },
      { en: "SMTP", de: "SMTP", meaning: "Protocol that sends email between servers" }
    ],
    quiz: [
      { level: "easy", q: "What does DNS do?", options: ["Sends email", "Turns domain names into IP addresses", "Encrypts web pages", "Assigns MAC addresses"], answer: 1, why: "DNS resolves names to addresses before the browser connects." },
      { level: "easy", q: "Which protocol sends email between mail servers?", options: ["POP3", "IMAP4", "SMTP", "FTP"], answer: 2, why: "SMTP sends mail. POP3 and IMAP4 are used to fetch it." },
      { level: "easy", q: "Which port does HTTP use by default?", options: ["21", "23", "25", "80"], answer: 3, why: "HTTP uses port 80. FTP uses 21, Telnet 23 and SMTP 25." },
      { level: "tricky", q: "Why should an administrator use SSH instead of Telnet?", options: ["SSH is faster", "SSH encrypts the session; Telnet sends plain text", "Telnet cannot log in", "SSH uses no ports"], answer: 1, why: "Telnet exposes passwords and commands to anyone who captures traffic." },
      { level: "tricky", q: "FTP uses two connections. What is the control connection for?", options: ["Sending the file data", "Sending commands such as list, delete and rename", "Assigning IP addresses", "Resolving names"], answer: 1, why: "The control connection carries commands, and the data connection carries the file." },
      { level: "tricky", q: "What is the difference between a URI and a URN?", options: ["No difference", "A URN names a resource without a location; a URI is a general identifier", "A URN is an IP address", "A URI is only for email"], answer: 1, why: "A URN is a name only. A URI is the broader category used to identify resources." },
      { level: "tricky", q: "When you open a website, what happens first?", options: ["The browser sends HTTP directly to a name", "The browser asks DNS to resolve the name to an IP, then sends the HTTP request", "The server sends a page unprompted", "The router opens a web page"], answer: 1, why: "Name resolution comes before the HTTP request." },
      { level: "interview", q: "Interview question: 'Name three application services and their ports.' Which answer is best?", options: ["Email, web, chat with no ports", "HTTP on port 80, SMTP on 25, FTP on 21 (control)", "DNS on 443, web on 53, Telnet on 80", "There are no standard ports"], answer: 1, why: "Correct services with correct standard ports show clear understanding." },
      { level: "exam", q: "Which protocol turns voice into IP packets for calls?", options: ["SMTP", "VoIP", "DHCP", "ARP"], answer: 1, why: "VoIP, Voice over IP, digitises voice and sends it in IP packets." }
    ]
  });

  M.push({
    id: "nb17",
    group: "Networking Basics",
    title: "Module 17: Network Testing Utilities",
    notes: [
      { heading: "Before you start", text: "When something does not work, you need tools to find the problem. These command-line utilities help: ipconfig, ping, netstat, tracert and nslookup. You type them in a command prompt or terminal." },
      { heading: "17.1.2 ipconfig", text: "ipconfig shows the device's IP address, subnet mask and default gateway. ipconfig /all shows more, including DNS servers and the MAC address. ipconfig /release gives back a DHCP address and ipconfig /renew asks for a new one. An address starting with 169.254 means DHCP failed." },
      { heading: "17.1.4 ping", text: "ping tests whether another IP host can be reached. Work from the inside out: ping 127.0.0.1 tests the local IP stack, then the default gateway tests the local network, then a remote host tests the path beyond. By default ping sends four echo requests." },
      { heading: "17.1.5 Reading the results", text: "If ping to the name and the IP both work but the application fails, the problem is probably the service on the destination. If the gateway fails, the problem is on the local network. If only remote pings fail, the problem is beyond the local network. A firewall can block ping even when the network is healthy." },
      { heading: "Other tools", text: "netstat shows open connections. tracert shows the route a packet takes. nslookup asks DNS for the IP behind a name." }
    ],
    glossary: [
      { en: "ipconfig", de: "ipconfig", meaning: "Command that shows IP settings on Windows" },
      { en: "ping", de: "ping", meaning: "Command that tests whether a host can be reached" },
      { en: "tracert", de: "tracert", meaning: "Command that shows the route to a destination" },
      { en: "nslookup", de: "nslookup", meaning: "Command that asks DNS for the IP of a name" },
      { en: "Loopback address", de: "Loopback-Adresse", meaning: "127.0.0.1, the device testing itself" },
      { en: "Echo request / reply", de: "Echo-Request / Echo-Reply", meaning: "The ping message and its answer" },
      { en: "Release / renew", de: "Freigeben / Erneuern", meaning: "Give back or request a new DHCP address" },
      { en: "Troubleshooting", de: "Fehlersuche", meaning: "Finding and fixing a problem step by step" }
    ],
    quiz: [
      { level: "easy", q: "Which command tests whether a host is reachable?", options: ["ping", "ipconfig", "nslookup", "netstat"], answer: 0, why: "ping sends echo requests and waits for replies." },
      { level: "easy", q: "Which command shows the IP address and default gateway on Windows?", options: ["ping", "tracert", "ipconfig", "ftp"], answer: 2, why: "ipconfig displays the IP configuration." },
      { level: "easy", q: "What does 127.0.0.1 test?", options: ["The default gateway", "The device's own IP stack", "A remote server", "The DNS server"], answer: 1, why: "Loopback traffic stays inside the device." },
      { level: "tricky", q: "A laptop shows 169.254.10.5 and cannot reach the internet. What is the most likely cause?", options: ["DNS is blocked", "DHCP did not give an address, so the device used a link-local address", "The cable is faster than normal", "The default gateway is correct"], answer: 1, why: "169.254 is the self-assigned range used when DHCP fails." },
      { level: "tricky", q: "You ping the default gateway successfully but a remote host fails. Where is the problem most likely?", options: ["On the local network", "Beyond the local network, on the path or remote side", "In the DHCP pool", "In the loopback address"], answer: 1, why: "The local network works, so the fault is further along the path or at the destination." },
      { level: "tricky", q: "What does ipconfig /release do?", options: ["Resets the router", "Gives back the DHCP address", "Deletes DNS records", "Opens a port"], answer: 1, why: "It releases the address, and /renew requests a new one." },
      { level: "tricky", q: "Why might ping fail even when the network is fine?", options: ["Ping is always blocked", "A firewall on the path or at the destination can block echo requests", "The loopback address is wrong", "Ping only works in IPv6"], answer: 1, why: "Firewalls often block ICMP echo, so a failed ping does not always mean an outage." },
      { level: "interview", q: "Interview question: 'How do you troubleshoot a user who cannot reach a website?' Which answer is best?", options: ["Restart the computer", "Check ipconfig, ping 127.0.0.1, ping the gateway, ping a remote IP, then nslookup the name, working from inside out", "Replace the cable first", "Call the ISP immediately"], answer: 1, why: "A structured inside-out method shows a clear troubleshooting process." },
      { level: "exam", q: "Which command shows the path a packet takes to a destination?", options: ["netstat", "ipconfig", "tracert", "nslookup"], answer: 2, why: "tracert lists each hop on the route." }
    ]
  });
})();
