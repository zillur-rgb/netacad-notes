## Start here: what is this module about?

IT support is not only about computers: it's about **people**. This module covers the **help desk**, **tickets and queues**, how to **talk** to stressed users, and how to **write things down** so the whole team benefits. No networking knowledge needed.

> 🧠 **In one sentence:** Every request becomes a **ticket** in a **queue**, prioritised by **urgency and impact** and measured by **SLAs and KPIs**; you talk to users with **Know–Relate–Understand**, **open then closed questions** and **active listening**; and you **document** every step for the next person.

> 🧠 **Picture:** a help desk is like a **hospital emergency room**. Everyone gets a number (ticket), but the person with chest pain (server down) goes before the one with a cold (password question). And every doctor writes in the patient file.

You will learn:

1. **Help desk concepts**: tickets, queues, priorities, SLAs, KPIs, ticketing systems, AI.
2. **Professional communication**.
3. **Documentation**.

## 1. The help desk and tickets

- A **help desk** is the IT team that is the **central point of contact** for users.
- Users reach it by **online form, live chat, phone or shared email**.
- If a problem needs work, a **ticket** is created: a **record** of the problem, tracked until it's **solved**. Users can open it via a **portal**, or the technician creates it.

![Channels → ticket → queue → work → close](img/its1m1-ticket-flow.svg)

*Example from the course:* during a **network outage**, many users call. The technician tells them about the outage and gives an **expected fix time**, so not everyone needs a separate investigation.

### Queues and priorities

A **queue** is the **line of waiting tickets**. Unmanaged, it piles up and users get frustrated. Good queue management = **prioritise** by:

- **Urgency**: how fast must it be fixed?
- **Impact**: how many people / how much business is affected?

![Urgency × impact = priority](img/its1m1-priority.svg)

*Example:* a ticket that stops **ten people** from working beats **one** new-password question.

### SLAs and KPIs

| Term | Meaning | Example |
| --- | --- | --- |
| **SLA** (Service Level Agreement) | A **promise** about response and resolution times | High priority (outage): respond in **30 min**, fix in **2 h**. Low (software upgrade): respond in **24 h**, fix in **48 h** |
| **KPI** (Key Performance Indicator) | A **number** showing how well the team does | Average response time, tickets solved per day |

SLAs also **manage expectations**: the user knows when help will come.

??? Two tickets arrive: "CEO can't print one page" and "the whole sales team can't reach the CRM". Which is more urgent, and why? :: **The sales team**: the **impact** is much higher (many people can't work).
??? What is an SLA? :: A **Service Level Agreement**: a promise about how fast the team **responds** to and **resolves** a ticket.
??? Is "average first response time" an SLA or a KPI? :: A **KPI**: it **measures** how the team performs.

### Ticketing systems

| Feature | What it does |
| --- | --- |
| **Ticket management** | Organise, prioritise, resolve |
| **Multi-channel support** | Requests from email, phone, chat, social media |
| **Knowledge base** | Articles so users can **solve simple problems themselves** |
| **Automation** | Route, escalate, solve common issues without manual work |
| **Reporting and analytics** | How many tickets are open, closed, **late** |

> 💡 Real examples *(general knowledge)*: **ServiceNow, Jira Service Management, Zendesk, Freshdesk, OTRS**.

### Many tickets at once

A **ticket dashboard** shows unresolved tickets, their **status** (open, pending, on hold) and **source**. Tips: **check it often**, keep every ticket's **status updated**, and **don't sacrifice quality** for speed.

### AI in ticketing

AI does routine work so humans can focus on hard problems. **It doesn't replace human skill.**

- **Categorise and prioritise** tickets automatically.
- **Automated responses** to common questions.
- **Draft email replies** for the technician to check.
- **Diagnostic / predictive analytics**: spot patterns (a problem that keeps coming back).

??? Name three features of a ticketing system. :: For example **ticket management, multi-channel support, knowledge base, automation, reporting/analytics**.
??? Does an AI tool replace the technician? :: **No.** It handles **routine** tasks (sorting, standard replies, drafts) so humans focus on **harder** problems.

## 2. Professional communication

### Know, Relate, Understand

![Know → Relate → Understand](img/its1m1-kru.svg)

| Step | What you do |
| --- | --- |
| **Know** | Learn the user's **name**, the **problem** and their **technical level** |
| **Relate** | Show you understand the feeling: "I know this is frustrating." |
| **Understand** | **Confirm the problem** before you try to fix it |

### Open and closed questions

![Funnel from open to closed questions](img/its1m1-questions.svg)

| Type | Answer | Example | Use it to… |
| --- | --- | --- | --- |
| **Open-ended** | In their own words | "What happened when you tried to open the file?" | Get the **big picture** |
| **Closed-ended** | Short: yes/no, a fact | "Is the computer turned on?" | Get **exact details** |

**Order:** open first, then closed.

### Active listening

- **Let the user finish**; don't interrupt.
- Small signs: "I understand", "Yes".
- **Summarise / paraphrase**: "Let me see if I understand. Your email doesn't open after the update."
- Ask closed follow-ups only for **missing** facts; don't ask what they already said.

### Keeping the call focused

- **Proper language**: clear, **no jargon** the user won't know.
- **Listen and question**: open + closed questions.
- **Give feedback**: friendly, positive, "I understand the problem".
- Users differ in skill and may be **upset**: **stay calm**, **don't take it personally**.

> ⚠️ **Never blame the user.** "You broke it" ends cooperation; "Let's find out together what happened" keeps it. *(My own wording.)*

??? Is "Did it work yesterday?" an open or closed question? :: **Closed**: the answer is yes or no.
??? What do you say to show active listening at the end of the user's explanation? :: A **summary in your own words**: "Let me see if I understand…"
??? What does "Relate" mean in Know–Relate–Understand? :: Show **empathy**: acknowledge how the user **feels**.

## 3. Documentation

- **During the call**: speak in **simple steps**, check the user can follow.
- **After the call**: a **short note** another technician understands.

### Best practices

- Record **each step**: what you tried, **what worked and what didn't**.
- Write in **order**, with **time and result** of each step.
- It saves time (**nobody repeats** the same test) and helps with **future** similar problems.

### Documentation becomes a knowledge base

*Course example:* a user had **blue screens after an update**. The technician wrote down the **error code**, the steps and the fix. The next technician found the answer **in minutes**.

> 🎯 A good ticket note answers: **What was the problem? What did I try? What fixed it? Is it resolved or escalated?** *(My own checklist.)*

??? Why should you also write down the steps that did NOT work? :: So **nobody repeats** them and the next technician saves time.

## Summary: the 7 things to remember

1. The **help desk** is the central contact point; channels: form, chat, phone, email.
2. Every request becomes a **ticket**, tracked until solved.
3. **Prioritise** the **queue** by **urgency × impact**.
4. **SLA** = promised times; **KPI** = performance numbers.
5. Ticketing systems: management, multi-channel, **knowledge base**, automation, reports; **AI** helps with routine work.
6. Talk with **Know–Relate–Understand**, **open then closed** questions, **active listening**; stay calm.
7. **Document** every step; notes become the team's **knowledge base**.

## Glossary (English, Deutsch, simple meaning)

| English | Deutsch | Simple meaning |
| --- | --- | --- |
| Help desk | Helpdesk / Service Desk | Team that helps users with IT problems |
| Ticket | Ticket / Vorgang | Record of one support request |
| Ticketing system | Ticketsystem | Software that manages tickets |
| Queue | Warteschlange | Line of waiting tickets |
| Prioritize | priorisieren | Decide what is most important |
| Urgency / impact | Dringlichkeit / Auswirkung | How fast / how many affected |
| SLA | SLA (Service Level Agreement) | Promised response and fix times |
| KPI | KPI / Leistungskennzahl | Number showing performance |
| Escalate | eskalieren | Pass to a higher support level |
| Knowledge base | Wissensdatenbank | Collection of solution articles |
| Dashboard | Dashboard | Screen with key numbers |
| Active listening | aktives Zuhören | Listening fully and showing it |
| Open / closed question | offene / geschlossene Frage | Full answer / short answer |
| Paraphrase | paraphrasieren | Repeat in your own words |
| Empathy | Empathie | Understanding the user's feelings |
| Jargon | Fachjargon | Technical words users may not know |
| Documentation | Dokumentation | Written record of what was done |
| Troubleshooting | Fehlersuche | Finding and fixing step by step |

## Interview tip (German)

**Frage:** „Ein verärgerter Anwender ruft an. Wie gehen Sie vor?“

**Antwort:** „Ich bleibe ruhig und nehme es nicht persönlich. Ich frage nach Namen und Problem, zeige Verständnis, zum Beispiel ‚Ich verstehe, dass das ärgerlich ist‘, und höre aktiv zu. Zuerst stelle ich offene Fragen, dann geschlossene für Details, und fasse das Problem in eigenen Worten zusammen. Ich lege ein Ticket an, priorisiere nach Dringlichkeit und Auswirkung und dokumentiere jeden Schritt, damit Kollegen später davon profitieren.“

**Zusatzfrage:** „Was ist ein SLA?“ – „Eine Vereinbarung über Reaktions- und Lösungszeiten, zum Beispiel 30 Minuten Reaktion und 2 Stunden Lösung bei einem Ausfall.“

## Note

- These notes follow Netacad IT Support Specialist, Course 1 (IT Customer Support Basics), Module 1, rewritten in simpler words with my own diagrams, the emergency-room comparison and self-checks.
- My own additions: the urgency/impact matrix layout, the ticketing tool names, the "never blame" wording and the ticket-note checklist.
- Videos (incl. the customer-type demonstrations), Check Your Understanding items and the quiz are not copied.
