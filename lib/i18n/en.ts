// English copy of the landing page, served at /en. Same shape as ./cs.ts.
import type { Dict } from "./cs";

export const en: Dict = {
  meta: {
    title: "Crewlly – staff scheduling, tips and payroll for hospitality",
    description:
      "Build the shift schedule in minutes, and tips and pay work themselves out. Shifts, duties, tips and payroll in one app for cafés, bars and restaurants.",
    ogTitle: "Crewlly – staff scheduling, tips and payroll",
    ogDescription: "Shifts, duties, tips and payroll for your whole team in one app.",
    ogLocale: "en_US",
  },

  values: {
    trialDays: "14 days",
    setupDays: "24 hours",
    priceFrom: "CZK 990",
  },

  header: {
    nav: [
      { href: "#funkce", label: "Features" },
      { href: "#jak-to-funguje", label: "How it works" },
      { href: "#cena", label: "Pricing" },
      { href: "#faq", label: "FAQ" },
    ],
    brandLabel: "Crewlly, back to top",
    mainNav: "Main navigation",
    mobileNav: "Mobile navigation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    cta: "Try it free",
    languageLabel: "Language",
  },

  hero: {
    titleStart: "Shift schedules in minutes.",
    titleAccent: "Tips and pay calculate themselves",
    lead: "No more schedules in Excel and changes lost in WhatsApp. Shifts, duties, tips and payroll for your whole team in a single app for cafés, bars and restaurants",
    bullets: [
      "Clear duties for every position",
      "Tips split by hours worked, no arguments",
      "We set everything up together with you, no strings attached",
    ],
    cta: "Try it free",
    imageAlt: "Venue overview in the Crewlly app",
  },

  pain: {
    title: "Sound familiar?",
    lead: "Schedules, takings and tips are scattered across chats, spreadsheets and notebooks. Crewlly brings them into one place",
    chips: ["WhatsApp", "Excel", "Notebook", "Scrap paper", "Phone", "SMS"],
    questions: ["Who's on Saturday?", "Where's the rota?", "How much do I get?", "Why is the till off?"],
    venue: "Your venue",
    without: "Without Crewlly",
    with: "With Crewlly",
    withoutLabel:
      "Without Crewlly: schedules, takings and tips are scattered across WhatsApp, Excel, a notebook, scraps of paper, phone calls and SMS",
    withLabel: "With Crewlly: your venue has a single connection to Crewlly, which holds shifts, duties, tips and payroll",
    link: "1 connection",
    modules: ["Shifts", "Duties", "Tips", "Payroll"],
    noteStart: "Everything in one place.",
    noteBold: "Everyone knows what to do",
  },

  features: {
    title: "Everything your team needs, in one place",
    showcase: [
      {
        title: "Shift planning",
        text: "Get the whole week's schedule done in minutes. Your team sees it on their phones right away and gets notified about every change",
        screenTitle: "Shift schedule",
        shot: "Screenshot: weekly shift schedule (mobile)",
      },
      {
        title: "Duties and onboarding by position",
        text: "Set up your own tasks and rules for every position – barista, waiter, cook. Staff always have them in front of them during the shift, and the manager checks what's done. New hires know what to do from day one",
        screenTitle: "Duties",
        shot: "Screenshot: shift duties (mobile)",
      },
      {
        title: "Tips by hours worked",
        text: "Fair and automatic. No counting on scraps of paper and no arguments at the end of the shift",
        screenTitle: "Tips",
        shot: "Screenshot: tip distribution (mobile)",
      },
    ],
    extras: [
      {
        title: "Cash register",
        text: "Set up an informational register for reporting (it doesn't take payments or issue receipts)",
      },
      { title: "Notifications", text: "Your team hears about a new shift or a change right away" },
      { title: "Fines and bonuses", text: "Clear rules that go straight into the payslip" },
      { title: "Payroll", text: "Hours, tips, bonuses and fines all calculated at the end of the month" },
    ],
  },

  benefits: {
    title: "What's in it for you",
    scrollHint: "Keep scrolling",
    items: [
      {
        title: "Owner",
        text: "Your venue's standards are kept even when you're not around. A clear view of staff costs and error-free payroll",
      },
      {
        title: "Manager",
        text: "Shift schedules without phone calls and rewriting. See who works when and what's done on each shift",
      },
      {
        title: "Team",
        text: "Shifts and duties always at hand on their phones. Fair tips, fewer arguments, a better atmosphere",
      },
    ],
  },

  steps: {
    eyebrow: "How it works",
    title: "Getting started is easy",
    cta: "Try it free",
    items: [
      { title: "Get in touch", body: "Leave us your contact details or message us on Telegram or WhatsApp" },
      {
        title: "We set everything up together",
        body: "Within {setupDays} we'll set up your staff, positions and their duties, shifts and tip rules together",
      },
      { title: "Try it for free", body: "You only pay once Crewlly makes sense for you" },
    ],
  },

  pricing: {
    title: "Pricing",
    from: "From",
    perMonth: "per month",
    included: ["All features", "Tailored setup", "Support in Czech", "Regular updates"],
    note: "We'll agree on the exact price based on the size of your venue",
    trial: "First {trialDays} free",
    cta: "Try it free",
  },

  faq: {
    title: "FAQ",
    items: [
      [
        "Does Crewlly replace a POS system?",
        "No. A POS system handles sales, Crewlly handles people: shifts, duties, tips and payroll. It works alongside your POS",
      ],
      [
        "Can I set up duties and rules my own way?",
        "Yes. Each position can have its own tasks and rules, and you can change them at any time. We'll set them up with you during onboarding",
      ],
      [
        "How long does onboarding take?",
        "Just a few hours, as long as you're available, and together we'll tailor the app to your venue and your rules",
      ],
      [
        "Do employees need to install anything?",
        "No, the app runs on the web, so there's nothing to install – everything works in the browser",
      ],
      [
        "How exactly are tips calculated?",
        "Tips can be calculated using different formulas you set up yourself: either by the number of hours worked or split equally across the whole team. With the first option, employees who worked more hours get a proportionally larger share of the total tips",
      ],
      ["Is it suitable for a small venue with just a few employees?", "Yes, Crewlly suits venues of any size"],
      ["What happens after the trial?", "If you'd like to continue, we'll agree on a price. If not, you pay nothing"],
      [
        "Where is the data stored, and what about GDPR?",
        "The application server is hosted by an official cloud provider in the EU, so data protection and the GDPR apply to it in full",
      ],
    ],
  },

  cta: {
    title: "Try Crewlly at your venue",
    lead: "Leave us your contact details. We'll get back to you within 24 hours on business days to arrange a demo – or message us on Telegram",
    telegramLabel: "Message us on Telegram",
  },

  form: {
    errors: {
      name: "Please enter your name",
      venue: "Please enter your venue's name",
      phone: "Please enter a valid phone number",
      email: "Please enter a valid email address",
    },
    success: "Thank you! We'll get back to you within 24 hours on business days",
    failed: "We couldn't send your request. Please try again or email us at",
    name: "Name *",
    venue: "Venue name *",
    phone: "Phone",
    email: "Email *",
    role: "Your role",
    roles: [
      { value: "Majitel", label: "Owner" },
      { value: "Manažer", label: "Manager" },
      { value: "Jiné", label: "Other" },
    ],
    teamSize: "Number of employees",
    teamSizes: [
      { value: "do 10", label: "up to 10" },
      { value: "10–25", label: "10–25" },
      { value: "25–50", label: "25–50" },
      { value: "50+", label: "50+" },
    ],
    marketingOptIn: "I agree to receive marketing emails. I can withdraw my consent at any time.",
    submitting: "Sending…",
    submit: "I want to try it free",
    legalStart:
      "We process your personal data to handle your enquiry and the related communication. For more information, see our",
    legalLink: "Privacy Policy (in Czech)",
    legalEnd: ".",
  },

  footer: {
    ico: "Company ID",
    address: "Registered office",
    email: "Email",
    legalNav: "Legal information",
    privacy: "Privacy Policy (in Czech)",
    cookies: "Cookie Policy (in Czech)",
    cookieSettings: "Cookie settings",
  },

  mobileCta: "Try it free",
};
