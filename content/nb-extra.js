// One extra question for Networking Basics modules that had only 9.
(function () {
  const M = window.STUDY_DATA.modules;
  const extra = {
    nb12: { level: "exam", q: "Which side of a home wireless router acts as a DHCP client?", options: ["The internal (LAN) side", "The internet (external) side, asking the ISP for a public address", "Both sides", "Neither side"], answer: 1, why: "Inside it is a DHCP server; outside it is a DHCP client of the ISP." },
    nb13: { level: "tricky", q: "Why does a router stop broadcasts?", options: ["To save electricity", "Each router interface is the edge of a broadcast domain, so broadcasts stay local", "Routers cannot read MAC addresses", "Broadcasts are encrypted"], answer: 1, why: "This keeps broadcast traffic small." },
    nb14: { level: "tricky", q: "A host's destination IP is on its own network. Where does it send the frame?", options: ["To the default gateway", "Directly to the destination, using ARP for its MAC", "To the DNS server", "To every host"], answer: 1, why: "Only remote traffic goes to the gateway." },
    nb15: { level: "tricky", q: "Why can unexpected connections in netstat be a problem?", options: ["They slow the cable", "They may show something is connected to the host without permission, a security threat", "They change the IP address", "They delete files"], answer: 1, why: "netstat helps spot unexplained connections." },
    nb16: { level: "exam", q: "Which protocols does a mail client use to fetch mail from a server?", options: ["SMTP only", "POP3 or IMAP4", "FTP", "HTTP only"], answer: 1, why: "SMTP sends mail; POP3 and IMAP4 fetch it." },
    nb17: { level: "exam", q: "How many echo requests does ping send by default on Windows?", options: ["1", "4", "10", "Until stopped"], answer: 1, why: "Four, then it shows a summary." }
  };
  Object.keys(extra).forEach((id) => {
    const m = M.find((x) => x.id === id);
    if (m) m.quiz.push(extra[id]);
  });
})();
