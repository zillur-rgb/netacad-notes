// Extra questions so Course 4 Modules 1 to 3 have 10 each. Written in my own words.
(function () {
  const M = window.STUDY_DATA.modules;
  const extra = {
    m1: [
      { level: "easy", q: "Which troubleshooting method works from the cables up to the application?", options: ["Top-down", "Bottom-up", "Substitution", "Comparison"], answer: 1, why: "Bottom-up begins at the physical layer and moves upward." },
      { level: "easy", q: "What is the purpose of a baseline in network documentation?", options: ["It shows a normal, known-good state to compare against", "It is a type of cable", "It replaces the routing table", "It stores passwords"], answer: 0, why: "A baseline is a record of normal performance that makes problems easier to spot." },
      { level: "tricky", q: "A user can reach a website by IP address but not by name. Which layer is most likely at fault?", options: ["Physical", "Name resolution (DNS)", "Transport", "Data link"], answer: 1, why: "IP works, so routing is fine. The problem is probably the name lookup." },
      { level: "tricky", q: "Which cloud model gives the customer control over operating systems and applications, but not the physical hardware?", options: ["SaaS", "PaaS", "IaaS", "XaaS only"], answer: 2, why: "IaaS provides virtual infrastructure. The customer manages the OS and above." },
      { level: "interview", q: "Interview question: 'How do you approach a user reporting that the network is slow?' Which answer is best?", options: ["Replace the switch right away", "Clarify the problem, compare with the baseline, check the path, then test and document", "Restart everything", "Tell the user to wait"], answer: 1, why: "A structured approach with a baseline and documentation shows good process." }
    ],
    m2: [
      { level: "easy", q: "What is social engineering?", options: ["Building a network with software", "Manipulating people to reveal information or grant access", "Writing firewall rules", "Designing cables"], answer: 1, why: "Social engineering relies on tricking people rather than breaking systems." },
      { level: "easy", q: "What is a zero-day attack?", options: ["An attack that uses a flaw unknown to the vendor", "An attack that lasts zero days", "A DDoS with no traffic", "A backup failure"], answer: 0, why: "Zero-day means there were zero days of warning or fix." },
      { level: "tricky", q: "What is the purpose of a rootkit?", options: ["To hide malicious activity and keep privileged access", "To speed up a computer", "To back up files", "To block phishing emails"], answer: 0, why: "Rootkits hide their presence and maintain control of the system." },
      { level: "tricky", q: "Which attack changes DNS records so users are sent to a fake site?", options: ["Pharming", "Whaling", "Tailgating", "Vishing"], answer: 0, why: "Pharming redirects users to malicious sites through DNS manipulation." },
      { level: "interview", q: "Interview question: 'What is the difference between a DoS and a DDoS attack?' Which answer is best?", options: ["There is no difference", "DoS comes from one source; DDoS comes from many compromised sources at once", "DDoS only targets email", "DoS is always encrypted"], answer: 1, why: "A clear answer names the number of sources and why DDoS is harder to block." }
    ],
    m3: [
      { level: "easy", q: "What does MFA stand for?", options: ["Multi-factor authentication", "Multi-file access", "Managed firewall application", "Media file archive"], answer: 0, why: "MFA means multi-factor authentication." },
      { level: "easy", q: "Which AAA service records what a user did?", options: ["Authentication", "Authorization", "Accounting", "Availability"], answer: 2, why: "Accounting records activity, such as logins and file changes." },
      { level: "tricky", q: "Why is WEP considered insecure?", options: ["It is too new", "Its encryption can be broken with modest effort", "It uses too many colours", "It requires a server"], answer: 1, why: "WEP's design flaws allow its keys to be cracked, so WPA2 replaced it." },
      { level: "tricky", q: "Which firewall type inspects only the packet header against a simple rule table?", options: ["Stateful firewall", "Packet filter", "Application gateway", "Next-generation firewall"], answer: 1, why: "A packet filter checks each packet independently against its rules." },
      { level: "interview", q: "Interview question: 'How would you secure a company Wi-Fi network?' Which answer is best?", options: ["Hide the SSID and use a simple password", "Use WPA2 or WPA3 with AES, an enterprise RADIUS server with 802.1X, rogue-AP monitoring and MFA for staff access", "Turn off encryption for speed", "Use WEP for compatibility"], answer: 1, why: "A complete answer covers encryption, authentication and monitoring." }
    ]
  };
  Object.keys(extra).forEach((id) => {
    const m = M.find((x) => x.id === id);
    if (m) extra[id].forEach((q) => m.quiz.push(q));
  });
})();
