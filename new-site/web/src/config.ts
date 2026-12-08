// One place for contact details and shared content. Change here, every page updates.
//
// email: ku3@kohlex.com until the stakeholder agrees a new address
//        (decision of 8 December 2026, see Questioner Asked/Decisions.html).
// phone: the number printed on the live site. The August audit found the live
//        link dials +1 800 830 5517 instead; confirm which is real before demo.
//
// Facts marked "live site" below are taken from kohlex.com pages read on
// 8 December 2026 (how-it-works, faq, about, what, contact). Anything else is
// draft copy for Kohlex to confirm.
export const SITE = {
  name: 'Kohlex',
  url: 'https://kohlex.com',
  email: 'ku3@kohlex.com',
  phoneDisplay: '+1 800 656 1952',
  phoneTel: '+18006561952',
  draft: true, // shows the "draft copy" tag on every page
};

export const LOCATIONS = [
  {
    name: 'Headquarters',
    place: 'Aliso Viejo, California',
    lines: ['65 Enterprise', 'Aliso Viejo, CA 92656', 'USA'],
    note: 'Our US management team. Your first call is with them.',
  },
  {
    name: 'Kohlex India Design Center',
    place: 'Hyderabad, India',
    lines: ['The Platina, Gachibowli', 'Hyderabad, Telangana 500032', 'India'],
    note: 'Where our engineers work, on dedicated workstations.',
  },
];

export type Service = {
  slug: string;
  name: string;
  short: string;
  lede: string;
  deliver: string[];
  examples: string[];
};

// Services changed 8 December 2026: IoT devices replaced by Structural design (user decision).
export const SERVICES: Service[] = [
  {
    slug: 'industrial-design',
    name: 'Industrial design',
    short: 'Form, ergonomics, colour and finish, from sketches to photoreal renders.',
    lede: 'We turn an idea or a hand sketch into a product people want to pick up: the shape, how it feels in the hand, the colours and finishes, and renders good enough to show buyers before anything is tooled.',
    deliver: [
      'Concept sketches and design directions to choose from',
      '3D surface models in SolidWorks',
      'Photoreal renders and animations for pitches and sales',
      'Colour, material and finish specification',
    ],
    examples: ['Consumer audio and headsets', 'Furniture and seating', 'Bicycles and mobility'],
  },
  {
    slug: 'mechanical-engineering',
    name: 'Mechanical engineering',
    short: 'Production-ready CAD, drawings and a bill of materials your manufacturer can quote from.',
    lede: 'We engineer the parts and assemblies inside the product so they can be made, assembled and serviced: tolerances that hold, materials that fit the budget, and drawings a supplier can quote from without phoning you.',
    deliver: [
      'Part and assembly models in SolidWorks',
      'Manufacturing drawings with GD&T',
      'Bill of materials with sensible part numbering',
      'Design changes on your existing products and drawings',
    ],
    examples: ['Enclosures and housings', 'Mounts and brackets', 'Mechanisms and moving assemblies'],
  },
  {
    slug: 'electrical-engineering',
    name: 'Electrical engineering',
    short: 'Schematics, PCB layout and wiring for the electronics inside your product.',
    lede: 'We design the electronics that sit inside the housing: schematics, circuit board layout and the wiring between them, worked out alongside the mechanical design so the board actually fits the box.',
    deliver: [
      'Schematics and component selection',
      'PCB layout ready for fabrication',
      'Wiring diagrams and harness drawings',
      'Electrical and mechanical models checked against each other',
    ],
    examples: ['Charging and power products', 'Control boxes and panels', 'Connected devices'],
  },
  {
    slug: 'structural-design',
    name: 'Structural design',
    short: 'Steel frames, supports and connections, checked by analysis, with fabrication drawings.',
    lede: 'We design the structures that carry the load: frames, supports, platforms and the connections between them. Members are sized and checked by analysis, then detailed into drawings a fabricator can cut, weld and erect from.',
    deliver: [
      'Structural models of frames, supports and platforms',
      'Member sizing and connection checks, with calculations',
      'Fabrication and assembly drawings with weld and bolt details',
      'Drawing packages revised as the design changes',
    ],
    examples: ['Equipment frames and skids', 'Solar mounting structures', 'Industrial platforms and supports'],
  },
];

export const NAV = [
  { href: '/services/', label: 'Services' },
  { href: '/work/', label: 'Work' },
  { href: '/how-it-works/', label: 'How it works' },
  { href: '/about/', label: 'About' },
];

// Live site: how-it-works steps 1-3.
export const STEPS = [
  { title: 'Video call and NDA', text: 'Meet our US management team on a video call. We sign a mutual NDA, then you tell us what you need.' },
  { title: 'Meet your engineers', text: 'We shortlist engineers for your work. You review their CVs and video interviews and choose who joins you.' },
  { title: 'Connect and start', text: 'Our IT team connects your engineers to your systems: VPN, PDM and SolidWorks licences, set up for you.' },
];

// Live site: about page testimonials (quoted as they appear; truncated text completed only where the site shows it).
export const TESTIMONIALS = [
  { quote: 'I came to Kohlex with an idea and they turned it into a reality. Their team works tirelessly to make sure deadlines are met.', name: 'Joshua Lohrman', role: 'Managing Member, Secure Charge Solutions, LLC' },
  { quote: 'Quick and responsive, job well done. Always accommodate extra requests and delivered on time. Great provider!', name: 'National Sales Manager', role: 'Atdec Mounts' },
  { quote: 'I submitted hand-drawn sketches, which were promptly and professionally turned into SolidWorks models. They took my ideas and expanded on them.', name: 'Evan Corstorphine', role: 'President, Portable CIO, Inc' },
];

// Live site: FAQ, rewritten in plain words. Same facts.
export const FAQ = [
  { q: 'Who owns the IP and patents for the work?', a: 'You do. All IP and patents belong to the customer. Our engineers also point out design changes that could help you get patent protection.' },
  { q: 'Are the engineers shared with other customers?', a: 'No. Your engineers work for your company and only your company. Over time they learn how your business works, which is the point.' },
  { q: 'What experience do the engineers have?', a: 'Our engineers are college graduates with 5 to 7 years of experience in their specialty. Draftsmen with 3 to 5 years of experience are available at a lower rate.' },
  { q: 'What hours do they work?', a: 'Whatever hours suit you. Most customers keep some overlap with their US mornings or evenings, so design work carries on around the clock.' },
  { q: 'Who pays for software, computers and the data centre?', a: 'We do. Kohlex covers all software, computer hardware and data-centre costs. There are no recruiting fees, set-up charges or hidden fees.' },
  { q: 'How quickly can we start?', a: 'In most cases we can have you connected through our encrypted data centre within hours of choosing your engineers. You can reach your secure data at any time.' },
  { q: 'How do you keep projects on track?', a: 'We run work in Scrum: short planned sprints, so problems surface early and deadlines stay realistic.' },
  { q: 'What if an engineer is not the right fit?', a: 'Tell us. You are involved in the interviews from the start, and if expectations are not met we will work with you until we find the right match.' },
  { q: 'Can engineers visit us in the US?', a: 'Many of our engineers hold B1 visas and can travel to the US and stay for extended periods.' },
];
