// English case files. Cases 1-3 transcribed verbatim from the published site (approved wording).
// Cases 4-10: faithful English for the agreed Arabic draft. No invented numbers anywhere.

export const caseFilesEn = [
  {
    id: "governorate",
    no: "01",
    status: "Delivered",
    statusTone: "dark",
    title: "Damascus Governorate — Decree 66 Land Management System",
    summary:
      "I inherited a mission-critical land system with no source code, rediscovered its logic from the database, and migrated it without stopping the city.",
    highlight: "Zero downtime",
    tags: ["Business Analyst", "Reverse Engineering", "Migration", "Government"],
    transform: { before: "A critical land system: no source code, no documentation", after: "A new documented system, migrated with zero downtime" },
    diagram: "migration",
    sections: [
      {
        label: "Problem & Goal",
        heading: "A mission-critical system with no source code",
        blocks: [
          { p: "At the Damascus Governorate, I inherited a mission-critical land management system for Decree 66 — but **we had no source code**. The system was full of bugs and undocumented, and we could not just turn it off, because it was essential for the city's operations." },
          { p: "My goal was to rediscover how the system really worked, rebuild it properly, and move everything to the new system without interrupting the Governorate's work." },
        ],
      },
      {
        label: "My Role",
        heading: "Business Analyst leading the rediscovery and the migration",
        blocks: [
          { p: "I treated the system like an archaeological dig. I spent weeks analyzing the **database schemas, triggers, and stored procedures** to rediscover the business logic, and I interviewed long-term employees to capture the human side of the process." },
        ],
      },
      {
        label: "Discovery & Analysis",
        heading: "Reading the logic out of the database",
        blocks: [
          { li: "I analyzed the database schemas, triggers, and stored procedures to rediscover the business logic hidden in the old system." },
          { li: "I interviewed long-term employees to capture the human side of the process — the rules no document ever recorded." },
        ],
      },
      {
        label: "Solution & Execution",
        heading: "A hard migration, built from scratch",
        blocks: [
          { p: "Once we had the logic, we executed a **Hard Migration**. I managed the build of a completely new system from scratch, while we hot-fixed the old database to keep things running. We migrated the data and the processes step by step." },
        ],
      },
      {
        label: "Impact & Metrics",
        heading: "Zero downtime — and a system the Governorate finally owns",
        blocks: [
          { p: "We migrated everything with **zero downtime**." },
          { p: "In the end, we delivered a **fully documented, stable system** that the Governorate finally owned and controlled." },
        ],
      },
    ],
  },
  {
    id: "wafa",
    no: "02",
    status: "Delivered",
    statusTone: "dark",
    title: "WAFA Telecom — e-Care Portal & Self-Service Kiosk",
    summary:
      "I bridged the business vision and the technical build for a digital transformation — a 100+ page FRS and a 12-step kiosk journey.",
    highlight: "60% less customer service intervention",
    tags: ["Business Analyst", "Digital Transformation", "Telecom", "FRS"],
    transform: { before: "Manual service and an overloaded support team", after: "60% less intervention, onboarding 24/7" },
    diagram: "kiosk",
    sections: [
      {
        label: "Problem & Goal",
        heading: "From business vision to a system that can actually be built",
        blocks: [
          { p: "At WAFA Telecom, I was the bridge between the business vision and the technical build for their digital transformation, on two major fronts: the **e-Care Portal** and the **Self-Service Kiosk**." },
        ],
      },
      {
        label: "My Role",
        heading: "Business Analyst",
        blocks: [
          { p: "For the e-Care Portal, I authored a **100+ page Functional Requirement Specification (FRS)**, covering everything from 2FA security to corporate group management — and I kept it modular and scalable." },
          { p: "For the Kiosk, I mapped a **12-step automated journey** and made sure the hardware — the ID scanner and the biometric reader — talked perfectly to the backend BSS through APIs." },
          { p: "I did not just write requirements. I performed feasibility analysis to make sure what marketing wanted was actually buildable." },
        ],
      },
      {
        label: "Discovery & Analysis",
        heading: "Requirements, feasibility, and the customer journey",
        blocks: [
          { li: "I gathered requirements across the portal's full scope, from 2FA security to corporate group management." },
          { li: "I performed feasibility analysis on what marketing wanted, to make sure it was actually buildable." },
          { li: "I mapped the customer journey for the Kiosk — a 12-step automated journey from arrival to done." },
        ],
      },
      {
        label: "Solution & Execution",
        heading: "One FRS, one journey, one integrated kiosk",
        blocks: [
          { p: "The e-Care Portal was specified in a single **100+ page FRS**, written to stay modular and scalable as the system grows." },
          { p: "The Kiosk became a **12-step automated journey**, with the ID scanner and biometric reader integrated with the backend BSS through APIs." },
        ],
      },
      {
        label: "Impact & Metrics",
        heading: "60% less intervention — and onboarding, 24/7",
        blocks: [
          { p: "The result was a system that **reduced customer service intervention by 60%**." },
          { p: "It also provided a **24/7 onboarding channel** for customers." },
        ],
      },
    ],
  },
  {
    id: "bayvero",
    no: "03",
    status: "In Progress — Internal QA · Beta in 2 Weeks",
    statusTone: "yellow",
    title: "Bayvero — US Car Repair & Oil Change SaaS",
    summary:
      "A DaaS product for managing car maintenance and oil change shops in the United States. I received it at the analysis stage, and I am taking it through functional specifications, development and testing.",
    highlight: "26 → 14 clicks · 90% part-match accuracy",
    tags: ["Business Analyst", "Development", "QA", "DaaS", "Motor Data Provider", "United States"],
    transform: { before: "26 clicks and a flow that did not match real life", after: "14 clicks, 90% part-match accuracy" },
    diagram: "clicks",
    sections: [
      {
        label: "Problem & Goal",
        heading: "A system that could not tell the worker which oil, how much, and for which car",
        blocks: [
          { p: "The company had an MVP built by its own programmers, but it could not determine how to link data from the DaaS provider **Motor** to each specific service. For an oil change, the worker needed the system to tell him: **this oil container, in this quantity, from this brand, for this exact car**." },
          { p: "The flow also had to take **fewer clicks** and fit a reality that varies wildly from shop to shop: **some shops have barely one tablet, while others have computers, a camera in every bay, and a phone in every worker's hand**." },
          { p: "Getting Motor's approval to share the data was a problem of its own. They needed **guarantees of safe and correct use, guarantees against copying**, and clarity on how the data would appear, who it would appear to, how it would be recorded, and how it would be entered into the system." },
          { p: "The company thought they just needed **a tester or a fixer**. But the reality was deeper: **the entire flow did not match real life**, and it left **a lot of use cases unsolved**." },
          { p: "The hardest part was not the normal case — it was **the twisted case**: commissions, taxes, and inventory tracking. Would you really stop a repair because the data says the inventory of this part is finished? Do you really want to track every product? Or is there no rule at all — or can a user **allow negative stock**, so it becomes a question of **permission**? And much more besides. Pricing was the same question: would you really just type cost and price in by hand, or do you need **a pricing matrix**?" },
          { p: "I came into **a market, a trade, data providers, and regulations I did not know**, with a short timeline. My goal was to reposition and re-analyze the system to solve this specific problem, then build the system on top of that analysis." },
        ],
      },
      {
        label: "My Role",
        heading: "Analysis, functional specifications, QA and development",
        blocks: [
          { p: "I discussed and analyzed the work with the business owner. I analyzed the programmers' MVP and the interfaces that expressed the owner's need, extracted the flow, features, rules, and data providers, built story mapping and a new storyboard, defined use cases and stories, ran UAT and **reverse UAT**, and I am now doing the internal testing and QA. I built the product on top of that analysis as well, with Claude Code and Antigravity." },
        ],
      },
      {
        label: "Discovery & Analysis",
        heading: "Building the business from zero knowledge — by reverse engineering it",
        blocks: [
          { li: "I started by analyzing and discussing with the business owner, then I analyzed the MVP and its interfaces to understand the need they expressed." },
          { li: "I extracted the flow, features, rules, and data providers, and laid them out clearly and simply as story mapping on the board." },
          { li: "I surfaced the edge cases the MVP had left unsolved — **commissions, taxes, and inventory tracking**: what happens when the data says a part is out of stock, whether every product should be tracked, and whether a user can allow negative stock under permission. Pricing needed the same treatment: **a pricing matrix**, not just manually entered cost and price." },
          { li: "I built a new storyboard from one principle: **I don't know the business**." },
          { li: "I identified the leading apps for maintenance, the leading apps for oil, and the apps that held the features the owner needed. I cross-referenced them by feature and picked the best for repair, the best for oil, and the best one with special features similar to ours." },
          { li: "I compared them on engineering grounds — flexibility and customizability — and chose one as the main reference. I defined a map to merge the two products without destroying the chosen product's philosophy or its rules." },
          { li: "I bought a **monthly subscription as if I owned a maintenance shop**." },
          { li: "I defined every use case — forward and backward, general and specific — and every story. There were **hundreds**, most with unknown output, because this was reverse engineering. Each one went through UAT, but **reverse UAT**: the output of the subscribed program is what defines the correct result." },
        ],
      },
      {
        label: "Solution & Execution",
        heading: "Real data, one flow, every kind of shop",
        blocks: [
          { p: "I made a video covering every condition Motor required, and we secured the **contract for real data from Motor**." },
          { p: "I handled the diversity of shops **without breaking Motor's conditions**." },
          { p: "I analyzed other programs to reach the most suitable solutions, despite having no prior experience in this field." },
          { p: "I built the product on that analysis with Claude Code and Antigravity: the analysis decided what the system does, the build made it real." },
        ],
      },
      {
        label: "Impact & Metrics",
        heading: "Fewer clicks, the right part, on schedule",
        blocks: [
          { p: "The service flow went from **26 clicks to 14**." },
          { p: "Part-match accuracy reached **90%** — some cars and part brands are not yet subscribed in the data." },
          { p: "Timeline: 3 weeks of analysis and repositioning, 2 weeks for the MVP to reach the shops, 2 weeks of beta testing, then production — **7 weeks in total**." },
          { p: "Status: **in progress — internal testing and QA now, beta in 2 weeks**." },
        ],
      },
    ],
  },
  {
    id: "backup-pos",
    no: "04",
    status: "Working MVP",
    statusTone: "dark",
    title: "Backup POS — an offline safety net for point of sale",
    summary:
      "A phone app that keeps selling while the cash register system is down, and syncs every sale back the moment it returns.",
    highlight: "Selling never stops",
    tags: ["Founder & Developer", "Flutter", "Offline-First", "Retail"],
    image: "images/backup_pos_showcase.png",
    link: "https://github.com/Asad-allah/Backup_POS",
    transform: { before: "A POS outage means lost sales with no record", after: "Uninterrupted offline selling, synced back automatically" },
    diagram: "sync",
    sections: [
      {
        label: "Problem & Goal",
        heading: "Half an hour down = sales gone with no record",
        blocks: [
          { p: "Two supermarkets were losing sales every time the cash register system went down or froze. The goal: keep selling through the outage, with data returning to the system afterwards — nothing lost." },
        ],
      },
      {
        label: "My Role",
        heading: "Founder and developer — from idea to daily use",
        blocks: [{ p: "I built the MVP as a phone app, and kept developing it alongside real daily use." }],
      },
      {
        label: "Discovery & Analysis",
        heading: "From an outage fix to a full daily system",
        blocks: [
          { li: "The core: record sales while the system is down and return them to it the moment it is back." },
          { li: "With real use it grew: debt management, WhatsApp messages to customers, and expiry-date tracking." },
        ],
      },
      {
        label: "Solution & Execution",
        heading: "An app that replaced the desktop register",
        blocks: [
          { p: "The app ended up used **instead of the local desktop POS** for its ease — and it has been running from that day until today." },
        ],
      },
      {
        label: "Impact & Metrics",
        heading: "Running at two supermarkets, to this day",
        blocks: [
          { p: "Sales during an outage are **recorded and synced back** instead of disappearing." },
          { p: "Two supermarkets rely on it — and have since the day it launched." },
        ],
      },
    ],
  },
  {
    id: "vocabmaster",
    no: "05",
    status: "MVP",
    statusTone: "dark",
    title: "VocabMaster — an AI language-learning platform",
    summary:
      "A language-learning platform with spaced repetition and live video classrooms — built with AI agents.",
    highlight: "A full MVP in 5 months, built with AI agents",
    tags: ["Founder & Developer", "LangGraph", "Django", "React", "Flutter"],
    image: "images/vocab_showcase.webp",
    link: "https://github.com/Asad-allah/vocab-web",
    transform: { before: "An idea for a language platform", after: "A complete MVP built by a five-agent AI team" },
    sections: [
      {
        label: "Problem & Goal",
        heading: "An AI platform for language learning",
        blocks: [
          { p: "The goal: a language-learning platform that combines **spaced repetition** with **live video classrooms** — built end to end with AI agents." },
        ],
      },
      {
        label: "My Role",
        heading: "Founder and developer",
        blocks: [
          { p: "I built the platform from concept to delivery, directing **AI agents built with LangGraph** as the build team." },
        ],
      },
      {
        label: "Discovery & Analysis",
        heading: "A platform built by agents",
        blocks: [
          { li: "Five months of work on a complete MVP." },
          { li: "AI agents built with LangGraph as part of the build." },
          { li: "The stack: Django, React, Flutter, and LangGraph." },
        ],
      },
      {
        label: "Solution & Execution",
        heading: "Spaced repetition and live classrooms",
        blocks: [
          { p: "An AI language-learning platform with spaced repetition and live video classrooms — scoped and built end to end." },
        ],
      },
      {
        label: "Impact & Metrics",
        heading: "Proof that AI agents deliver",
        blocks: [
          { p: "Five months produced a **complete MVP** — built with a team of AI agents, directed by one person." },
        ],
      },
    ],
  },
  {
    id: "sheikh",
    no: "06",
    status: "MVP in development",
    statusTone: "yellow",
    title: "Sheikh Al Jabal — e-commerce and point of sale",
    summary:
      "A market model with no ready-made solution — an e-commerce store and a POS in the same system.",
    highlight: "E-commerce + POS in one system",
    tags: ["Founder & Developer", "Flutter", "Supabase", "Retail"],
    image: "images/tstore_showcase.png",
    transform: { before: "A market model no ready-made product covers", after: "A tailored retail suite, MVP in development" },
    sections: [
      {
        label: "Problem & Goal",
        heading: "A new model with no ready-made solution",
        blocks: [
          { p: "A new model in the market, and no ready-made solution covers all of its needs: an **e-commerce store and point of sale in the same system**." },
        ],
      },
      {
        label: "My Role",
        heading: "Founder and developer",
        blocks: [{ p: "Four months of MVP development." }],
      },
      {
        label: "Discovery & Analysis",
        heading: "A complete retail suite",
        blocks: [
          { li: "An offline-capable POS for store staff." },
          { li: "A real-time admin dashboard." },
          { li: "A customer app with semantic product search." },
          { li: "The stack: Flutter and Supabase." },
        ],
      },
      {
        label: "Solution & Execution",
        heading: "A tailored retail operations suite",
        blocks: [
          { p: "A complete suite for retail operations: an offline POS for staff, a real-time admin dashboard, and a customer app with semantic product search." },
        ],
      },
      {
        label: "Impact & Metrics",
        heading: "In development",
        blocks: [{ p: "The MVP is **not finished yet** — four months of work so far." }],
      },
    ],
  },
  {
    id: "clinics",
    no: "07",
    status: "MVP — one clinic on board",
    statusTone: "dark",
    title: "Multi-tenant clinic management SaaS",
    summary:
      "A multi-clinic SaaS for management and bookings — one clinic actually runs its appointments on it.",
    highlight: "A clinic relies on it today",
    tags: ["Founder & Developer", "Multi-tenant SaaS", "Bookings", "Healthcare"],
    transform: { before: "Clinic bookings run manually", after: "A clinic running its appointments on the system" },
    sections: [
      {
        label: "Problem & Goal",
        heading: "Clinic management and bookings, one system",
        blocks: [
          { p: "The goal: a **multi-tenant SaaS** for clinic management and appointment booking — one system serving many clinics." },
        ],
      },
      {
        label: "My Role",
        heading: "Founder and developer",
        blocks: [{ p: "I built the MVP as a multi-tenant system." }],
      },
      {
        label: "Discovery & Analysis",
        heading: "Clinic management and bookings",
        blocks: [
          { li: "A multi-tenant architecture serving several clinics from one system." },
          { li: "A bookings module already in real use." },
        ],
      },
      {
        label: "Solution & Execution",
        heading: "A working MVP",
        blocks: [{ p: "An MVP for clinic management and bookings — still growing." }],
      },
      {
        label: "Impact & Metrics",
        heading: "One clinic relies on it",
        blocks: [
          { p: "**One clinic currently relies on the system** — for its appointment booking." },
        ],
      },
    ],
  },
  {
    id: "divpos-rescue",
    no: "08",
    status: "Delivered",
    statusTone: "dark",
    title: "Rescuing a restaurant POS from chaos",
    summary:
      "A two-year-old system with no documentation and no testing — re-analyzed from zero: story map, SRS, and testing.",
    highlight: "From chaos to a deliverable system",
    tags: ["Business Analyst", "Story Mapping", "SRS", "QA"],
    transform: { before: "Two years of undocumented, untested work", after: "Story map, SRS, and a tested system" },
    sections: [
      {
        label: "Problem & Goal",
        heading: "Two years of development with no analysis",
        blocks: [
          { p: "A restaurant POS system, two years into development: undocumented, untested, and built up with no analysis. (A software company — unnamed.)" },
        ],
      },
      {
        label: "My Role",
        heading: "Business Analyst",
        blocks: [{ p: "My mission: bring the system back to a deliverable track." }],
      },
      {
        label: "Discovery & Analysis",
        heading: "Re-analysis from zero",
        blocks: [
          { li: "A complete re-analysis of the system." },
          { li: "A story map built from scratch." },
          { li: "A full SRS written." },
        ],
      },
      {
        label: "Solution & Execution",
        heading: "Systematic testing",
        blocks: [{ p: "Systematic testing of the system after documenting it." }],
      },
      {
        label: "Impact & Metrics",
        heading: "Back on a deliverable track",
        blocks: [
          { p: "Two years of scattered work became a **documented, tested system** the team could actually ship from." },
        ],
      },
    ],
  },
  {
    id: "marketing",
    no: "09",
    status: "Delivered",
    statusTone: "dark",
    title: "Leading digital marketing for three businesses",
    summary:
      "Leading 3 designers and an account manager to grow the online presence of three businesses, with AI agents and automation.",
    highlight: "3 businesses, one AI-powered team",
    tags: ["Marketing Lead", "AI Agents", "Automation", "Team Leadership"],
    transform: { before: "A weak online presence", after: "Three businesses growing online, led with AI automation" },
    sections: [
      {
        label: "Problem & Goal",
        heading: "A weak online presence",
        blocks: [{ p: "Three businesses needed a stronger online presence. (Unnamed.)" }],
      },
      {
        label: "My Role",
        heading: "Marketing lead",
        blocks: [
          { p: "After studying marketing, I led the team and the tools." },
        ],
      },
      {
        label: "Discovery & Analysis",
        heading: "A team and automation",
        blocks: [
          { li: "Led 3 designers and an account manager." },
          { li: "Used AI agents and workflow automation." },
        ],
      },
      {
        label: "Solution & Execution",
        heading: "Presence run by an AI-powered team",
        blocks: [
          { p: "Day-to-day online presence managed through AI agents and flow automation, with the team directed by me." },
        ],
      },
      {
        label: "Impact & Metrics",
        heading: "Three businesses, stronger online",
        blocks: [
          { p: "The online presence of **three businesses** grew under one led team." },
        ],
      },
    ],
  },
  {
    id: "neonradar",
    no: "10",
    status: "Open-source contribution",
    statusTone: "dark",
    title: "NeonRadar — a graph investigation platform against money laundering",
    summary:
      "An open-source graph investigation platform for anti-money-laundering work — contributed during my training at Robotat Technologies.",
    highlight: "Open source, v1 team",
    tags: ["Contributor", "Neo4j", "Python", "Open Source"],
    image: "images/neonradar_showcase.png",
    link: "https://github.com/Robotat-Technologies/neon-radar",
    transform: { before: "AML investigation across scattered public registers", after: "Ownership graphs and explainable pattern detection" },
    sections: [
      {
        label: "Problem & Goal",
        heading: "Anti-money-laundering investigation needs graph tooling",
        blocks: [
          { p: "An open-source graph investigation platform for **anti-money-laundering** work, built on Neo4j." },
        ],
      },
      {
        label: "My Role",
        heading: "Contributor, v1 team",
        blocks: [
          { p: "A member of the first-release team, contributing during my training at **Robotat Technologies**." },
        ],
      },
      {
        label: "Discovery & Analysis",
        heading: "From public registers to patterns",
        blocks: [
          { li: "Ownership graphs built from public registers." },
          { li: "Pattern detection for documented laundering typologies." },
          { li: "An explorer UI with explainable alerts." },
        ],
      },
      {
        label: "Solution & Execution",
        heading: "Open source, in the open",
        blocks: [{ p: "The platform is public and open source — the code is on GitHub." }],
      },
      {
        label: "Impact & Metrics",
        heading: "A first release, contributed",
        blocks: [{ p: "Contribution to the **first release** of a working investigation platform." }],
      },
    ],
  },
  {
    id: "education",
    no: "11",
    status: "In development",
    statusTone: "yellow",
    title: "A Syrian education platform — in development",
    summary:
      "An education platform for the Syrian market, still being built. My part: analysis, functional design and testing.",
    highlight: "Analysis, functional design, testing",
    tags: ["Business Analyst", "Functional Design", "QA", "Education", "Syria"],
    transform: { before: "An idea for a Syrian education platform", after: "A functional design, and a build tested against it" },
    sections: [
      {
        label: "Problem & Goal",
        heading: "An education platform for the Syrian market, from the ground up",
        blocks: [
          { p: "The platform is being built for the Syrian market and is not live yet. I am on it as the analyst: the functional design comes first, and the build is tested against that design." },
        ],
      },
      {
        label: "My Role",
        heading: "Business analysis, functional design and testing",
        blocks: [
          { p: "I set out what the platform has to do, turn it into a functional design the developers can build from, and test the result against it." },
        ],
      },
      {
        label: "Status",
        heading: "In development",
        blocks: [
          { p: "Still in development. The problem, the scope and what changed will be written here once the first release is out." },
        ],
      },
    ],
  },
];
