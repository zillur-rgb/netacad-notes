## Start here: what is this module about?

Security from the **help desk** point of view. You're not the security engineer, but you're often the **first person** a user talks to when something looks wrong. You need to know the **threats**, spot the **warning signs**, follow **policy** and **escalate** correctly.

> 🧠 **In one sentence:** Know the threats (**malware, social engineering, network attacks, insiders**), watch for **red flags** and **verify through official channels**, investigate incidents in **5 steps** and **escalate to the CSIRT**, and protect data with **strong passphrases, MFA, policies and non-repudiation**.

> 🧠 **Key idea from the course:** users are both the **biggest risk** and the **best defence**.

You will learn:

1. The **current state** of cybersecurity, attack vectors and data loss.
2. **Threat actors** and their tools.
3. **Malware**.
4. **Common network attacks**.
5. **Help desk security awareness**: red flags and how to respond.
6. **Incident response**.
7. **Protecting data**.

## 1. The current state of cybersecurity

- Threats grew from the **early viruses of the 1970s** to today's **ransomware**, **APTs** (advanced persistent threats) and **AI-driven attacks** (convincing phishing emails, **deepfakes**).
- Favourite targets: **cloud services**, **legacy systems**, **IoT devices**.
- *Example:* a phishing email that looks like it comes **from the boss** steals a login.
- **Attack vector** = the **path** an attacker uses: from **outside** (e.g. a DoS from the internet) or **inside** (an employee copies data to **USB** or unplugs a server).
- **Data loss / exfiltration** = data lost, stolen or leaked (research, sales, finance, HR, legal, customer data). Effects: **reputation**, lost customers and revenue, **legal penalties**, notification costs. **DLP** (Data Loss Prevention) controls help stop it.

??? An employee copies customer data to a USB stick and takes it home. Internal or external attack vector? :: **Internal**.
??? What does DLP stand for? :: **Data Loss Prevention**.

## 2. Threat actors

- **1960s:** **phone phreaking**: tones to control telephone switches for free calls.
- **Mid-1980s:** **war dialing**: programs dialled many numbers to find modems, then **password crackers** got in.
- **Today:** attack tools are **more powerful and automated**, so attackers need **less technical knowledge**.

??? Why are there more attackers today even with less skill? :: Attack tools are **automated and easy to use**: less knowledge needed.

## 3. Malware

**Malware** harms systems, disrupts work or gives unauthorised access. **End devices** are favourite targets because **users can be tricked** into installing it.

| Type | How it works |
| --- | --- |
| **Virus** | Needs a **host file**; spreads when users open an **attachment**, a file on **USB** or a download. Can delete files, cause boot problems, steal info, spread via email, **stay dormant** |
| **Trojan horse** | Looks **useful** but hides malicious code |
| **Adware** | Unwanted **ads** |
| **Ransomware** | **Encrypts** files and demands **payment** |
| **Rootkit** | Hides **deep** in the system, gives the attacker **control** |

*(Course table partly unreadable; adware/ransomware/rootkit details are general knowledge.)*

??? What is the difference between a virus and a Trojan horse? :: A **virus** attaches to a **host file** and spreads; a **Trojan** pretends to be a **useful program**.

## 4. Common network attacks

![Reconnaissance, access, social engineering, DoS](img/its3m3-attacks.svg)

| Family | What | Examples |
| --- | --- | --- |
| **Reconnaissance** | **Information gathering**; usually comes **first** | Information queries, **ping sweeps**, **port scans**, vulnerability scans |
| **Access** | Exploit weaknesses in authentication, FTP, web services | **Password attacks**, **credential harvesting**, then gaining admin rights |
| **Social engineering** | **Manipulate people** | **Pretexting** (fake story), phishing, greed, vanity; e.g. a "manager" calls for urgent access |
| **Denial of service** | Make a service **unavailable** | **Flood** of traffic, **malformed packets**; **DDoS** from many machines |

![DoS vs DDoS](img/c4m02-ddos.svg)

- **Social Engineering Toolkit (SET)**: used by **security testers** to test their own staff.
- Real cases mentioned: **2020 Twitter vishing**, **2016 phishing of John Podesta**, **Kevin Mitnick**, **2015 CEO fraud at Ubiquiti**, **2010 Stuxnet** (via USB).

??? Which attack family comes first, as "information gathering"? :: **Reconnaissance**.
??? What is pretexting? :: Inventing a **false story** to get information or access.

## 5. Help desk security awareness

![Six red flags](img/its3m3-redflags.svg)

**Red flags:** unexpected contact, **urgent or threatening** language, requests for **sensitive information**, unexpected **attachments or links**, overly **polished or poor grammar**, **unusual payment** requests.

### How to respond

- **Verify the source first.** Don't reply or click: contact the organisation via an **official** phone number or website.
- **Hover** over links to see the **real destination**.
- **Don't open** unknown attachments.
- Confirm **money or password requests** by calling the sender on a **known number**.

### Avoid being a victim

Verify identity before trusting, be wary of **urgency**, double-check email sources, and **limit what you share online** (job roles, contacts): attackers use it to build convincing stories.

![Phishing, SMiShing, vishing, whaling, pharming](img/c4m02-phishing.svg)

*Course scenario "The stolen badge":* at an R&D summit, a **stressed visitor** asks the help desk and an intern for access to a **restricted lab**. → Recognise the red flags (urgency, no badge) and **verify** before helping.

??? An email from "IT" says "Your account will be deleted in 1 hour, click here". Which red flags do you see? :: **Unexpected**, **urgent/threatening**, a **link**, possibly asking for **credentials**.
??? Your "CEO" emails asking you to buy gift cards urgently. What do you do? :: **Don't act**; verify by **calling the CEO on a known number**.

## 6. Security incident response

You follow your organisation's **incident response policy**. Goals: **limit the impact**, **assess the damage**, **restore** systems. A common guide is **NIST SP 800-61**.

- The **CSIRT** (Computer Security Incident Response Team) **leads**. Other stakeholders: management, information assurance, IT support, **legal**, public affairs, **HR**, business continuity, physical security.

![Symptom, evidence, logs, diagnosis, escalate](img/its3m3-incident.svg)

### Host-based protection

Users connect from mobile devices, **VPN** and **public networks**, so every device needs: **antivirus/antimalware**, a **host-based firewall**, or a **host security suite**.

- **Scans:** quick, full, custom. Windows: **Microsoft Defender Antivirus**. macOS: **XProtect**, **Malware Removal Tool**.

![Update, Safe Mode, offline scan, escalate, clean](img/its3m3-malware.svg)

**Rootkits** and **fileless malware** resist normal scans, may **disable security tools** or **reinstall after reboot**.

??? Who leads the response to a serious security incident? :: The **CSIRT**.
??? A normal antivirus scan can't remove an infection. Name two next steps. :: **Update** the antivirus, scan in **Safe Mode**, run an **offline/boot-time scan**, or **escalate**.

## 7. Protecting data

### Passwords and MFA

![Brute force, spraying, stuffing](img/its3m3-passwords.svg)

- **Strong password:** at least **12–16 characters**, upper/lower case, numbers, symbols, or a long **passphrase**.
- **Never reuse** passwords; use a **password manager**; add **MFA**.

> 💡 "Tram-Bicycle-Coffee-Rain-42" is long and easy to remember; "P@ss1" is short and weak. *(My own example.)*

### Sensitive data and policies

- **Categories** include **personal**, **financial**, **health**, **proprietary** (innovations) and **legally protected** records. A **health record leak** causes legal and personal harm.
- **Policies:** **Acceptable Use Policy (AUP)**, **Password Policy**, **Confidentiality Policy**, **Cryptography Policy**; they also help meet **laws** (in Germany/EU e.g. **GDPR/DSGVO**, *my addition*).

### Non-repudiation

A person **can't deny** an action they took. **Logs, digital signatures, receipts** provide evidence. Supports **integrity, accountability, dispute resolution, fraud prevention**.

??? An attacker tries "Summer2025!" on 5,000 company accounts. Which attack? :: **Password spraying**.
??? Passwords leaked from a gaming site are tried on a company's VPN. Which attack? :: **Credential stuffing**.
??? Which concept means a user can't deny having approved a transfer? :: **Non-repudiation**.

## Summary: the 7 things to remember

1. Threats: **ransomware, APTs, AI attacks**; vectors **inside and outside**; prevent **data loss** with DLP.
2. Attack tools got **easier**; malware: **virus, Trojan, adware, ransomware, rootkit**.
3. Attack families: **recon → access**, **social engineering**, **DoS/DDoS**.
4. **Red flags**: unexpected, urgent, secrets, links/attachments, odd language, odd payments → **verify officially**.
5. Incidents: **symptom → evidence → logs → diagnosis → escalate**; **CSIRT** leads; NIST SP 800-61.
6. Malware won't go? **Update, Safe Mode, offline scan, escalate**, clean before returning.
7. Data: **12–16+ char passphrases, no reuse, password manager, MFA**, policies (AUP…), **non-repudiation**.

## Glossary (English, Deutsch, simple meaning)

| English | Deutsch | Simple meaning |
| --- | --- | --- |
| Cybersecurity | Cybersicherheit | Protecting computers, networks, data |
| Threat actor | Angreifer / Bedrohungsakteur | Person or group causing harm |
| Attack vector | Angriffsvektor | Path into a system |
| APT | APT | Long, hidden attack |
| Deepfake | Deepfake | AI-faked video or voice |
| Data exfiltration | Datenabfluss | Data stolen or leaked |
| DLP | DLP (Datenverlustprävention) | Stops data leaving |
| Malware | Schadsoftware | Harmful software |
| Virus / Trojan horse | Virus / Trojaner | Spreads via files / disguised program |
| Ransomware / rootkit / adware | Ransomware / Rootkit / Adware | Encrypts / hides / shows ads |
| Reconnaissance | Aufklärung | Information gathering |
| Port scan | Portscan | Checking which ports are open |
| Credential harvesting | Abgreifen von Zugangsdaten | Tricking users into giving logins |
| Pretexting | Pretexting | False story to get information |
| DoS / DDoS | DoS / DDoS | Making a service unavailable |
| Red flag | Warnsignal | Sign of an attack |
| Incident response | Vorfallsreaktion / Incident Response | Steps after an attack |
| CSIRT | CSIRT | Security incident team |
| Log analysis | Protokollanalyse | Reviewing logs |
| Brute force | Brute-Force | Try every combination |
| Password spraying | Password Spraying | Few passwords, many accounts |
| Credential stuffing | Credential Stuffing | Reusing leaked passwords |
| Password manager | Passwortmanager | Stores strong unique passwords |
| Passphrase | Passphrase | Long password of words |
| AUP | Nutzungsrichtlinie | Rules for using company IT |
| Non-repudiation | Nichtabstreitbarkeit | Can't deny an action |
| Sensitive data | sensible Daten | Data needing protection |

## Interview tip (German)

**Frage:** „Ein Anrufer gibt sich als Geschäftsführer aus und verlangt sofort ein neues Passwort. Was tun Sie?“

**Antwort:** „Das sind klare Warnsignale: Druck, Dringlichkeit und eine Anfrage nach Zugangsdaten. Ich setze nichts zurück, ohne die Identität über einen offiziellen Weg zu prüfen, zum Beispiel per Rückruf unter der bekannten Nummer oder nach unserem Verifizierungsprozess. Bei einem Verdacht dokumentiere ich den Vorfall und eskaliere ihn an das Security-Team bzw. CSIRT. Allgemein bei Vorfällen: Symptom erkennen, Beweise sichern, Logs analysieren, Diagnose stellen, eskalieren.“

## Note

- These notes follow Netacad IT Support Specialist, Course 3, Module 3, rewritten in simpler words with my own diagrams and self-checks. Two diagrams are shared with Network Technician Course 4, Module 2.
- Some course content was behind click-to-expand boxes or cut-off tables (malware table, red-flag details, real-world incident details, DoS tabs, OS scan steps); those parts use general security knowledge. My own additions: the passphrase example and the GDPR/DSGVO note.
- Videos, labs, Check Your Understanding items and the quiz are not copied.
