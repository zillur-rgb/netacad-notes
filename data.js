// Study content. Notes and quizzes are written in my own words.
// Course 4 "Network Support and Security". Modules 1 and 2 have quizzes only for now.

window.STUDY_DATA = {
  course: "Network Support and Security",
  modules: [
    {
      id: "m1",
      group: "Network Support and Security",
      title: "Module 1: Network Support",
      notes: null,
      glossary: [],
      quiz: [
        {
          q: "In divide-and-conquer troubleshooting, where do you usually start testing?",
          options: ["At the user's application", "At the middle of the network stack", "At the physical cable only", "At the cloud provider"],
          answer: 1,
          why: "You test a middle layer first. If it works, the problem is above it; if not, it is below."
        },
        {
          q: "Which troubleshooting method starts at the application layer and works down toward the cables?",
          options: ["Bottom-up", "Top-down", "Substitution", "Follow-the-path"],
          answer: 1,
          why: "Top-down begins with the application the user sees and moves down through the layers."
        },
        {
          q: "Which model has seven layers?",
          options: ["TCP/IP", "OSI", "ISO 9001", "IEEE 802"],
          answer: 1,
          why: "The OSI model has seven layers. The TCP/IP model is a simpler four-layer model."
        },
        {
          q: "What is SNMP mainly used for?",
          options: ["Sending encrypted email", "Monitoring and managing network devices", "Routing packets between networks", "Storing backups"],
          answer: 1,
          why: "SNMP lets a manager read status and settings from agents on devices such as routers and switches."
        },
        {
          q: "Which protocol gives you an encrypted command line on a remote device?",
          options: ["Telnet", "SSH", "FTP", "HTTP"],
          answer: 1,
          why: "SSH encrypts the session. Telnet sends everything, including passwords, in plain text."
        }
      ]
    },
    {
      id: "m2",
      group: "Network Support and Security",
      title: "Module 2: Cybersecurity Threats and Attacks",
      notes: null,
      glossary: [],
      quiz: [
        {
          q: "What is tailgating?",
          options: ["Copying a password from a sticky note", "Following an authorised person through a secured door", "Sending fake emails", "Jamming a Wi-Fi signal"],
          answer: 1,
          why: "The attacker enters a secured area just behind someone who has legitimate access."
        },
        {
          q: "What does ransomware usually do?",
          options: ["Records keystrokes", "Encrypts files and demands payment", "Blocks ICMP packets", "Copies a MAC address"],
          answer: 1,
          why: "Ransomware locks or encrypts data and asks the victim to pay for the key."
        },
        {
          q: "In ARP spoofing, what does the attacker send?",
          options: ["Fake DNS records", "Fake ARP replies that link its own MAC address to a victim's IP", "Encrypted VPN traffic", "Port scans to a web server"],
          answer: 1,
          why: "Victims then send traffic meant for another host to the attacker."
        },
        {
          q: "What is vishing?",
          options: ["Phishing by phone call", "Phishing with a fake website", "Blocking traffic with a firewall", "Scanning for open ports"],
          answer: 0,
          why: "Vishing means voice phishing: the attacker uses a phone call to get information or money."
        },
        {
          q: "What makes a distributed denial-of-service (DDoS) attack different from a DoS attack?",
          options: ["It only targets wireless networks", "It comes from many sources at once", "It steals passwords", "It needs physical access"],
          answer: 1,
          why: "Many compromised machines flood the target together, which is much harder to block."
        }
      ]
    },
    {
      id: "m3",
      group: "Network Support and Security",
      title: "Module 3: Network Security",
      notes: [
        {
          heading: "Before you start",
          text: "This module covers how to protect a network once you know the threats: the three security goals, access control, hardening devices, antimalware, firewalls and Wi-Fi security."
        },
        {
          heading: "3.1 Security foundations",
          text: "Security aims at three goals, the CIA triad: Confidentiality (only allowed people see the data), Integrity (data stays correct and unchanged) and Availability (systems work when needed). Tokenization replaces a sensitive value, like a card number, with a random token. Hashes and checksums show whether data was changed. Redundancy, backups and load balancing keep systems available."
        },
        {
          heading: "3.2 Access control",
          text: "Physical controls protect rooms and equipment (locks, badges, guards). Logical controls are technical: passwords, smart cards, biometrics, ACLs, firewalls. Administrative controls are the rules of the organisation: policies, training and background checks. AAA means Authentication (who are you?), Authorization (what may you do?) and Accounting (what did you do?). Authentication factors are something you know, something you have, or something you are. Multi-factor authentication requires at least two different types. Passwords should be long, varied and not reused."
        },
        {
          heading: "3.3 Defending systems and devices",
          text: "Hardening means removing unneeded services and keeping software patched. Patch management is the planned process of testing and installing fixes. Host encryption protects data at rest: BitLocker encrypts a whole drive and uses a TPM chip for its keys. Secure boot checks start-up software before it runs. Physical protection, like cable locks, stops theft and tampering."
        },
        {
          heading: "3.4 Antimalware protection",
          text: "Every device that connects to the network is an endpoint, including phones and IoT devices, so each one is a possible entry point. Protection works in two layers: host-based (antivirus and a host firewall on each device) and network-based (firewalls, intrusion prevention and email or web filtering before traffic reaches the device)."
        },
        {
          heading: "3.5 Firewalls and host-based intrusion prevention",
          text: "A firewall enforces an access policy between networks. A packet filter checks each packet against simple rules using IP addresses, protocols and ports. It is fast but does not remember connections. A stateful firewall keeps a table of connections, so it knows which traffic belongs to an existing session. It still cannot see inside allowed application traffic, and it does not authenticate users. A host-based firewall protects one computer. Windows Defender Firewall denies anything not explicitly allowed."
        },
        {
          heading: "3.6 Secure wireless access",
          text: "Wireless networks can be intercepted and are open to anyone in range. Common threats are DoS by interference, rogue access points and the evil twin attack, where a fake access point copies a real network name (SSID) so clients connect to it. SSID hiding and MAC filtering are weak protections. WEP is broken. WPA2 uses AES encryption and is the common standard. WPA3 is the newer choice. Home networks use a shared password (Personal mode). Enterprise networks use a RADIUS server with 802.1X."
        },
        {
          heading: "3.7 Summary",
          text: "Security rests on the CIA goals. Access control combines physical, logical and administrative measures. Devices are hardened and protected by antimalware. Firewalls filter traffic, and wireless networks need strong encryption and authentication."
        }
      ],
      glossary: [
        { en: "Confidentiality", de: "Vertraulichkeit", meaning: "Only allowed people can see the data" },
        { en: "Integrity", de: "Integrität", meaning: "Data stays correct and unchanged" },
        { en: "Availability", de: "Verfügbarkeit", meaning: "Systems are up when people need them" },
        { en: "Access control", de: "Zugriffskontrolle", meaning: "Rules that decide who can use what" },
        { en: "Multi-factor authentication", de: "Multi-Faktor-Authentifizierung", meaning: "Two or more different proofs to log in" },
        { en: "Patch", de: "Patch (Sicherheitsupdate)", meaning: "A software fix" },
        { en: "Endpoint", de: "Endgerät", meaning: "Any device connected to the network" },
        { en: "Packet filter", de: "Paketfilter", meaning: "Firewall that checks each packet against rules" },
        { en: "Stateful firewall", de: "Zustandsorientierte Firewall", meaning: "Firewall that tracks connections" },
        { en: "Rogue access point", de: "Unautorisierter Access Point", meaning: "An unapproved Wi-Fi access point" },
        { en: "Evil twin", de: "Evil-Twin-Access-Point", meaning: "A fake access point with the same network name" },
        { en: "RADIUS", de: "RADIUS", meaning: "Server that checks logins for enterprise Wi-Fi" }
      ],
      quiz: [
        {
          q: "Which CIA goal does a hash or checksum mainly protect?",
          options: ["Confidentiality", "Integrity", "Availability", "Accounting"],
          answer: 1,
          why: "A hash changes if the data changes, so it shows whether the data is still intact."
        },
        {
          q: "A fingerprint scan is which type of authentication factor?",
          options: ["Something you know", "Something you have", "Something you are", "Somewhere you are"],
          answer: 2,
          why: "A biometric trait is part of who you are, so it is a 'something you are' factor."
        },
        {
          q: "Which firewall keeps a table of open connections so it can tell whether a packet belongs to an existing session?",
          options: ["Packet filter", "Stateful firewall", "Host-based antivirus", "Proxy-less router"],
          answer: 1,
          why: "A stateful firewall tracks sessions. A packet filter only checks each packet on its own."
        },
        {
          q: "In an evil twin attack, what does the attacker do?",
          options: ["Floods the router with packets", "Sets up a fake access point with the same network name", "Cracks a BitLocker key", "Removes a firewall rule"],
          answer: 1,
          why: "Clients see two access points with the same name and may connect to the stronger, fake one."
        },
        {
          q: "Which component stores the keys BitLocker uses?",
          options: ["RADIUS server", "Trusted Platform Module (TPM)", "Access point", "ACL"],
          answer: 1,
          why: "The TPM is a chip on the motherboard that stores keys and integrity measurements."
        }
      ]
    }
  ]
};
