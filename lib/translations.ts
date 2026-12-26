export type Lang = "km" | "en";

export interface ServiceItem {
  id: "apps" | "mvp" | "architecture" | "pos";
  title: string;
  badge?: string;
  description: string;
  points: string[];
}

export interface SiteCopy {
  nav: {
    product: string;
    services: string;
    about: string;
    contact: string;
    ctaTelegram: string;
  };
  hero: {
    eyebrow: string;
    titleStart: string;
    titleHighlight: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    stats: {
      value: string;
      label: string;
    }[];
  };
  product: {
    eyebrow: string;
    title: string;
    statusBadge: string;
    subtitle: string;
    audienceTag: string;
    platforms: {
      name: string;
      badge: string;
      detail: string;
    }[];
    features: string[];
    primaryCta: string;
    secondaryCta: string;
    mockup: {
      status: string;
      header: string;
      sub: string;
      items: { name: string; qty: string; price: string }[];
      totalLabel: string;
      totalValue: string;
      syncNote: string;
    };
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    targetNote: string;
    items: ServiceItem[];
  };
  about: {
    eyebrow: string;
    title: string;
    role: string;
    paragraphs: string[];
    highlights: string[];
    linkedinCta: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    telegramTitle: string;
    telegramDesc: string;
    telegramCta: string;
    linkedinTitle: string;
    linkedinDesc: string;
    linkedinCta: string;
    note: string;
  };
  footer: {
    tagline: string;
    rights: string;
    builtBy: string;
  };
  a11y: {
    toggleTheme: string;
    toggleLang: string;
    openMenu: string;
    closeMenu: string;
  };
}

export const translations: Record<Lang, SiteCopy> = {
  km: {
    nav: {
      product: "Pocket POS",
      services: "សេវាកម្ម",
      about: "អំពីខ្ញុំ",
      contact: "ទំនាក់ទំនង",
      ctaTelegram: "ទាក់ទង Telegram",
    },
    hero: {
      eyebrow: "ហោប៉ាវ ធូរ · ស្ទូឌីយោផលិតផល និងវិស្វកម្មកម្មវិធី",
      titleStart: "បច្ចេកវិទ្យាងាយស្រួល សម្រាប់",
      titleHighlight: "អាជីវកម្ម និងស្តាតអាប់",
      subtitle:
        "បង្កើតឡើងដោយអ្នកអភិវឌ្ឍន៍ Full-Stack ដែលមានបទពិសោធន៍ជាង ១០ ឆ្នាំ។ យើងផលិតកម្មវិធី Offline-First ដូចជា Pocket POS សម្រាប់អាជីវកម្ម SME កម្ពុជា និងផ្តល់សេវាវិស្វកម្មកម្មវិធីកម្រិតខ្ពស់សម្រាប់ស្តាតអាប់ និងអតិថិជនអន្តរជាតិ។",
      primaryCta: "មើល Pocket POS",
      secondaryCta: "ជជែកតាម Telegram",
      stats: [
        { value: "10+", label: "ឆ្នាំបទពិសោធន៍ Full-Stack" },
        { value: "100%", label: "ដំណើរការ Offline-First" },
        { value: "Web & App", label: "PWA និង Flutter" },
      ],
    },
    product: {
      eyebrow: "ផលិតផលចម្បង",
      title: "Pocket POS",
      statusBadge: "ជិតដាក់ឱ្យប្រើប្រាស់",
      subtitle:
        "ប្រព័ន្ធលក់ទំនិញ (POS) ដែលលឿន សាមញ្ញ និងអាចដំណើរការបាន ១០០% ដោយមិនចាំបាច់មានអ៊ីនធឺណិត។ រចនាឡើងជាពិសេសសម្រាប់ហាងលក់រាយ ហាងកាហ្វេ ភោជនីយដ្ឋាន និងអាជីវកម្មខ្នាតតូច-មធ្យមនៅកម្ពុជា។",
      audienceTag: "សម្រាប់ SME, ហាងលក់រាយ និង F&B នៅកម្ពុជា",
      platforms: [
        {
          name: "Web Version (PWA)",
          badge: "100% Offline",
          detail: "ដំឡើងនិងប្រើប្រាស់បានភ្លាមៗលើ Browser ទោះបីដាច់អ៊ីនធឺណិតក៏នៅតែលក់បានរលូន។",
        },
        {
          name: "Flutter Mobile App",
          badge: "100% Offline",
          detail: "កម្មវិធីទូរស័ព្ទ និងថេប្លេត ដំណើរការលឿន និងរក្សាទុកទិន្នន័យលើឧបករណ៍បាន ១០០%។",
        },
      ],
      features: [
        "ដំណើរការលក់បានទោះបីគ្មានអ៊ីនធឺណិត (Zero Downtime)",
        "ចំណុចប្រទាក់ងាយប្រើ រហ័សសម្រាប់បុគ្គលិកហាង",
        "រៀបចំមុខទំនិញ ការកុម្ម៉ង់ និងវិក្កយបត្របានច្បាស់លាស់",
        "ស័ក្តិសមសម្រាប់ហាងលក់រាយ ហាងកាហ្វេ និងភោជនីយដ្ឋាន",
      ],
      primaryCta: "បើកមើល Pocket POS",
      secondaryCta: "សាកសួរតាម Telegram",
      mockup: {
        status: "Offline Ready · 100%",
        header: "ការកុម្ម៉ង់ថ្មី #042",
        sub: "រក្សាទុកក្នុងម៉ាស៊ីន",
        items: [
          { name: "កាហ្វេទឹកដោះគោទឹកកក", qty: "2x", price: "$4.00" },
          { name: "តែបៃតងទឹកដោះគោ", qty: "1x", price: "$2.25" },
          { name: "នំប៉័ងសាំងវិច", qty: "1x", price: "$2.50" },
        ],
        totalLabel: "សរុប",
        totalValue: "$8.75",
        syncNote: "គ្មានអ៊ីនធឺណិតក៏អាចចេញវិក្កយបត្របានភ្លាមៗ",
      },
    },
    services: {
      eyebrow: "សេវាកម្មវិស្វកម្ម",
      title: "ធ្វើការដោយផ្ទាល់ជាមួយ Senior Developer",
      subtitle:
        "សហការជាមួយស្តាតអាប់ និងអតិថិជនអន្តរជាតិ ដើម្បីកសាងផលិតផលឌីជីថលដែលរឹងមាំ លឿន និងអាចប្រើប្រាស់បានពិតប្រាកដ ដោយគ្មានអន្តរការី។",
      targetNote: "គោលដៅ៖ ស្តាតអាប់ និងអតិថិជនអន្តរជាតិ",
      items: [
        {
          id: "apps",
          title: "Custom Web & Mobile Apps",
          description:
            "បង្កើតកម្មវិធី Web Full-Stack, PWA និងកម្មវិធីទូរស័ព្ទ Flutter ដែលផ្តោតលើល្បឿន និងសមត្ថភាព Offline-First តាមតម្រូវការ។",
          points: ["Full-Stack Web (Next.js / Modern Stack)", "Offline-First PWA", "Flutter Mobile Apps"],
        },
        {
          id: "mvp",
          title: "Technical Consulting & MVP Build",
          description:
            "ប្រែក្លាយគំនិតអាជីវកម្ម ឬស្តាតអាប់របស់អ្នក ទៅជាផលិតផល MVP ដែលអាចដាក់ឱ្យសាកល្បង និងប្រើប្រាស់បានលឿន។",
          points: ["ការរៀបចំផែនការបច្ចេកទេស", "កសាង MVP យ៉ាងរហ័ស", "ការប្រឹក្សាគុណភាពកូដ និងស្ថាបត្យកម្ម"],
        },
        {
          id: "architecture",
          title: "API & System Architecture",
          badge: "តាមតម្រូវការ",
          description:
            "រចនា និងអភិវឌ្ឍ Backend, API, មូលដ្ឋានទិន្នន័យ និងការតភ្ជាប់ប្រព័ន្ធផ្សេងៗ នៅពេលគម្រោងត្រូវការ។",
          points: ["REST / API Design & Integration", "Database Modeling & Performance", "ការដោះស្រាយបញ្ហាប្រព័ន្ធស្មុគស្មាញ"],
        },
        {
          id: "pos",
          title: "POS & Business Automation",
          badge: "ផ្នែកបច្ចេកទេសតែប៉ុណ្ណោះ",
          description:
            "អភិវឌ្ឍប្រព័ន្ធ POS ស្តុក វិក្កយបត្រ និងឧបករណ៍ស្វ័យប្រវត្តិកម្មអាជីវកម្ម ដោយផ្តោតសុទ្ធតែលើផ្នែក Software និងបច្ចេកវិទ្យា។",
          points: ["ប្រព័ន្ធគ្រប់គ្រងលក់ និងស្តុក", "Workflow & Reporting Tools", "ផ្តោតលើ Software (មិនរួមបញ្ចូល Hardware)"],
        },
      ],
    },
    about: {
      eyebrow: "អំពីស្ថាបនិក",
      title: "មុត វាសនា (Muth Veasna)",
      role: "Founder · 10+ Years Full-Stack Developer",
      paragraphs: [
        "ខ្ញុំជាស្ថាបនិក និងជាអ្នកអភិវឌ្ឍន៍តែម្នាក់គត់នៅពីក្រោយ Pocket Ease (ហោប៉ាវ ធូរ)។ ជាមួយនឹងបទពិសោធន៍ជាង ១០ ឆ្នាំលើការអភិវឌ្ឍន៍ប្រព័ន្ធ Full-Stack ខ្ញុំផ្តោតលើការបង្កើតកម្មវិធីដែលសាមញ្ញ ជឿជាក់បាន និងដោះស្រាយបញ្ហាពិតប្រាកដ។",
        "បេសកកម្មរបស់ខ្ញុំគឺជួយអាជីវកម្មក្នុងស្រុកតាមរយៈផលិតផល Offline-First ដូចជា Pocket POS និងសហការជាមួយស្តាតអាប់ ឬអតិថិជនអន្តរជាតិលើគម្រោងបច្ចេកវិទ្យាដែលមានគុណភាពខ្ពស់។",
      ],
      highlights: [
        "បទពិសោធន៍ Full-Stack 10+ ឆ្នាំ",
        "ធ្វើការផ្ទាល់ជាមួយស្ថាបនិក គ្មានក្រុមហ៊ុនអន្តរការី",
        "ផ្តោតលើគុណភាព ល្បឿន និងភាពងាយស្រួលក្នុងការប្រើប្រាស់",
      ],
      linkedinCta: "មើលបទពិសោធន៍លើ LinkedIn",
    },
    contact: {
      eyebrow: "ទំនាក់ទំនង",
      title: "ត្រៀមខ្លួនចាប់ផ្តើមគម្រោង ឬសាកសួរអំពី Pocket POS?",
      subtitle:
        "Telegram គឺជាបណ្តាញទំនាក់ទំនងផ្ទាល់តែមួយគត់របស់ខ្ញុំ ដើម្បីឆ្លើយតបបានលឿន និងច្បាស់លាស់។ អ្នកក៏អាចពិនិត្យមើលប្រវត្តិ និងបទពិសោធន៍ការងាររបស់ខ្ញុំនៅលើ LinkedIn ផងដែរ។",
      telegramTitle: "ទាក់ទងផ្ទាល់តាម Telegram",
      telegramDesc: "@vmuthdev · បណ្តាញទំនាក់ទំនងផ្ទាល់តែមួយគត់",
      telegramCta: "ផ្ញើសារតាម Telegram",
      linkedinTitle: "ពិនិត្យប្រវត្តិ និងបទពិសោធន៍",
      linkedinDesc: "LinkedIn Profile · Muth Veasna",
      linkedinCta: "បើក LinkedIn",
      note: "ឆ្លើយតបជារៀងរាល់ថ្ងៃជាភាសាខ្មែរ និងអង់គ្លេស។",
    },
    footer: {
      tagline: "បង្កើតកម្មវិធី Offline-First និងផ្តល់សេវា Full-Stack ប្រកបដោយទំនុកចិត្ត។",
      rights: "រក្សាសិទ្ធិគ្រប់យ៉ាង។",
      builtBy: "បង្កើតដោយ",
    },
    a11y: {
      toggleTheme: "ប្តូរពណ៌ផ្ទៃ",
      toggleLang: "ប្តូរភាសា",
      openMenu: "បើកម៉ឺនុយ",
      closeMenu: "បិទម៉ឺនុយ",
    },
  },
  en: {
    nav: {
      product: "Pocket POS",
      services: "Services",
      about: "About",
      contact: "Contact",
      ctaTelegram: "Message on Telegram",
    },
    hero: {
      eyebrow: "Pocket Ease (ហោប៉ាវ ធូរ) · Solo Product & Engineering Studio",
      titleStart: "Practical software built for ",
      titleHighlight: "businesses & startups",
      subtitle:
        "Led by a 10+ year full-stack developer. Building 100% offline-first tools like Pocket POS for Cambodian SMEs, and delivering end-to-end engineering services for startups and international clients.",
      primaryCta: "Explore Pocket POS",
      secondaryCta: "Chat on Telegram",
      stats: [
        { value: "10+", label: "Years Full-Stack Experience" },
        { value: "100%", label: "Offline-First Architecture" },
        { value: "Web & App", label: "PWA & Flutter Builds" },
      ],
    },
    product: {
      eyebrow: "Flagship Product",
      title: "Pocket POS",
      statusBadge: "Coming Soon",
      subtitle:
        "A fast, reliable point-of-sale system engineered to run 100% offline — no internet dependency during busy hours. Designed for retail shops, cafés, restaurants, and SMEs across Cambodia.",
      audienceTag: "Built for Cambodian SMEs, Retail & F&B",
      platforms: [
        {
          name: "Web Version (PWA)",
          badge: "100% Offline",
          detail: "Install directly from the browser and keep ringing up sales smoothly even when the internet drops.",
        },
        {
          name: "Flutter Mobile App",
          badge: "100% Offline",
          detail: "Native mobile & tablet experience with fast local storage and full 100% offline operation.",
        },
      ],
      features: [
        "Keep selling with zero internet downtime",
        "Clean, fast interface built for everyday shop staff",
        "Structured catalog, orders, and instant receipts",
        "Tailored for retail, cafés, and F&B operations",
      ],
      primaryCta: "Preview Pocket POS",
      secondaryCta: "Ask on Telegram",
      mockup: {
        status: "Offline Ready · 100%",
        header: "New Order #042",
        sub: "Stored locally on device",
        items: [
          { name: "Iced Milk Coffee", qty: "2x", price: "$4.00" },
          { name: "Matcha Latte", qty: "1x", price: "$2.25" },
          { name: "Club Sandwich", qty: "1x", price: "$2.50" },
        ],
        totalLabel: "Total",
        totalValue: "$8.75",
        syncNote: "Instant checkout works with zero connectivity",
      },
    },
    services: {
      eyebrow: "Engineering Services",
      title: "Work directly with a senior full-stack engineer",
      subtitle:
        "Partnering with startups and international clients to ship clean, dependable web and mobile software — straight from idea to production, with no agency layers.",
      targetNote: "Focus: Startups & International Clients",
      items: [
        {
          id: "apps",
          title: "Custom Web & Mobile Apps",
          description:
            "End-to-end full-stack web apps, installable PWAs, and Flutter mobile apps — built offline-first whenever reliability matters.",
          points: ["Full-Stack Web (Next.js / Modern Stack)", "Offline-First PWAs", "Flutter Mobile Apps"],
        },
        {
          id: "mvp",
          title: "Technical Consulting & MVP Build",
          description:
            "Turn your startup or product idea into a production-ready MVP quickly, with pragmatic architecture decisions from day one.",
          points: ["Technical Scoping & Planning", "Rapid MVP Execution", "Architecture & Code Guidance"],
        },
        {
          id: "architecture",
          title: "API & System Architecture",
          badge: "On Demand",
          description:
            "Scalable backends, clean database schemas, third-party integrations, and performance work whenever the project requires it.",
          points: ["API Design & Integrations", "Database Modeling & Tuning", "System Reliability & Scaling"],
        },
        {
          id: "pos",
          title: "POS & Business Automation",
          badge: "Tech Side Only",
          description:
            "Custom POS, inventory, invoicing, and internal workflow automation — focused strictly on software engineering and technical delivery.",
          points: ["Sales & Inventory Systems", "Workflow & Reporting Tools", "Software-Only (No Hardware Ops)"],
        },
      ],
    },
    about: {
      eyebrow: "About the Founder",
      title: "Muth Veasna (មុត វាសនា)",
      role: "Founder · 10+ Years Full-Stack Developer",
      paragraphs: [
        "I'm the solo founder and engineer behind Pocket Ease (ហោប៉ាវ ធូរ). With over 10 years of full-stack development experience, I focus on building calm, dependable software that solves real-world problems without unnecessary complexity.",
        "My work spans two paths: shipping offline-first products like Pocket POS for Cambodian businesses, and teaming up with startups and international clients who need a senior developer they can rely on directly.",
      ],
      highlights: [
        "10+ years of full-stack product delivery",
        "Direct founder-to-developer communication",
        "Focused on speed, reliability, and simplicity",
      ],
      linkedinCta: "View Profile on LinkedIn",
    },
    contact: {
      eyebrow: "Contact",
      title: "Have a project in mind or want to ask about Pocket POS?",
      subtitle:
        "Telegram is my only direct contact channel for fast, straightforward conversations. You can also review my work history and experience on LinkedIn.",
      telegramTitle: "Direct Message on Telegram",
      telegramDesc: "@vmuthdev · Primary contact channel",
      telegramCta: "Open Telegram",
      linkedinTitle: "Experience & Work History",
      linkedinDesc: "LinkedIn Profile · Muth Veasna",
      linkedinCta: "View LinkedIn",
      note: "Available in both Khmer and English.",
    },
    footer: {
      tagline: "Offline-first software & senior full-stack engineering.",
      rights: "All rights reserved.",
      builtBy: "Built by",
    },
    a11y: {
      toggleTheme: "Toggle color theme",
      toggleLang: "Switch language",
      openMenu: "Open menu",
      closeMenu: "Close menu",
    },
  },
};
