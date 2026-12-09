// Networking Basics, Modules 5 to 7. Notes and quizzes written in my own words.
(function () {
  const M = window.STUDY_DATA.modules;

  M.push({
    id: "nb05",
    group: "Networking Basics",
    title: "Module 5: Communication Principles",
    notes: [
      { heading: "Before you start", text: "Computers need rules to talk, just like people do. This module covers protocols (the rules of one conversation), standards (rules many devices agree on) and models (ways to split communication into layers)." },
      { heading: "5.1 Protocols", text: "A protocol agrees on the sender and receiver, the method, a shared language and format, the timing and speed, and how the receiver confirms delivery. A protocol also defines encoding (turning data into signals) and encapsulation (wrapping data in extra information)." },
      { heading: "5.2 Standards", text: "A standard makes sure many different devices and companies follow the same rules. Internet standards are proposed, discussed and written as numbered RFCs (Requests for Comments). The IETF manages them. IEEE, ISO, ITU and IANA cover other parts of the global network." },
      { heading: "5.3 Models", text: "A model splits communication into layers. Each layer has one job and talks to its neighbours. Layers let vendors compete, let one layer change without breaking the others, and give everyone a common vocabulary. The TCP/IP model has 4 layers and is used on the internet. The OSI model has 7 layers and is used to teach and troubleshoot." },
      { heading: "Comparing OSI and TCP/IP", text: "TCP/IP Internet = OSI Network (3). TCP/IP Application covers OSI 5, 6 and 7. TCP/IP Network Access covers OSI 1 and 2. Transport works the same in both." }
    ],
    glossary: [
      { en: "Protocol", de: "Protokoll", meaning: "Rules for one communication" },
      { en: "Standard", de: "Standard / Norm", meaning: "A common rule many devices follow" },
      { en: "RFC", de: "RFC (Kommentar-Anforderung)", meaning: "Numbered document where internet standards are written" },
      { en: "Encapsulation", de: "Kapselung", meaning: "Wrapping data inside extra information" },
      { en: "Layer", de: "Schicht", meaning: "One part of a model with one main job" },
      { en: "TCP/IP model", de: "TCP/IP-Modell", meaning: "The 4-layer model used on the internet" },
      { en: "OSI model", de: "OSI-Modell", meaning: "The 7-layer reference model" },
      { en: "Acknowledgment", de: "Bestätigung", meaning: "Message saying data was received" }
    ],
    quiz: [
      { level: "easy", q: "What is a protocol?", options: ["A cable type", "A set of rules for communication", "A router setting", "A type of IP address"], answer: 1, why: "A protocol is the agreed set of rules for sending and understanding a message." },
      { level: "easy", q: "How many layers does the TCP/IP model have?", options: ["3", "4", "5", "7"], answer: 1, why: "TCP/IP has four layers: Application, Transport, Internet and Network Access." },
      { level: "easy", q: "Which organisation publishes internet standards as RFCs?", options: ["IEEE", "IETF", "ISO", "ITU"], answer: 1, why: "The IETF manages the RFC process for internet standards." },
      { level: "tricky", q: "Which OSI layers does the TCP/IP Application layer cover?", options: ["Layers 1 to 2", "Layers 3 to 4", "Layers 5 to 7", "Layer 7 only"], answer: 2, why: "Session, Presentation and Application together make up the TCP/IP Application layer." },
      { level: "tricky", q: "What is the difference between a protocol and a standard?", options: ["A protocol is one set of rules for one communication; a standard makes many devices follow the same rules", "They are identical", "A standard only applies to cables", "A protocol is always a model"], answer: 0, why: "Standards make sure many vendors use the same rules, while a protocol governs a given communication." },
      { level: "tricky", q: "Why are networks divided into layers?", options: ["To make cables cheaper", "So each layer can change without forcing changes in the others", "To remove the need for addresses", "Because layers are required by law"], answer: 1, why: "Layering lets designers change or fix one part without redesigning everything else." },
      { level: "tricky", q: "What is the difference between a protocol model and a reference model?", options: ["There is no difference", "A protocol model matches real protocols; a reference model describes functions without fixing exact protocols", "A reference model matches real protocols", "A protocol model only has 7 layers"], answer: 1, why: "TCP/IP is a protocol model. OSI is a reference model used for teaching." },
      { level: "tricky", q: "Which TCP/IP layer corresponds to the OSI Network layer?", options: ["Application", "Transport", "Internet", "Network Access"], answer: 2, why: "The TCP/IP Internet layer does the same job as OSI Layer 3, moving data between networks by IP." },
      { level: "interview", q: "In an interview you are asked: 'Why do we use the OSI model if the internet uses TCP/IP?' What is the best answer?", options: ["OSI is outdated and never used", "OSI gives a detailed reference for teaching and troubleshooting; TCP/IP is what the internet actually uses", "OSI is only for wireless", "There is no reason"], answer: 1, why: "A good answer names both roles: OSI for detail and teaching, TCP/IP for the real protocol stack." },
      { level: "interview", q: "A candidate says 'a protocol needs a sender, a receiver, a method, a shared format and a confirmation.' Which part is the confirmation?", options: ["The sender", "The acknowledgment that data was received", "The encoding", "The subnet mask"], answer: 1, why: "Acknowledgment confirms delivery. It is one of the core elements of a good protocol." },
      { level: "exam", q: "Which statement about the OSI and TCP/IP models is correct?", options: ["The Transport layer is different in each model", "The Transport layer works the same way in both models", "OSI has 4 layers", "TCP/IP has 7 layers"], answer: 1, why: "Transport is the common layer in both models. The other layers differ in number and grouping." }
    ]
  });

  M.push({
    id: "nb06",
    group: "Networking Basics",
    title: "Module 6: Network Media",
    notes: [
      { heading: "Before you start", text: "Network media is the path a message travels on: copper, glass fibre or air. Think of the message as a car and the media as the road." },
      { heading: "6.1 Three media types", text: "Copper cables carry electrical impulses. Fibre-optic cables carry pulses of light through thin glass or plastic. Wireless uses radio waves, with data encoded by changing their frequency or strength (modulation)." },
      { heading: "Copper cables", text: "Twisted-pair cables have pairs of copper wires twisted together to reduce interference. They are the most common local network cable. Coaxial cables have one central copper core with insulation, a metal braid and a jacket. They are used for cable TV and some satellite links." },
      { heading: "Fibre-optic cables", text: "Fibre carries light, so electrical interference does not affect it. It has very high bandwidth and works over long distances, which is why it is used in backbone networks. It is more expensive to install." },
      { heading: "Choosing media", text: "Check four things: distance, environment (inside a wall, outside, underground), amount of data and speed, and cost including installation. Copper is cheap for short indoor runs. Fibre suits long, fast or noisy environments. Wireless suits mobility but can be disturbed by walls and other devices." }
    ],
    glossary: [
      { en: "Twisted pair", de: "Twisted-Pair-Kabel", meaning: "Copper wire pairs twisted to reduce interference" },
      { en: "Coaxial cable", de: "Koaxialkabel", meaning: "Cable with one copper core, shield and jacket" },
      { en: "Fibre-optic cable", de: "Glasfaserkabel / LWL-Kabel", meaning: "Carries data as light" },
      { en: "Modulation", de: "Modulation", meaning: "Changing a wave to carry data" },
      { en: "Interference", de: "Störung / Interferenz", meaning: "Unwanted signals that disturb data" },
      { en: "Bandwidth", de: "Bandbreite", meaning: "How much data a connection can carry" },
      { en: "Backbone network", de: "Backbone-Netz", meaning: "The main high-speed network linking other networks" },
      { en: "Shielding", de: "Schirmung", meaning: "Metal layer that protects a cable from interference" }
    ],
    quiz: [
      { level: "easy", q: "How is data carried through a copper cable?", options: ["Pulses of light", "Electrical impulses", "Radio waves", "Sound"], answer: 1, why: "Copper cables carry data as electrical signals." },
      { level: "easy", q: "Which cable type carries data as light?", options: ["Twisted pair", "Coaxial", "Fibre optic", "Ethernet"], answer: 2, why: "Fibre optic cables use light pulses through glass or plastic." },
      { level: "easy", q: "Why are twisted pairs twisted?", options: ["To look neat", "To reduce interference", "To make them longer", "To carry more power"], answer: 1, why: "Twisting pairs cancels out some interference from outside signals." },
      { level: "tricky", q: "A building needs a link between two floors that is cheap and short. Which medium is the best choice?", options: ["Fibre", "Twisted pair", "Satellite", "Wireless only"], answer: 1, why: "Twisted pair is cheap, easy to install and good for short indoor runs." },
      { level: "tricky", q: "Why is fibre immune to electrical interference?", options: ["It is thicker", "It carries light, not electricity", "It is shielded with steel", "It uses lower voltage"], answer: 1, why: "Electrical noise cannot change a light pulse in the same way it changes an electrical signal." },
      { level: "tricky", q: "Which factor is NOT one of the four main questions for choosing a medium?", options: ["Distance", "Environment", "Colour of the jacket", "Cost"], answer: 2, why: "The four factors are distance, environment, data amount and speed, and cost." },
      { level: "tricky", q: "What does modulation mean?", options: ["Changing a wave to carry data", "Making a cable waterproof", "Shielding a signal", "Measuring bandwidth"], answer: 0, why: "Modulation changes a wave's frequency or strength so that it can carry information." },
      { level: "tricky", q: "Where is fibre most often used?", options: ["Inside a single office", "Backbone links between cities and countries", "Home Wi-Fi", "Cable TV at home"], answer: 1, why: "Fibre's high speed and long distance make it the standard for backbone networks." },
      { level: "interview", q: "An interviewer asks which cable you would use for a new office. What is the strongest answer?", options: ["Always fibre, because it is best", "Twisted pair for short indoor runs, fibre for long or high-speed links", "Coaxial, because it is newest", "Wireless only, to avoid cables"], answer: 1, why: "A good answer matches the medium to the distance and speed needed, and mentions cost." },
      { level: "exam", q: "Which of these is a copper-based cable mainly used for cable TV?", options: ["Twisted pair", "Coaxial", "Fibre optic", "Patch cable"], answer: 1, why: "Coaxial cable has one central copper core and is used for cable TV." }
    ]
  });

  M.push({
    id: "nb07",
    group: "Networking Basics",
    title: "Module 7: The Access Layer",
    notes: [
      { heading: "Before you start", text: "The access layer is where your device connects to the network: a laptop plugs into a switch or joins a Wi-Fi access point. It is the entrance to the network." },
      { heading: "7.1 Encapsulation and the Ethernet frame", text: "Encapsulation puts data inside another format with extra information, like a letter in an envelope. The receiver removes the envelope (de-encapsulation). On Ethernet, the envelope is a frame: destination MAC address, source MAC address, type or length, data and a check code (FCS) that detects damage." },
      { heading: "7.2 The access layer and switches", text: "The access layer is OSI Layer 2, the Data Link layer. It delivers frames between devices on the same local network. A switch reads the destination MAC address of each frame and sends it only out of the correct port, using its MAC address table." },
      { heading: "Why it matters", text: "When your PC prints to a printer in the same office, the frame reaches the printer through the switch, which uses its MAC address table to choose the right port. This is faster and safer than sending the frame to everyone." }
    ],
    glossary: [
      { en: "Encapsulation", de: "Kapselung", meaning: "Putting data inside another format with extra information" },
      { en: "De-encapsulation", de: "Entkapselung", meaning: "Removing the extra information to read the data" },
      { en: "Frame", de: "Frame / Rahmen", meaning: "Layer 2 unit of data on a local network" },
      { en: "MAC address", de: "MAC-Adresse", meaning: "Hardware address of a network card" },
      { en: "MAC address table", de: "MAC-Adresstabelle", meaning: "List in a switch showing which device is on which port" },
      { en: "Switch", de: "Switch", meaning: "Device that connects devices within one local network" },
      { en: "Data Link layer", de: "Sicherungsschicht", meaning: "OSI Layer 2" },
      { en: "FCS", de: "Prüfsumme (FCS)", meaning: "Check code that detects damaged frames" }
    ],
    quiz: [
      { level: "easy", q: "What is the Ethernet frame's job?", options: ["Store a web page", "Carry data with addresses and a check code on a local network", "Measure bandwidth", "Name a website"], answer: 1, why: "A frame wraps the data with source and destination MAC addresses and a check code." },
      { level: "easy", q: "Which OSI layer is the access layer?", options: ["Layer 1", "Layer 2", "Layer 3", "Layer 4"], answer: 1, why: "The access layer corresponds to the Data Link layer, OSI Layer 2." },
      { level: "easy", q: "What does a switch use to decide where to send a frame?", options: ["The IP address only", "The destination MAC address and its MAC address table", "The domain name", "The DHCP lease"], answer: 1, why: "A switch works at Layer 2 and uses MAC addresses." },
      { level: "tricky", q: "What is the purpose of the FCS field in a frame?", options: ["To store the destination name", "To detect whether the frame was damaged in transit", "To set the speed", "To assign an IP address"], answer: 1, why: "The check code lets the receiver detect damage and discard a bad frame." },
      { level: "tricky", q: "A switch receives a frame for a MAC address it has not seen. What typically happens?", options: ["It drops the frame silently", "It floods the frame out of all ports except the arrival port", "It sends it back to the sender", "It changes the IP address"], answer: 1, why: "An unknown destination is flooded, so the right device can receive it and reply." },
      { level: "tricky", q: "Which is the correct order when a host sends a message?", options: ["De-encapsulate, then encapsulate", "Encapsulate the data, then send the frame", "Send the data, then add a MAC address", "Only the switch encapsulates"], answer: 1, why: "The sender wraps the data in headers before it leaves. The receiver removes them." },
      { level: "tricky", q: "What does a MAC address table record?", options: ["Domain names", "Which MAC addresses are reachable through which switch port", "IP routing paths", "Cable lengths"], answer: 1, why: "The table maps each learned MAC address to the port where it was seen." },
      { level: "interview", q: "Interview question: 'What does a switch do with a frame?' Which answer is best?", options: ["It changes the IP address", "It reads the destination MAC address and forwards the frame only to the correct port", "It converts the frame to light", "It assigns DHCP addresses"], answer: 1, why: "This is the standard, precise description of switch forwarding." },
      { level: "interview", q: "A candidate says 'the access layer is where devices connect and the frame gets built.' What is missing?", options: ["Nothing, that is complete", "The fact that it is OSI Layer 2 and works with MAC addresses on the same network", "The subnet mask", "The routing table"], answer: 1, why: "A strong answer adds the layer number and that it works with local MAC addresses." },
      { level: "exam", q: "Which field in an Ethernet frame lets the receiver detect that the frame is corrupted?", options: ["Source address", "Destination address", "Check code (FCS)", "Type or length"], answer: 2, why: "The FCS is the error-checking field at the end of the frame." }
    ]
  });
})();
