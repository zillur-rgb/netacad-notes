// IT Support Specialist path. Notes come from content/md/itsXmY.md.
// Quiz questions are written in my own words: about 3 easy, the rest tricky, interview or exam style.
(function () {
  const M = window.STUDY_DATA.modules;
  const add = (id, group, title, quiz) => M.push({ id, group, title, notes: [], quiz });
  window.ITS_ADD = add;
})();

window.ITS_ADD("its1m1", "IT Support Course 1", "Module 1: Customer Service in IT Support", [
  { level: "easy", q: "What is a help desk ticket?", options: ["A bill for IT work", "A record of one support request, tracked until solved", "A login for the portal", "A type of virus"], answer: 1, why: "The ticket follows the problem from start to close." },
  { level: "easy", q: "Which is an open-ended question?", options: ["Is the PC on?", "Did it work yesterday?", "What happened when you opened the file?", "Is the cable plugged in?"], answer: 2, why: "Open questions let the user tell the story." },
  { level: "easy", q: "What does SLA stand for?", options: ["System Level Access", "Service Level Agreement", "Support Line Admin", "Secure Login Account"], answer: 1, why: "A promise about response and resolution times." },
  { level: "tricky", q: "Two tickets: one user forgot a password; the whole finance team can't reach the accounting system. Which goes first?", options: ["The password, it's faster", "The finance team: higher impact", "The one that came first", "Both at the same time"], answer: 1, why: "Prioritise by urgency AND impact, not by arrival." },
  { level: "tricky", q: "'Average time to first response' is…", options: ["an SLA", "a KPI", "an escalation", "a queue"], answer: 1, why: "It measures performance. The SLA is the promise it is compared against." },
  { level: "tricky", q: "In Know–Relate–Understand, what happens in 'Understand'?", options: ["You fix it immediately", "You confirm the problem before fixing it", "You escalate", "You close the ticket"], answer: 1, why: "Confirm first, so you don't fix the wrong thing." },
  { level: "interview", q: "A user is shouting at you on the phone. Best response?", options: ["Shout back", "Hang up", "Stay calm, listen, show empathy, focus on the problem", "Transfer them immediately"], answer: 2, why: "Don't take it personally; active listening calms the call." },
  { level: "interview", q: "Why write down troubleshooting steps that did NOT work?", options: ["It isn't needed", "So nobody repeats them and the team learns", "To blame the user", "Only for the SLA"], answer: 1, why: "Notes become the team's knowledge base." },
  { level: "exam", q: "Which ticketing feature lets users solve simple problems themselves?", options: ["Reporting", "Knowledge base", "Escalation", "Dashboard"], answer: 1, why: "Self-service articles reduce tickets." },
  { level: "exam", q: "What is the main role of AI in a ticketing system?", options: ["Replace technicians", "Automate routine tasks like sorting and draft replies", "Delete old tickets", "Set SLAs"], answer: 1, why: "AI supports people; humans handle harder problems." }
]);

window.ITS_ADD("its1m2", "IT Support Course 1", "Module 2: Processes and Tools for Troubleshooting", [
  { level: "easy", q: "What is step 1 of the troubleshooting process?", options: ["Document", "Define the problem", "Make changes", "Reinstall the OS"], answer: 1, why: "First understand exactly what is wrong." },
  { level: "easy", q: "What must you do before replacing a hard drive?", options: ["Update drivers", "Back up the data", "Call the vendor", "Reset the router"], answer: 1, why: "Protect the data first." },
  { level: "easy", q: "Which two features does remote access software mainly offer?", options: ["Printing and scanning", "Screen sharing and file transfer", "Antivirus and firewall", "Email and chat"], answer: 1, why: "You see the screen and can move files." },
  { level: "tricky", q: "Why make only one change at a time?", options: ["It is faster", "So you know which change fixed it", "Users prefer it", "SLAs require it"], answer: 1, why: "Several changes at once hide the real fix." },
  { level: "tricky", q: "Which probable causes do you test first?", options: ["The most complex", "The obvious and easy ones", "Hardware only", "Whatever the user suggests"], answer: 1, why: "Quick, likely causes first saves time." },
  { level: "tricky", q: "Only one laptop can't join the Wi-Fi; phones and PCs in the same room work. Most likely?", options: ["The ISP is down", "The access point is broken", "Something on that laptop (driver, settings)", "DNS for the whole school"], answer: 2, why: "Other devices prove the network works." },
  { level: "interview", q: "Which search query is best?", options: ["computer broken", "Outlook error 0x800CCC0E after update Windows 11", "email problem help", "fix it"], answer: 1, why: "Exact app, error code and context." },
  { level: "interview", q: "An AI tool gives you a fix. What do you do?", options: ["Apply it immediately on all PCs", "Check and verify it before using it", "Ignore all AI answers", "Send it to the user"], answer: 1, why: "AI can be wrong; verify." },
  { level: "exam", q: "A user's emails don't sync. Which settings belong to the email server configuration?", options: ["DHCP and DNS", "IMAP, POP and SMTP", "HTTP and FTP", "SSH and Telnet"], answer: 1, why: "IMAP/POP fetch mail, SMTP sends." },
  { level: "exam", q: "An installer from a third-party website says 'Corrupt Installation File'. Best fix?", options: ["Disable antivirus and retry", "Download it from the official source", "Rename the file", "Reinstall Windows"], answer: 1, why: "Official sources are safer and less likely to be corrupt." }
]);

window.ITS_ADD("its2m1", "IT Support Course 2", "Module 1: Troubleshooting the Windows Operating System", [
  { level: "easy", q: "Which shortcut opens Task Manager directly?", options: ["Ctrl + Alt + T", "Ctrl + Shift + Esc", "Win + R", "Alt + F4"], answer: 1, why: "Ctrl + Shift + Esc opens it at once." },
  { level: "easy", q: "What does BitLocker do?", options: ["Speeds up boot", "Encrypts the whole drive", "Backs up to the cloud", "Blocks websites"], answer: 1, why: "Full-disk encryption; BitLocker To Go for USB sticks." },
  { level: "easy", q: "How much free storage does a Google account include?", options: ["2 GB", "5 GB", "15 GB", "1 TB"], answer: 2, why: "Shared across Google services. Dropbox Basic has 2 GB." },
  { level: "tricky", q: "A printer stopped working right after a driver update. Best first fix?", options: ["Reinstall Windows", "Roll Back Driver in Device Manager", "Replace the printer", "Clear the browser cache"], answer: 1, why: "Device Manager › Properties › Driver › Roll Back Driver." },
  { level: "tricky", q: "A user hears only half of a song with one earbud. Which setting helps?", options: ["Narrator", "Mono audio", "Magnifier", "Captions"], answer: 1, why: "Mono plays both channels in each speaker." },
  { level: "tricky", q: "A PC crashes normally but runs fine in Safe Mode. Most likely cause?", options: ["Broken monitor", "Third-party driver or program", "Wrong time zone", "Full recycle bin"], answer: 1, why: "Safe Mode loads no third-party drivers or extra services." },
  { level: "interview", q: "Web pages on one site show old content and errors, other sites are fine. What do you try?", options: ["Replace the network card", "Clear the browser cache", "Reinstall Windows", "Change the boot order"], answer: 1, why: "Old or broken cached files cause page errors." },
  { level: "exam", q: "What are monthly Microsoft security and reliability fixes called?", options: ["Feature updates", "Quality updates (Patch Tuesday)", "Optional updates", "Firmware updates"], answer: 1, why: "Released on the second Tuesday of the month." },
  { level: "exam", q: "Which is a typical advantage of UEFI over BIOS?", options: ["16-bit and text only", "Supports large drives and better security", "Only works with floppy disks", "No boot order"], answer: 1, why: "UEFI is 64-bit, graphical, supports large drives and Secure Boot." },
  { level: "exam", q: "You must install Windows from a USB stick but the PC boots from the hard drive. What do you change?", options: ["Power mode", "Boot order in BIOS/UEFI", "Display scaling", "BitLocker"], answer: 1, why: "Move the USB drive to the top of the boot order." }
]);

window.ITS_ADD("its2m2", "IT Support Course 2", "Module 2: Troubleshooting Linux and macOS", [
  { level: "easy", q: "What is the macOS equivalent of Windows Task Manager?", options: ["Finder", "Activity Monitor", "Disk Utility", "Time Machine"], answer: 1, why: "Quit or Force Quit frozen apps there." },
  { level: "easy", q: "Which macOS tool makes local backups?", options: ["AirDrop", "Time Machine", "Gatekeeper", "Spotlight"], answer: 1, why: "Hourly, daily, then weekly backups." },
  { level: "easy", q: "Which command shows the manual for ls?", options: ["help ls", "man ls", "info -ls", "ls --manual"], answer: 1, why: "man opens the manual page." },
  { level: "tricky", q: "What does -rw-r--r-- mean?", options: ["Folder, everyone can write", "File; owner read/write, group and others read only", "File; everyone can run it", "Folder; only owner can enter"], answer: 1, why: "First '-' = file; then rw- / r-- / r--." },
  { level: "tricky", q: "What does the x permission mean on a directory?", options: ["Delete it", "Enter it", "Rename it", "Hide it"], answer: 1, why: "x lets you cd into the folder." },
  { level: "tricky", q: "Which service runs scheduled tasks on Linux and macOS?", options: ["sudo", "cron", "kernel", "shell"], answer: 1, why: "The schedule is the crontab." },
  { level: "interview", q: "A Mac video-call app can't use the camera. Where do you look?", options: ["Disk Utility", "System Settings › Privacy & Security", "Activity Monitor", "Time Machine"], answer: 1, why: "Apps need permission for camera and microphone." },
  { level: "interview", q: "AirDrop can't find a nearby iPhone. Which is NOT one of the checks?", options: ["Within about 9 m", "Bluetooth and Wi-Fi on", "Visibility Contacts Only/Everyone", "Ethernet cable plugged in"], answer: 3, why: "AirDrop uses Bluetooth and Wi-Fi, no cable." },
  { level: "exam", q: "What does the shell do?", options: ["Stores files", "Reads your commands and passes them to the OS", "Shares CPU time between programs", "Encrypts the disk"], answer: 1, why: "Sharing CPU and memory is the kernel's job." },
  { level: "exam", q: "Ubuntu runs inside VirtualBox on a Windows PC. Which statement is right?", options: ["Ubuntu is the host", "Windows is the guest", "Windows is the host, Ubuntu the guest; VirtualBox is Type 2", "VirtualBox is a Type 1 hypervisor"], answer: 2, why: "Type 2 hypervisors run as an app on a host OS." }
]);

window.ITS_ADD("its2m3", "IT Support Course 2", "Module 3: Troubleshooting Mobile Devices and Applications", [
  { level: "easy", q: "Which radio is used for tap-to-pay?", options: ["GPS", "NFC", "Cellular", "Bluetooth"], answer: 1, why: "NFC works over a few centimetres." },
  { level: "easy", q: "What does BYOD mean?", options: ["Back Up Your Data", "Bring Your Own Device", "Block Your Old Device", "Build Your Own Domain"], answer: 1, why: "Employees use their own device for work." },
  { level: "easy", q: "Gmail is an example of…", options: ["IaaS", "PaaS", "SaaS", "a private cloud"], answer: 2, why: "Ready-made software used in the browser." },
  { level: "tricky", q: "A phone is slow. What do you try first?", options: ["Factory reset", "Restart", "Replace the battery", "Root the phone"], answer: 1, why: "Cheapest and safest fix first." },
  { level: "tricky", q: "Locator apps (Find My) can only help if…", options: ["the phone is off", "they were set up before and the phone is on and online", "the SIM card is removed", "MDM is not used"], answer: 1, why: "They need setup beforehand and a connection." },
  { level: "tricky", q: "Laptops connect to a phone hotspot but can't browse. Check…", options: ["The hotspot password", "Mobile data signal and the hotspot data limit", "Screen rotation", "NFC"], answer: 1, why: "They are connected, so the password is fine." },
  { level: "interview", q: "A flashlight app asks for your contacts. Best practice?", options: ["Allow, it's harmless", "Deny: it doesn't match the app's purpose", "Uninstall the OS", "Allow always"], answer: 1, why: "Grant only permissions that fit the app." },
  { level: "interview", q: "A company phone with work data is stolen and can't be found. Which MDM action protects the data?", options: ["Enrolment", "Remote wipe", "Compliance report", "Hotspot off"], answer: 1, why: "Remote wipe erases (work) data from far away." },
  { level: "exam", q: "Why set a backup PIN when using fingerprint unlock?", options: ["Fingerprints are easy to copy", "Biometrics can fail, e.g. dirty sensor", "The law requires it", "It saves battery"], answer: 1, why: "The PIN is the fallback." },
  { level: "exam", q: "Which cloud provider is described as the market leader with the widest range of services?", options: ["Google Cloud", "Microsoft Azure", "AWS", "Dropbox"], answer: 2, why: "Amazon Web Services." }
]);

window.ITS_ADD("its3m1", "IT Support Course 3", "Module 1: Troubleshooting Common Services and Peripheral Connectivity Issues", [
  { level: "easy", q: "What is Active Directory?", options: ["A web browser", "Microsoft's directory service for users, computers and groups", "A backup tool", "A printer driver"], answer: 1, why: "It runs on domain controllers." },
  { level: "easy", q: "Which command applies new Group Policy settings immediately?", options: ["ipconfig /renew", "gpupdate /force", "chkdsk", "netstat"], answer: 1, why: "Then sign out and in if it affects the profile." },
  { level: "easy", q: "What is a print queue?", options: ["A list of printers", "The list of print jobs waiting to print", "A toner type", "A network cable"], answer: 1, why: "Stuck jobs here block printing." },
  { level: "tricky", q: "One user can't see a shared folder that colleagues use. First check?", options: ["Replace the server", "The user's group membership", "Reinstall Windows", "The printer driver"], answer: 1, why: "Groups decide access to shares." },
  { level: "tricky", q: "An account locks every morning right after you unlock it. Most likely?", options: ["A virus on the server", "A device still tries an old saved password", "The user types too fast", "MFA is off"], answer: 1, why: "Find the source of the wrong attempts." },
  { level: "tricky", q: "A printer is online but prints nothing. Best first step?", options: ["Buy a new printer", "Clear stuck jobs in the print queue", "Update BIOS", "Map a network drive"], answer: 1, why: "Then restart printer and spooler, then check the driver." },
  { level: "interview", q: "A caller says 'I'm the CFO, reset my password now'. What do you do first?", options: ["Reset immediately", "Verify the caller's identity", "Disable MFA", "Unlock all accounts"], answer: 1, why: "Never reset without verifying identity (social engineering)." },
  { level: "interview", q: "The MFA code never arrives on the user's phone. Which check fits?", options: ["Phone time, resend code, right account in the authenticator", "Clear the print queue", "gpupdate /force", "Change the boot order"], answer: 0, why: "Wrong time or wrong linked account breaks codes." },
  { level: "exam", q: "Which protocol is used to map Windows file shares like \\\\server\\share?", options: ["SMTP", "SMB", "SNMP", "SSH"], answer: 1, why: "Server Message Block." },
  { level: "exam", q: "An external disk doesn't appear in File Explorer. Which tool shows whether Windows sees it at all?", options: ["Task Manager", "Disk Management", "Event Viewer", "Group Policy"], answer: 1, why: "It shows unformatted or offline drives too." }
]);

window.ITS_ADD("its3m2", "IT Support Course 3", "Module 2: Troubleshooting Common Network Connectivity Issues", [
  { level: "easy", q: "A laptop shows 169.254.x.x. What does it mean?", options: ["It has internet", "No DHCP server answered (APIPA)", "It is an IPv6 address", "DNS is fine"], answer: 1, why: "Local only, no internet." },
  { level: "easy", q: "Which network type is a phone with a Bluetooth headset?", options: ["LAN", "WAN", "PAN", "MAN"], answer: 2, why: "Personal area network." },
  { level: "easy", q: "Which command checks whether DNS resolves a name?", options: ["ping 127.0.0.1", "nslookup", "route print", "ipconfig /release"], answer: 1, why: "Test A (IPv4) and AAAA (IPv6) records." },
  { level: "tricky", q: "A PC can ping its neighbour but no websites by IP. Prime suspect?", options: ["DNS", "Default gateway", "Printer driver", "SSID"], answer: 1, why: "Without a gateway, traffic stays local." },
  { level: "tricky", q: "Websites work by IP address but not by name. Which layer is the problem?", options: ["Link", "IP address", "DNS", "Cable"], answer: 2, why: "IPs work, so only name resolution fails." },
  { level: "tricky", q: "An IPv6 address starts with fe80. It is…", options: ["a global unicast address", "a link-local address", "a broadcast", "a private IPv4"], answer: 1, why: "LLAs work only on the local link." },
  { level: "interview", q: "A PC has no link light. What do you do first?", options: ["Change DNS", "Try another port and cable", "Edit the firewall", "Reinstall Windows"], answer: 1, why: "Physical first: link, port, cable." },
  { level: "interview", q: "Teams works at home but not in the office. The firewall shows Teams allowed only on 'Private'. Likely fix?", options: ["Allow it on the office network profile too", "Disable the firewall", "Change the SSID", "Use APIPA"], answer: 0, why: "Exceptions apply per network profile." },
  { level: "exam", q: "In stateless DHCPv6, what does the DHCPv6 server give the client?", options: ["The IPv6 address", "Only DNS server and domain name", "A MAC address", "Nothing"], answer: 1, why: "The address comes from SLAAC." },
  { level: "exam", q: "Which iproute2 command replaces netstat for sockets on Linux?", options: ["ip addr", "ss", "ifconfig", "dig"], answer: 1, why: "ip addr replaces ifconfig; ss replaces netstat." }
]);

window.ITS_ADD("its3m3", "IT Support Course 3", "Module 3: Troubleshooting Common Security Issues", [
  { level: "easy", q: "Which malware encrypts files and demands payment?", options: ["Adware", "Ransomware", "Rootkit", "Worm"], answer: 1, why: "Ransom = payment demand." },
  { level: "easy", q: "Who leads the response to a serious security incident?", options: ["The user", "The CSIRT", "The printer vendor", "Marketing"], answer: 1, why: "Computer Security Incident Response Team." },
  { level: "easy", q: "Which is a red flag in an email?", options: ["It's from a colleague you expected", "Urgent threat plus a link to 'verify your password'", "It has a signature", "It's in German"], answer: 1, why: "Urgency + request for credentials." },
  { level: "tricky", q: "An attacker tries 'Winter2026!' on 3,000 accounts. Which attack?", options: ["Brute force", "Password spraying", "Credential stuffing", "DDoS"], answer: 1, why: "Few common passwords on many accounts." },
  { level: "tricky", q: "Which attack family usually comes first?", options: ["DoS", "Reconnaissance", "Access", "Ransomware"], answer: 1, why: "Ping sweeps and port scans find weak targets." },
  { level: "tricky", q: "What is the correct order for investigating an incident?", options: ["Escalate, logs, symptom", "Symptom, evidence, logs, diagnosis, escalate/document", "Delete logs, reboot, scan", "Diagnosis, symptom, evidence"], answer: 1, why: "Follow the steps in order so nothing is missed." },
  { level: "interview", q: "Your 'CEO' emails asking you to buy gift cards urgently. Best response?", options: ["Buy them quickly", "Reply asking why", "Verify by calling the CEO on a known number", "Forward to all staff"], answer: 2, why: "Verify through an official channel; never via the suspicious message." },
  { level: "interview", q: "An antivirus scan can't remove an infection. What is NOT a sensible next step?", options: ["Update definitions", "Scan in Safe Mode", "Run an offline scan", "Give the laptop back to the user as is"], answer: 3, why: "Clean and secure the device before returning it." },
  { level: "exam", q: "What does non-repudiation provide?", options: ["Faster networks", "Proof so a person can't deny an action", "Free storage", "Hidden passwords"], answer: 1, why: "Logs, digital signatures and receipts." },
  { level: "exam", q: "Passwords leaked from a shopping site are tried on a company VPN. Which attack?", options: ["Credential stuffing", "Pretexting", "Port scan", "Phreaking"], answer: 0, why: "Reused leaked credentials; defence: never reuse + MFA." }
]);

window.ITS_ADD("its4m1", "IT Support Course 4", "Module 1: Troubleshooting Common Hardware Issues", [
  { level: "easy", q: "What does an anti-static wrist strap protect against?", options: ["Fire", "ESD (static discharge)", "Malware", "Overheating"], answer: 1, why: "It keeps you at the same charge as the PC." },
  { level: "easy", q: "Which port is analog?", options: ["HDMI", "DisplayPort", "VGA", "USB-C"], answer: 2, why: "HDMI and DisplayPort are digital." },
  { level: "easy", q: "How do you open Event Viewer quickly?", options: ["Windows + R → eventvwr", "Ctrl + C", "ipconfig /all", "Windows + L"], answer: 0, why: "eventvwr is the Run command." },
  { level: "tricky", q: "From about how many volts can ESD damage a component?", options: ["Less than 30 V", "3,000 V", "230 V", "Only above 10,000 V"], answer: 0, why: "You only feel about 3,000 V, so damage happens unnoticed." },
  { level: "tricky", q: "A USB 3.0-to-SATA cable that lets a hard disk work like a flash drive is…", options: ["an adapter", "a converter", "a legacy port", "a driver"], answer: 1, why: "It changes the signal, not just the plug." },
  { level: "tricky", q: "What speed does USB 2.0 offer?", options: ["12 Mbit/s", "480 Mbit/s", "5 Gbit/s", "20 Gbit/s"], answer: 1, why: "3.0 = 5 Gbit/s, 3.1 = 10, 3.2 = 20." },
  { level: "interview", q: "A laptop shuts down randomly. Which log entry is a key clue?", options: ["Kernel-Power error in Event Viewer", "A DNS record", "The SSID", "A yellow sticky note"], answer: 0, why: "Kernel-Power = power lost unexpectedly." },
  { level: "interview", q: "A printer stops working right after a driver update. Quickest fix?", options: ["Buy a new printer", "Roll back the driver in Device Manager", "Reinstall Windows", "Change the IP"], answer: 1, why: "Roll Back returns to the previous working driver." },
  { level: "exam", q: "A user's app won't install. Which is NOT one of the four requirements to compare?", options: ["Processor architecture", "RAM", "Monitor brand", "Disk space"], answer: 2, why: "Processor architecture, RAM, GPU, disk space." },
  { level: "exam", q: "In macOS ifconfig output, which field shows the IPv4 address?", options: ["ether", "inet", "inet6", "en0"], answer: 1, why: "inet6 = IPv6, ether = MAC, en0 = the interface." }
]);

window.ITS_ADD("its4m2", "IT Support Course 4", "Module 2: Common Hardware Upgrades", [
  { level: "easy", q: "What does a power supply do?", options: ["Converts DC to AC", "Converts AC wall power to DC", "Stores files", "Cools the CPU"], answer: 1, why: "Computer parts need low-voltage DC." },
  { level: "easy", q: "Which memory loses its contents when the power is off?", options: ["ROM", "RAM", "SSD", "HDD"], answer: 1, why: "RAM is temporary; ROM keeps instructions." },
  { level: "easy", q: "Which is passive cooling?", options: ["Case fan", "CPU fan cooler", "Heat sink", "Liquid pump"], answer: 2, why: "Passive = no power." },
  { level: "tricky", q: "What does the motherboard chipset decide?", options: ["Case colour", "Number of USB ports, PCIe lanes and memory channels", "Monitor size", "Wi-Fi password"], answer: 1, why: "Chipset = features; form factor = space." },
  { level: "tricky", q: "An M.2 slot is…", options: ["always NVMe", "a card shape that can carry SATA or NVMe", "a USB port", "a power connector"], answer: 1, why: "Check which protocol the slot and drive support." },
  { level: "tricky", q: "Which list shows RAM modules the motherboard maker has tested?", options: ["QVL", "ARP table", "Event log", "DNS zone"], answer: 0, why: "Qualified Vendor List (also HCL)." },
  { level: "interview", q: "A new graphics card won't power on. The PSU has no 8-pin PCIe plug. What's the issue?", options: ["Driver", "Missing PCIe power connector / PSU not suitable", "Wrong SSID", "Malware"], answer: 1, why: "Keyed connectors: no plug, no power. Upgrade the PSU." },
  { level: "interview", q: "Old company laptops will be recycled. What must happen first?", options: ["Format the drives", "Delete the user folders", "Wipe to a standard (e.g. NIST 800-88) or destroy the drives, and document it", "Nothing"], answer: 2, why: "Formatted data can be recovered." },
  { level: "exam", q: "Which PSU form factor is most common today, with an extra CPU power connector?", options: ["AT", "ATX12V", "EPS12V", "Mini-ITX"], answer: 1, why: "AT is obsolete; EPS12V is for servers." },
  { level: "exam", q: "Where do Windows Update drivers get their compatibility testing?", options: ["WHQL", "WEEE", "NIST", "ISO 14001"], answer: 0, why: "Windows Hardware Quality Labs." }
]);
