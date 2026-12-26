export type Lang = "km" | "en";

export interface ServiceItem {
  id: "apps" | "mvp" | "architecture" | "pos";
  title: string;
  badge?: string;
  outcome: string;
  description: string;
  bestFor: string;
  ctaLabel: string;
}

export interface DemoMenuItem {
  id: string;
  name: string;
  price: number;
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
    titleLine1: string;
    titleHighlight: string;
    subtitle: string;
    paths: {
      pos: {
        tag: string;
        title: string;
        desc: string;
        action: string;
      };
      hire: {
        tag: string;
        title: string;
        desc: string;
        action: string;
      };
    };
    proofLine: string[];
  };
  product: {
    eyebrow: string;
    statusBadge: string;
    title: string;
    painLine: string;
    solutionLine: string;
    platforms: {
      name: string;
      badge: string;
      detail: string;
    }[];
    features: string[];
    primaryCta: string;
    secondaryCta: string;
    demo: {
      header: string;
      tryHint: string;
      onlineLabel: string;
      offlineLabel: string;
      simulateOfflineBtn: string;
      restoreOnlineBtn: string;
      menuItems: DemoMenuItem[];
      emptyCart: string;
      totalLabel: string;
      checkoutBtn: string;
      successToast: string;
      offlineSavedNote: string;
      clearBtn: string;
    };
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    advantages: {
      title: string;
      desc: string;
    }[];
    items: ServiceItem[];
    bestForPrefix: string;
  };
  about: {
    eyebrow: string;
    title: string;
    role: string;
    quote: string;
    paragraphs: string[];
    stats: {
      value: string;
      label: string;
    }[];
    linkedinCta: string;
    telegramCta: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    telegramTitle: string;
    telegramDesc: string;
    telegramCta: string;
    quickTopicsLabel: string;
    quickTopics: {
      label: string;
      href: "pos" | "hire";
    }[];
    linkedinTitle: string;
    linkedinDesc: string;
    linkedinCta: string;
    note: string;
  };
  mobileBar: {
    pos: string;
    telegram: string;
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
      eyebrow: "Pocket Ease (ហោប៉ាវ ធូរ) · Muth Veasna",
      titleLine1: "បច្ចេកវិទ្យាដែល",
      titleHighlight: "មិនដែលគាំង — ទោះគ្មានអ៊ីនធឺណិត",
      subtitle:
        "ខ្ញុំជួយម្ចាស់អាជីវកម្មកម្ពុជាលក់បានរលូន ១០០% ដោយគ្មានអ៊ីនធឺណិតជាមួយ Pocket POS និងជួយស្តាតអាប់កសាងផលិតផល Web & Mobile លឿនជាងមុន ដោយធ្វើការផ្ទាល់ជាមួយ Developer 10+ ឆ្នាំ។",
      paths: {
        pos: {
          tag: "សម្រាប់ម្ចាស់ហាង · SME & F&B",
          title: "ខ្ញុំចង់ប្រើ Pocket POS",
          desc: "លក់បាន ១០០% ទោះដាច់អ៊ីនធឺណិត។ ដំណើរការលើ Web PWA និង Flutter App។",
          action: "សាកល្បង Pocket POS",
        },
        hire: {
          tag: "សម្រាប់ Startup · អន្តរជាតិ",
          title: "ខ្ញុំចង់ជួលអ្នកធ្វើគម្រោង",
          desc: "MVP, Web/App និងប្រព័ន្ធស្មុគស្មាញ — ធ្វើការផ្ទាល់ គ្មានក្រុមហ៊ុនអន្តរការី។",
          action: "មើលសេវាកម្ម & ជជែកផ្ទាល់",
        },
      },
      proofLine: ["បទពិសោធន៍ 10+ ឆ្នាំ", "Offline-First 100%", "ទំនាក់ទំនងផ្ទាល់តាម Telegram"],
    },
    product: {
      eyebrow: "ផលិតផលចម្បង · សាកល្បងឥឡូវនេះ",
      statusBadge: "ជិតដាក់ឱ្យប្រើប្រាស់",
      title: "Pocket POS",
      painLine: "ពេលអ៊ីនធឺណិតដាច់នៅម៉ោងអតិថិជនច្រើន ប្រព័ន្ធ POS ធម្មតាត្រូវគាំង — ធ្វើឱ្យបាត់បង់ការលក់។",
      solutionLine:
        "Pocket POS ដំណើរការ ១០០% Offline លើឧបករណ៍របស់អ្នក។ គ្មានអ៊ីនធឺណិតក៏នៅតែកុម្ម៉ង់ គិតលុយ និងចេញវិក្កយបត្របានភ្លាមៗ។",
      platforms: [
        {
          name: "Web Version (PWA)",
          badge: "100% Offline",
          detail: "បើកប្រើ និងដំឡើងបានភ្លាមៗលើ Browser — ដាច់ Wi-Fi ក៏នៅតែលក់បាន។",
        },
        {
          name: "Flutter Mobile App",
          badge: "100% Offline",
          detail: "លឿន រលូនលើទូរស័ព្ទ និងថេប្លេត រក្សាទុកទិន្នន័យលើម៉ាស៊ីនផ្ទាល់ ១០០%។",
        },
      ],
      features: [
        "គ្មានការរអាក់រអួលពេលអ៊ីនធឺណិតយឺត ឬដាច់",
        "ចុចលក់រហ័ស បុគ្គលិកថ្មីក៏រៀនប្រើបានក្នុង ៥ នាទី",
        "គ្រប់គ្រងមុខទំនិញ ការកុម្ម៉ង់ និងវិក្កយបត្របានច្បាស់",
        "ស័ក្តិសមសម្រាប់ហាងកាហ្វេ ហាងលក់រាយ និង F&B",
      ],
      primaryCta: "បើកមើល Pocket POS",
      secondaryCta: "សុំ Early Access តាម Telegram",
      demo: {
        header: "សាកល្បងផ្ទាល់ · Interactive Demo",
        tryHint: "សាកចុច «ផ្តាច់អ៊ីនធឺណិត» ហើយកុម្ម៉ង់ទំនិញខាងក្រោម!",
        onlineLabel: "មានអ៊ីនធឺណិត",
        offlineLabel: "គ្មានអ៊ីនធឺណិត (Offline)",
        simulateOfflineBtn: "សាកផ្តាច់អ៊ីនធឺណិត",
        restoreOnlineBtn: "បើកអ៊ីនធឺណិតវិញ",
        menuItems: [
          { id: "coffee", name: "កាហ្វេទឹកដោះគោទឹកកក", price: 2.0 },
          { id: "matcha", name: "តែបៃតងទឹកដោះគោ", price: 2.25 },
          { id: "sandwich", name: "នំប៉័ងសាំងវិច", price: 2.5 },
        ],
        emptyCart: "ចុចលើទំនិញខាងលើដើម្បីសាកកុម្ម៉ង់",
        totalLabel: "សរុប",
        checkoutBtn: "គិតលុយឥឡូវ",
        successToast: "ចេញវិក្កយបត្រជោគជ័យ!",
        offlineSavedNote: "រក្សាទុកក្នុងម៉ាស៊ីនរួចរាល់ — មិនប៉ះពាល់ទោះគ្មានអ៊ីនធឺណិត។",
        clearBtn: "លុប",
      },
    },
    services: {
      eyebrow: "សេវាកម្មសម្រាប់ Startup & អន្តរជាតិ",
      title: "បានលទ្ធផលដូចក្រុមហ៊ុនធំ — ក្នុងល្បឿន Developer ផ្ទាល់",
      subtitle:
        "ឈប់ខាតពេលជាមួយអ្នកគ្រប់គ្រងគម្រោង និងការប្រជុំគ្មានទីបញ្ចប់។ អ្នកជជែក និងធ្វើការផ្ទាល់ជាមួយអ្នកដែលសរសេរកូដ និងដោះស្រាយបញ្ហាឱ្យអ្នក។",
      advantages: [
        {
          title: "គ្មានអន្តរការី",
          desc: "ជជែកផ្ទាល់ជាមួយ Senior Engineer តាំងពីថ្ងៃទី ១ រហូតដល់ដាក់ឱ្យប្រើប្រាស់។",
        },
        {
          title: "ចេញផលិតផលលឿន",
          desc: "ផ្តោតលើលទ្ធផលពិតប្រាកដ កាត់បន្ថយភាពស្មុគស្មាញដែលមិនចាំបាច់។",
        },
        {
          title: "បទពិសោធន៍ 10+ ឆ្នាំ",
          desc: "យល់ច្បាស់ទាំង Frontend, Mobile, Backend និងស្ថាបត្យកម្មប្រព័ន្ធ។",
        },
      ],
      bestForPrefix: "ស័ក្តិសមសម្រាប់៖",
      items: [
        {
          id: "apps",
          title: "Custom Web & Mobile Apps",
          outcome: "ប្រព័ន្ធលឿន រឹងមាំ និង Offline-First",
          description:
            "បង្កើតកម្មវិធី Web Full-Stack, PWA និង Flutter App ដែលអាចប្រើប្រាស់បានរលូនគ្រប់ឧបករណ៍ និងរក្សាទុកទិន្នន័យបានសូម្បីគ្មានអ៊ីនធឺណិត។",
          bestFor: "ផលិតផល SaaS, App អាជីវកម្ម, Web Platform",
          ctaLabel: "ពិភាក្សាគម្រោងនេះ",
        },
        {
          id: "mvp",
          title: "Technical Consulting & MVP Build",
          outcome: "ប្រែក្លាយគំនិតទៅជាផលិតផលពិតបានលឿន",
          description:
            "ជួយរៀបចំផែនការបច្ចេកទេស និងសាងសង់ MVP ដែលស្អាត រឹងមាំ ដើម្បីឱ្យអ្នកអាចសាកល្បងជាមួយអ្នកប្រើប្រាស់ពិតបានឆាប់រហ័ស។",
          bestFor: "Founders ដែលមានគំនិត និងចង់ចាប់ផ្តើមឱ្យលឿន",
          ctaLabel: "សាកសួរអំពី MVP",
        },
        {
          id: "architecture",
          title: "API & System Architecture",
          badge: "តាមតម្រូវការ",
          outcome: "ដោះស្រាយបញ្ហាប្រព័ន្ធស្មុគស្មាញ",
          description:
            "រចនា Backend, API, Database និងការតភ្ជាប់ប្រព័ន្ធផ្សេងៗឱ្យមានល្បឿនលឿន សុវត្ថិភាព និងងាយពង្រីកនៅពេលគម្រោងត្រូវការ។",
          bestFor: "ប្រព័ន្ធដែលត្រូវការដំណើរការលឿន និង Scale",
          ctaLabel: "ពិគ្រោះផ្នែកបច្ចេកទេស",
        },
        {
          id: "pos",
          title: "POS & Business Automation",
          badge: "ផ្នែកបច្ចេកទេសតែប៉ុណ្ណោះ",
          outcome: "កាត់បន្ថយការងារដៃ សន្សំពេលវេលា",
          description:
            "បង្កើតប្រព័ន្ធលក់ ស្តុក វិក្កយបត្រ និងឧបករណ៍គ្រប់គ្រងផ្ទៃក្នុង — ផ្តោតសុទ្ធតែលើផ្នែក Software និងវិស្វកម្ម (មិនរួមបញ្ចូល Hardware)។",
          bestFor: "អាជីវកម្មដែលចង់ប្តូរពី Excel មកប្រព័ន្ធស្វ័យប្រវត្តិ",
          ctaLabel: "ពិភាក្សាតម្រូវការ",
        },
      ],
    },
    about: {
      eyebrow: "អំពីអ្នកនៅពីក្រោយ",
      title: "មុត វាសនា (Muth Veasna)",
      role: "Solo Founder · 10+ Years Full-Stack Developer",
      quote: "«ខ្ញុំមិនបង្កើតកម្មវិធីដែលស្មុគស្មាញទេ — ខ្ញុំបង្កើតកម្មវិធីដែលជួយឱ្យការងារ និងអាជីវកម្មរបស់អ្នកស្រួលជាងមុន។»",
      paragraphs: [
        "Pocket Ease (ហោប៉ាវ ធូរ) គឺជាស្ទូឌីយោឯករាជ្យរបស់ខ្ញុំ។ ក្រោយធ្វើការជា Full-Stack Developer ជាង ១០ ឆ្នាំ ខ្ញុំយកបទពិសោធន៍ទាំងនោះមកកសាងផលិតផល Offline-First ផ្ទាល់ខ្លួន និងជួយស្តាតអាប់ ឬអតិថិជនអន្តរជាតិដោះស្រាយបញ្ហាបច្ចេកវិទ្យាឱ្យបានចំគោលដៅ។",
      ],
      stats: [
        { value: "10+", label: "ឆ្នាំបទពិសោធន៍" },
        { value: "100%", label: "Offline-First Mindset" },
        { value: "1-on-1", label: "ធ្វើការផ្ទាល់" },
      ],
      linkedinCta: "មើលបទពិសោធន៍លើ LinkedIn",
      telegramCta: "ទាក់ទងផ្ទាល់តាម Telegram",
    },
    contact: {
      eyebrow: "ជំហានបន្ទាប់",
      title: "ផ្ញើសារមកខ្ញុំ — ទទួលបានចម្លើយត្រង់ៗ និងរហ័ស",
      subtitle:
        "មិនថាអ្នកចង់សាកល្បង Pocket POS សម្រាប់ហាងរបស់អ្នក ឬមានគំនិតគម្រោងថ្មីដែលត្រូវការ Senior Developer ជួយកសាង — ជជែកផ្ទាល់ជាមួយខ្ញុំតាម Telegram បានភ្លាមៗ។",
      telegramTitle: "ជជែកផ្ទាល់តាម Telegram",
      telegramDesc: "@vmuthdev · ចម្លើយផ្ទាល់ពីខ្ញុំ គ្មាន Bot ឬអន្តរការី",
      telegramCta: "បើក Telegram ផ្ញើសារ",
      quickTopicsLabel: "ឬចុចផ្ញើសាររហ័ស៖",
      quickTopics: [
        { label: "សាកសួរអំពី Pocket POS", href: "pos" },
        { label: "ពិភាក្សាគម្រោង / MVP", href: "hire" },
      ],
      linkedinTitle: "ចង់មើលប្រវត្តិការងារមុនទាក់ទង?",
      linkedinDesc: "ពិនិត្យបទពិសោធន៍ 10+ ឆ្នាំរបស់ខ្ញុំលើ LinkedIn",
      linkedinCta: "មើល LinkedIn Profile",
      note: "គាំទ្រការទំនាក់ទំនងទាំងភាសាខ្មែរ និងអង់គ្លេស។",
    },
    mobileBar: {
      pos: "Pocket POS",
      telegram: "ជជែក Telegram",
    },
    footer: {
      tagline: "ផលិតផល Offline-First និងវិស្វកម្ម Full-Stack ប្រកបដោយទំនុកចិត្ត។",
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
      ctaTelegram: "Chat on Telegram",
    },
    hero: {
      eyebrow: "Pocket Ease (ហោប៉ាវ ធូរ) · Muth Veasna",
      titleLine1: "Software that ",
      titleHighlight: "never quits — even offline",
      subtitle:
        "Helping Cambodian shops keep selling with zero internet downtime through Pocket POS, and helping startups ship reliable web & mobile products straight with a 10+ year senior full-stack engineer.",
      paths: {
        pos: {
          tag: "For Shop Owners · SME & F&B",
          title: "I need Pocket POS",
          desc: "100% offline selling on Web PWA & Flutter. Zero lost orders when Wi-Fi drops.",
          action: "Try Interactive Demo",
        },
        hire: {
          tag: "For Startups · International",
          title: "I want to hire you",
          desc: "MVPs, full-stack apps & architecture — work directly with the builder, no agency layers.",
          action: "See Services & Hire",
        },
      },
      proofLine: ["10+ Years Full-Stack", "100% Offline-First", "Direct Telegram Access"],
    },
    product: {
      eyebrow: "Flagship Product · Try It Live",
      statusBadge: "Coming Soon",
      title: "Pocket POS",
      painLine: "When internet cuts out during rush hour, cloud POS apps freeze — and customers walk away.",
      solutionLine:
        "Pocket POS runs 100% offline right on your device. Ring up orders, total bills, and keep moving with zero connectivity.",
      platforms: [
        {
          name: "Web Version (PWA)",
          badge: "100% Offline",
          detail: "Install straight from your browser and keep selling smoothly even when Wi-Fi drops.",
        },
        {
          name: "Flutter Mobile App",
          badge: "100% Offline",
          detail: "Snappy mobile & tablet app with full local storage and 100% offline operation.",
        },
      ],
      features: [
        "Zero downtime when internet is slow or completely off",
        "Fast, simple checkout new staff learn in 5 minutes",
        "Clear catalog, order flow, and instant totals",
        "Built for Cambodian cafés, retail shops & F&B",
      ],
      primaryCta: "Preview Pocket POS",
      secondaryCta: "Get Early Access on Telegram",
      demo: {
        header: "Interactive Offline Demo",
        tryHint: "Tap “Cut Internet” below, then try ringing up an order!",
        onlineLabel: "Online",
        offlineLabel: "Offline (0% Internet)",
        simulateOfflineBtn: "Cut Internet",
        restoreOnlineBtn: "Restore Wi-Fi",
        menuItems: [
          { id: "coffee", name: "Iced Milk Coffee", price: 2.0 },
          { id: "matcha", name: "Matcha Latte", price: 2.25 },
          { id: "sandwich", name: "Club Sandwich", price: 2.5 },
        ],
        emptyCart: "Tap an item above to start an order",
        totalLabel: "Total",
        checkoutBtn: "Complete Sale",
        successToast: "Receipt saved!",
        offlineSavedNote: "Stored locally on device — zero internet needed.",
        clearBtn: "Clear",
      },
    },
    services: {
      eyebrow: "For Startups & International Clients",
      title: "Senior-level execution — without agency overhead",
      subtitle:
        "Skip project managers and endless handoffs. You talk directly with the engineer designing, building, and shipping your product.",
      advantages: [
        {
          title: "Zero Middlemen",
          desc: "Work 1-on-1 with a senior full-stack developer from scoping to launch.",
        },
        {
          title: "Built to Ship Fast",
          desc: "Pragmatic decisions that cut bloat and get real features into users' hands.",
        },
        {
          title: "10+ Years Experience",
          desc: "Full ownership across web, mobile, APIs, databases, and offline-first UX.",
        },
      ],
      bestForPrefix: "Best for:",
      items: [
        {
          id: "apps",
          title: "Custom Web & Mobile Apps",
          outcome: "Fast, dependable & offline-capable products",
          description:
            "End-to-end full-stack web apps, installable PWAs, and Flutter mobile apps engineered for speed and real-world reliability.",
          bestFor: "SaaS products, business apps, web platforms",
          ctaLabel: "Discuss your app",
        },
        {
          id: "mvp",
          title: "Technical Consulting & MVP Build",
          outcome: "Turn an idea into a working product fast",
          description:
            "Pragmatic architecture planning and rapid MVP execution so you can launch, test with real users, and validate quickly.",
          bestFor: "Founders ready to launch their first version",
          ctaLabel: "Scope an MVP",
        },
        {
          id: "architecture",
          title: "API & System Architecture",
          badge: "On Demand",
          outcome: "Fix bottlenecks & scale cleanly",
          description:
            "Clean backend APIs, database modeling, integrations, and performance tuning whenever your project needs deeper engineering.",
          bestFor: "Teams needing reliable backend foundations",
          ctaLabel: "Talk architecture",
        },
        {
          id: "pos",
          title: "POS & Business Automation",
          badge: "Tech Side Only",
          outcome: "Replace manual work with clean software",
          description:
            "Custom POS, inventory, invoicing, and internal workflow tools — strictly focused on software engineering (no hardware ops).",
          bestFor: "Businesses moving off spreadsheets & manual tracking",
          ctaLabel: "Automate workflows",
        },
      ],
    },
    about: {
      eyebrow: "Behind Pocket Ease",
      title: "Muth Veasna (មុត វាសនា)",
      role: "Solo Founder · 10+ Years Full-Stack Developer",
      quote: "“I don’t build complicated software — I build tools that make work feel effortless.”",
      paragraphs: [
        "Pocket Ease (ហោប៉ាវ ធូរ) is my independent product and engineering studio. After 10+ years building full-stack systems, I’m channeling that craft into offline-first products like Pocket POS and partnering directly with startups and international clients who value reliability and speed.",
      ],
      stats: [
        { value: "10+", label: "Years Shipping" },
        { value: "100%", label: "Offline-First Mindset" },
        { value: "1-on-1", label: "Direct Builder" },
      ],
      linkedinCta: "Review LinkedIn Profile",
      telegramCta: "Message on Telegram",
    },
    contact: {
      eyebrow: "Next Step",
      title: "Send your idea — get a straight, honest answer",
      subtitle:
        "Whether you want early access to Pocket POS for your shop or need a senior engineer to build your next product, Telegram is the fastest way to reach me directly.",
      telegramTitle: "Message me on Telegram",
      telegramDesc: "@vmuthdev · Direct reply from me, no bots or account managers",
      telegramCta: "Open Telegram",
      quickTopicsLabel: "Or jump straight in with:",
      quickTopics: [
        { label: "Ask about Pocket POS", href: "pos" },
        { label: "Discuss a project / MVP", href: "hire" },
      ],
      linkedinTitle: "Want to verify my track record first?",
      linkedinDesc: "Review 10+ years of full-stack experience on LinkedIn",
      linkedinCta: "View LinkedIn",
      note: "Available in both Khmer and English.",
    },
    mobileBar: {
      pos: "Pocket POS",
      telegram: "Telegram",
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
