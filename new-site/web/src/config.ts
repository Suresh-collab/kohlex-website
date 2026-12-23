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
    mapQuery: '65 Enterprise, Aliso Viejo, CA 92656, USA',
  },
  {
    name: 'Kohlex India Design Center',
    place: 'Hyderabad, India',
    lines: ['The Platina, Gachibowli', 'Hyderabad, Telangana 500032', 'India'],
    note: 'Where our engineers work, on dedicated workstations.',
    mapQuery: 'The Platina, Gachibowli, Hyderabad, Telangana 500032, India',
  },
];

export type Service = {
  slug: string;
  name: string;
  short: string;
  lede: string;
  tagline?: string;
  body?: string[];
  deliver: string[];
  examples: string[];
  drawing?: { img: string; alt: string; caption: string; width: number; height: number };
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
    short: 'Models, routing, analysis and manufacturing drawings, for products and for large industrial equipment.',
    lede: 'We engineer the parts and assemblies that have to be made, assembled and serviced: from a consumer product to a complete paint booth or furnace system. When something on your equipment keeps causing trouble, we work out a concept that fixes it and model it in 3D before anyone commits to detail design. We model from your approval drawings or reverse engineer what already exists, route the pipes and hoses, check the design by analysis and hand over drawings your shop can build from, in your own drawing standards.',
    deliver: [
      'Concepts that fix a known pain point, modelled in 3D so you can review them before detail design',
      'Part and assembly models in SolidWorks, Onshape or Inventor, and 2D work in AutoCAD',
      'Reverse engineering of existing equipment into 3D models',
      'Routing of pipes, hoses and ducts through the assembly',
      'Static analysis to confirm the design meets your requirements',
      'Manufacturing drawings with GD&T, built from your own library and standards',
      'Bill of materials with sensible part numbering',
      'Design changes on your existing products and drawings',
    ],
    examples: [
      'Industrial furnaces and thermal processing systems',
      'Lifting and material handling equipment',
      'Paint booths and curing ovens',
      'HVAC units',
      'Enclosures, mounts and brackets',
    ],
    drawing: {
      img: 'drawing-round-housing-bottom.webp', width: 2805, height: 1815,
      alt: 'Manufacturing drawing of a round plastic housing bottom: plan view, sections B-B to G-G, detail A and a 3D view, dimensioned to ASME Y14.5',
      caption: 'A part drawing from our engineers: plan view, six sections, a detail and a 3D view, dimensioned to ASME Y14.5 with ISO 2768 general tolerances.',
    },
  },
  // Added 8 December 2026 from the user's description of fluid power work.
  {
    slug: 'hydraulic-pneumatic-systems',
    name: 'Hydraulic and pneumatic systems',
    short: 'We reverse engineer the circuit you have, draw it as a schematic, then improve it: fewer valves, safer holding, manual valves replaced by solenoid or hydraulic ones.',
    lede: 'A lot of equipment runs on air and oil circuits that nobody has drawn for years. We work from the machine, its old drawings and its service history to draw the schematic as it is today. Then we look for what can be simpler or safer, and draw the circuit as it should be: manual valves replaced by solenoid or hydraulic valves where that pays, and the components chosen to match.',
    deliver: [
      'As-is hydraulic and pneumatic schematics, reverse engineered from the equipment and its history',
      'A review of the circuit: what is redundant, what wears out, where a load is not held safely',
      'A to-be schematic with every change marked against the as-is',
      'Manual valves upgraded to solenoid, pilot-operated or hydraulic valves',
      'Component selection: valves, cylinders, check valves and manifolds',
      'Piping and hoses routed through the 3D model in SolidWorks',
    ],
    examples: [
      'Furnace doors, clamps and basket hoists',
      'Lifting and handling equipment',
      'Process machinery and skid-mounted systems',
    ],
  },
  {
    slug: 'electrical-engineering',
    name: 'Electrical engineering',
    short: 'Schematics, PCB layout and wiring for the electronics inside your product.',
    lede: 'We design the electronics that sit inside the housing: schematics, circuit board layout and the wiring between them, worked out alongside the mechanical design so the board actually fits the box.',
    deliver: [
      'Schematics and component selection',
      'Schematic updates when a customer asks for a change to an existing unit',
      'PCB layout ready for fabrication',
      'Wiring diagrams and harness drawings',
      'Electrical and mechanical models checked against each other',
    ],
    examples: ['HVAC equipment', 'Charging and power products', 'Control boxes and panels', 'Connected devices'],
  },
  {
    slug: 'structural-design',
    name: 'Structural design',
    short: 'Steel poles, towers and frames: analysis, specification, 3D models and a manufacturing drawing for every structure.',
    // Lede, tagline and body replaced 15 December 2026 with the user's own text.
    lede: 'Our Structural Design Engineering team specializes in the analysis, design, and optimization of steel utility structures for Transmission, Distribution, and Substation applications. We deliver safe, reliable, code-compliant, high-quality, and cost-effective solutions that meet customer requirements while maximizing structural efficiency.',
    tagline: 'Engineering Excellence for Transmission, Distribution, and Substation Infrastructure.',
    body: [
      'Our capabilities include project specification review, load analysis, structural modelling using PLS-POLE, design optimization, connection and weld design, engineering calculations, weight estimation, and design report preparation. We also provide QA/QC engineering reviews of design packages, fabrication drawings, installation drawings, connection details, and Bills of Materials (BOMs) to ensure compliance with project requirements, industry standards, and design intent.',
      'We design a wide range of utility structures, including Transmission and Distribution Poles, Steel Monopoles (with and without arms), Switch Poles, Riser Poles, H-Frames, A-Frames, Multi-Bay H-Frame and A-Frame Structures, Joint-Use Poles, Substation Structures, and Substation Switch Frames. Our custom utility structure designs, ranging up to 500 kV, are developed in accordance with ASCE/SEI 48-19, ASCE/SEI 7, and IEEE/NESC C2 standards. Additionally, our Wood Pole Equivalent (WPE) designs, ranging from Class C1-C3 and Class H1-H12, are engineered in compliance with ANSI and RUS 1724E-214 specifications.',
      'Our key strength lies in combining technical expertise, rigorous quality control, and on-time project delivery to provide simple, practical, and innovative solutions to complex engineering challenges. By maintaining a strong focus on safety, constructability, reliability, and performance, we consistently deliver high-quality engineering solutions that exceed customer expectations and contribute to successful project execution.',
    ],
    deliver: [
      'Project specification review and load analysis',
      'Structural modelling in PLS-POLE and design optimization',
      'Connection and weld design, with engineering calculations',
      'Weight estimates and a design report for every structure',
      'QA/QC reviews of design packages, fabrication and installation drawings, connection details and BOMs',
      'Designs up to 500 kV to ASCE/SEI 48-19, ASCE/SEI 7 and IEEE/NESC C2',
    ],
    examples: [
      'Transmission and distribution poles',
      'Steel monopoles, with and without arms',
      'Switch poles, riser poles and joint-use poles',
      'H-frames, A-frames and multi-bay structures',
      'Substation structures and switch frames',
      'Wood Pole Equivalent (WPE) poles, Class C1-C3 and H1-H12, to ANSI and RUS 1724E-214',
    ],
  },
];

export type CaseStudy = {
  id: string;
  title: string;
  short: string; // card and strip caption
  thumb?: string; // image for cards and strips when it differs from img
  customer: string; // described by sector only: customer names are never shown
  services: string[]; // service slugs
  img: string;
  alt: string;
  contain?: boolean; // product shot on white: show whole, don't crop
  problem: string;
  did: string[];
  outcome: string;
  gallery?: { img: string; caption: string; alt: string }[]; // extra views, shown under the case
  // Before/after pair shown as a drag slider; both images must share framing (checked 8 Dec 2026).
  compare?: { before: string; after: string; beforeLabel: string; afterLabel: string; caption: string; beforeAlt: string; afterAlt: string };
};

// Case studies added 8 December 2026 from projects the user described.
// Customers are never named. Images are the customers' own photos with logos
// removed; get each customer's permission before launch.
//
// The first three (added 8 December 2026) come from the files in
// "Customer and Project Data". Images are cropped so that no logo, title
// block, part number, file path or phone number is visible, and are saved
// under generic filenames. Never put a customer or project name in this file.
export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'furnace-pneumatics',
    title: 'A furnace’s pneumatic circuit, reverse engineered and simplified',
    short: 'Furnace pneumatics, routed in 3D',
    customer: 'A US maker of industrial furnaces and thermal processing systems',
    services: ['hydraulic-pneumatic-systems', 'mechanical-engineering'],
    img: 'fluid-piping-3d.jpg',
    contain: true,
    alt: '3D model of the pneumatic piping for a furnace, with main air headers in blue and branch lines to each cylinder',
    problem: 'The furnace’s basket hoist, doors and door clamps all run on compressed air: eleven cylinders fed from one manifold. There was no current schematic, and the basket cylinder was held in place by two mechanical rod locks, each with its own valve.',
    did: [
      'Traced the air system on the equipment and its history into an as-is schematic',
      'Reviewed the circuit for what could go and drew the to-be schematic',
      'Replaced the two rod locks and their valves with a load-holding valve on the basket cylinder',
      'Routed the piping through the 3D model of the furnace',
    ],
    outcome: 'The main manifold goes from six valves to four, there are no rod locks to wear out, and the customer has a schematic that matches the machine.',
    compare: {
      before: 'fluid-schematic-as-is.jpg', after: 'fluid-schematic-to-be.jpg', beforeLabel: 'As-is', afterLabel: 'To-be',
      caption: 'Drag to compare: the two rod locks and their valves give way to one load-holding valve on the basket cylinder',
      beforeAlt: 'As-is pneumatic schematic with six manifold valves, two of them driving rod locks on the basket cylinder',
      afterAlt: 'To-be pneumatic schematic with four manifold valves and a load-holding valve block on the basket cylinder',
    },
    gallery: [
      { img: 'fluid-schematic-as-is.jpg', caption: 'As-is schematic, drawn from the equipment', alt: 'As-is pneumatic schematic with six manifold valves, two of them driving rod locks on the basket cylinder' },
      { img: 'fluid-schematic-to-be.jpg', caption: 'To-be schematic: rod locks gone, four manifold valves', alt: 'To-be pneumatic schematic with four manifold valves and a load-holding valve block on the basket cylinder' },
      { img: 'fluid-piping-3d.jpg', caption: 'Air piping routed in 3D', alt: '3D model of the pneumatic piping for the furnace' },
    ],
  },
  {
    id: 'furnace-airflow',
    title: 'Fixing the hot-air flow inside a gas-fired furnace',
    short: 'Furnace air-flow concept',
    thumb: 'furnace-airflow-concept.jpg',
    customer: 'A US maker of industrial furnaces and thermal processing systems',
    services: ['mechanical-engineering'],
    img: 'furnace-model-3d.jpg',
    alt: 'Blue 3D model of a furnace with access ladders, door panels and exhaust stacks',
    problem: 'Hot air from the blowers was meant to pass through the basket and return under the fire tubes. Some of it was taking a short cut back along the gap between the wall and the refractory, so cold air was returning to the blower inlet.',
    did: [
      'Modelled the furnace in SolidWorks and mapped both air paths in 3D',
      'Proposed walls at the front and rear ends to close the short cut',
      'Found the new walls clashed with the inside of the refractory, and resolved it by lengthening the shell and refractory 2 inches at each end',
      'Extended the walls all the way down, the way the ductwork runs',
      'Took the concept to the customer for review with the model, before any detail design',
    ],
    outcome: 'The customer reviewed a worked-out fix, clash already resolved, instead of finding the interference on the shop floor.',
    compare: {
      before: 'furnace-airflow-as-is.jpg', after: 'furnace-airflow-concept.jpg', beforeLabel: 'Today', afterLabel: 'Concept',
      caption: 'Drag to compare: the cold-air short cut today, and the end walls that close it',
      beforeAlt: 'See-through 3D model of a furnace with arrows showing hot air leaving the blowers and cooler air returning by two paths',
      afterAlt: 'The same furnace with new end walls and the width and length dimensions marked',
    },
    gallery: [
      { img: 'furnace-airflow-as-is.jpg', caption: 'Today: two return paths, one of them bringing cold air back', alt: 'Furnace model with arrows showing the two return air paths' },
      { img: 'furnace-airflow-concept.jpg', caption: 'Concept: end walls added, shell lengthened to clear the refractory', alt: 'Furnace model with new end walls and the width and length dimensions marked' },
      { img: 'furnace-model-3d.jpg', caption: 'The furnace modelled in SolidWorks', alt: 'Blue 3D model of a furnace with access ladders, door panels and exhaust stacks' },
    ],
  },
  {
    id: 'lift-beam-concept',
    title: 'A lift beam with adjustable fingers, from concept to drawing package',
    short: 'Lift beam with adjustable fingers',
    customer: 'A US maker of cranes and material handling equipment',
    services: ['mechanical-engineering'],
    img: 'lift-beam-trolley.jpg',
    contain: true,
    alt: 'Exploded line drawing of a lift-beam trolley: wheel carriage, clamp, vertical tube and a finger plate with rack and pinion',
    problem: 'The customer needed a lift beam for one of its own customers: a beam of more than 24 feet that picks up long loads on fingers, with the finger spacing set to suit the load.',
    did: [
      'Worked through three concepts and took the third forward',
      'Designed trolleys that run along the beam, with the fingers set by a rack and pinion driven from a hand wheel through a hex shaft',
      'Picked off-the-shelf parts and called them out by catalogue number, so the design could be priced and ordered',
      'Issued a 14-sheet concept package, then a 26-sheet preliminary drawing package with bills of materials',
      'Revised the package against the customer’s markups',
    ],
    outcome: 'The customer could review the design part by part and price it before committing to detail design.',
    gallery: [
      { img: 'lift-beam-overall.jpg', caption: 'The complete beam: plan, side and end views', alt: 'Line drawing of the whole lift beam in plan, elevation and isometric views' },
      { img: 'lift-beam-trolley.jpg', caption: 'Trolley, exploded', alt: 'Exploded drawing of one trolley' },
      { img: 'lift-beam-fingers.jpg', caption: 'Rack and pinion finger adjustment, exploded', alt: 'Exploded drawing of the finger plate, rack, pinions, rail and fingers' },
    ],
  },
  {
    id: 'thermal-processing',
    title: 'Furnace systems rebuilt as 3D models',
    short: 'Thermal processing system',
    customer: 'A US maker of industrial furnaces and thermal processing systems',
    services: ['mechanical-engineering'],
    img: 'case-thermal-system.jpg',
    alt: 'Large thermal processing system with a stainless exhaust stack, braided hoses and blowers on a green steel skid',
    problem: 'The customer builds custom furnaces, ovens and emission-control systems for aerospace, automotive and energy work. Much of its equipment had no current 3D model, and every new system had to be piped and checked before it could be built.',
    did: [
      'Reverse engineered existing equipment into 3D models',
      'Routed the pipes and hoses through each assembly',
      'Ran static analysis on each design',
      'Checked every design against the customer’s requirement before release',
    ],
    outcome: 'Models the customer can reuse for the next system, and routing and analysis done before metal is cut rather than on the shop floor.',
  },
  {
    id: 'utility-telecom-poles',
    title: 'Steel poles for utility and telecom networks',
    short: 'Utility and telecom poles',
    customer: 'A US engineering firm for utility and telecom structures',
    services: ['structural-design', 'mechanical-engineering'],
    img: 'case-utility-pole.jpg',
    alt: 'Galvanised steel Y-frame transmission pole carrying overhead lines at a substation',
    problem: 'The customer designs steel distribution and transmission poles, telecom monopoles and small-cell poles. Every structure is different, and each one needs analysis, a specification and its own manufacturing drawing.',
    did: [
      'Our structural engineers analysed each structure against the requirement and wrote its specification',
      'Our mechanical engineers modelled each pole in 3D from the analysis',
      'Produced a manufacturing drawing for every pole and structure',
    ],
    outcome: 'One team carries each structure from analysis to a drawing the fabricator can build from, so nothing is lost between the engineer and the shop.',
  },
  {
    id: 'paint-booths-ovens',
    title: 'Paint booths and ovens, modelled from approval drawings',
    short: 'Paint booths and ovens',
    customer: 'A US supplier of industrial finishing equipment',
    services: ['mechanical-engineering'],
    img: 'case-paint-booth.jpg',
    contain: true,
    alt: 'Front of an enclosed spray booth with double doors and green intake filters',
    problem: 'The customer sells paint booths, powder coating booths and curing ovens to automotive, aerospace, rail, marine and agriculture users. Its site team agrees each layout with the end customer and records it in an AutoCAD approval drawing. After sign-off, the whole booth or oven still has to be engineered and drawn for manufacture.',
    did: [
      'Took the signed-off approval drawing and the customer’s requirement as the starting point',
      'Modelled the complete paint booth or oven in 3D',
      'Created the manufacturing drawings using the customer’s own library and drawing standards',
    ],
    outcome: 'The customer’s team stays with the end customer on site while we turn each approved layout into a full model and a drawing set that looks like their own.',
  },
  {
    id: 'hvac-units',
    title: 'Mechanical and electrical detailing for HVAC units',
    short: 'HVAC units',
    customer: 'A US manufacturer of commercial heating and cooling equipment',
    services: ['mechanical-engineering', 'electrical-engineering'],
    img: 'case-hvac-unit.jpg',
    contain: true,
    alt: 'Grey exterior wall-mount air conditioning unit with louvred front panels',
    problem: 'The customer makes wall-mount air conditioners and heat pumps for telecom shelters, schools, data centres and other commercial buildings. Units are often changed to suit a particular order.',
    did: [
      'Modelled and detailed the units on the mechanical side',
      'Detailed the electrical side to match',
      'Updated the schematics to the customer’s requirement for each change',
    ],
    outcome: 'Mechanical and electrical drawings that agree with each other, kept up to date as each unit changes.',
  },
];

// Top menu. An item with `children` is a dropdown (Company, modelled on crowntechnicalsystems.com,
// user's reference of 23 December 2026). `leaders: true` items hide until there is a real person.
export type NavItem = { href: string; label: string; leaders?: boolean; children?: NavItem[] };
export const NAV: NavItem[] = [
  { href: '/services/', label: 'Services' },
  { href: '/work/', label: 'Work' },
  { href: '/how-it-works/', label: 'How it works' },
  {
    href: '/about/', label: 'Company', children: [
      { href: '/about/', label: 'About us' },
      { href: '/leadership/', label: 'Leadership team', leaders: true },
      { href: '/careers/', label: 'Careers' },
      { href: '/contact/', label: 'Contact' },
    ],
  },
];

// Tools and certifications, from the user on 8 December 2026 (not on the live site).
export const TEAM = {
  cad: ['SolidWorks', 'Onshape', 'Inventor', 'AutoCAD', 'KeyShot'],
  pm: ['Scrum', 'Smartsheet', 'ClickUp', 'Asana', 'Trello', 'Everhour', 'Zoho CRM'],
  // Added 8 December 2026 on the user's request. PLS-CADD / PLS-TOWER not confirmed, so not listed.
  structural: ['PLS-POLE'],
  certs: [
    { name: 'CSWP', full: 'Certified SolidWorks Professional', note: 'Most of our engineers' },
    { name: 'PMP', full: 'Project Management Professional', note: 'Most of the team' },
  ],
};

// Company history for the About page timeline, oldest first. 2015 onwards comes from Kohlex's own
// customer records (17 December 2026), told by industry. Never add a customer name, or a detail
// that would identify one.
// An entry with a [[placeholder]] in it is hidden once SITE.draft is false.
export const MILESTONES: { year: string; title: string; text: string }[] = [
  { year: '2006', title: 'Kohlex begins', text: 'We start out in product design and engineering.' },
  { year: '2015', title: 'HVAC and telecom', text: 'Commercial air conditioning, work that still runs today, plus telecom towers and equipment enclosures.' },
  { year: '2016–17', title: 'Signage and safety', text: 'Commercial signage, then fall protection, building access equipment and fire trucks.' },
  { year: '2018', title: 'Industrial manufacturing', text: 'Paint booths and ovens, recycling and sorting equipment, automotive parts and medical devices.' },
  { year: '2019–20', title: 'Energy and heat', text: 'Energy research equipment, industrial furnaces, heat pumps and climate control.' },
  { year: '2021', title: 'Utility and telecom structures', text: 'Transmission poles and monopoles, cranes and trench shoring, food processing equipment.' },
  { year: '2022–23', title: 'Aerospace, machinery, vehicles', text: 'Aerospace and defense equipment, paper mill machinery, electrical equipment and truck bodies.' },
  { year: 'Today', title: 'Five disciplines, two countries', text: 'US management in Aliso Viejo, engineers in Hyderabad, and ongoing work in six industries.' },
];

// Industries served, from the same records. `since` (YYYY-MM) is the start of unbroken work in an
// industry that is still active; the page works out the years. Leave it off for past experience.
// customers: the kind of company, never a name. services: the service pages that list the industry;
// poles, furnaces, booths, lifting and HVAC match our case studies, the rest are for Kohlex to confirm.
// It describes the industry, so never set it to expose one customer's contract dates in words.
export const INDUSTRIES: { img: string; name: string; text: string; since?: string; customers: string; services: string[] }[] = [
  { img: 'hvac', name: 'HVAC and climate control', since: '2015-09', text: 'Commercial air conditioners, heat pumps, misting and humidity control.', customers: 'Makers of commercial air conditioners, heat pumps and misting systems', services: ['mechanical-engineering', 'electrical-engineering'] },
  { img: 'industrial-manufacturing', name: 'Industrial manufacturing', since: '2018-10', text: 'Paint booths, powder coating booths, curing ovens and furnaces.', customers: 'Makers of paint booths, curing ovens and industrial furnaces', services: ['mechanical-engineering', 'hydraulic-pneumatic-systems'] },
  { img: 'material-handling', name: 'Material handling and recycling', since: '2018-04', text: 'Sorting and conveying systems, cranes, lifting equipment and trench shoring.', customers: 'Makers of sorting systems, cranes, lifting equipment and trench shoring', services: ['mechanical-engineering', 'hydraulic-pneumatic-systems'] },
  { img: 'telecom-utility', name: 'Telecom and utility infrastructure', since: '2021-05', text: 'Transmission and distribution poles, monopoles, towers and equipment enclosures.', customers: 'Engineering firms and makers of poles, towers and equipment enclosures', services: ['structural-design', 'mechanical-engineering'] },
  { img: 'machinery', name: 'Machinery and fabrication', since: '2023-03', text: 'Paper and steel mill equipment, welded frames and metal enclosures.', customers: 'Mill equipment suppliers and metal fabricators', services: ['mechanical-engineering'] },
  { img: 'vehicles', name: 'Vehicles and transportation', since: '2023-02', text: 'Truck bodies, fire trucks, rubber track systems and automotive parts.', customers: 'Makers of truck bodies, fire trucks and track systems', services: ['mechanical-engineering'] },
  { img: 'energy', name: 'Energy and power', text: 'Switchgear, capacitor banks, process control and energy research equipment.', customers: 'Makers of switchgear, capacitor banks and process controls', services: ['electrical-engineering', 'mechanical-engineering'] },
  { img: 'aerospace', name: 'Aerospace and defense', text: 'Aircraft and ground support equipment.', customers: 'Aerospace and defense equipment makers', services: ['mechanical-engineering'] },
  { img: 'food', name: 'Food processing', text: 'Processing lines and kitchen automation.', customers: 'Makers of food processing and kitchen automation equipment', services: ['mechanical-engineering'] },
  { img: 'medical', name: 'Medical devices', text: 'Surgical devices and diagnostic equipment.', customers: 'Medical device makers', services: ['mechanical-engineering', 'industrial-design'] },
  { img: 'safety-access', name: 'Safety and building access', text: 'Fall protection, rigging and facade access systems.', customers: 'Makers of fall protection and facade access equipment', services: ['mechanical-engineering', 'structural-design'] },
  { img: 'signage', name: 'Signage and displays', text: 'Commercial signs, retail fixtures and displays.', customers: 'Sign makers and retail fixture companies', services: ['industrial-design', 'structural-design'] },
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
  { q: 'How do you keep projects on track?', a: 'We run work in Scrum: short planned sprints, so problems surface early and deadlines stay realistic. Our team already works in Smartsheet, ClickUp, Asana, Trello, Everhour and Zoho CRM, so there is a good chance we already know the tool you use. Most of the team are PMP certified.' },
  { q: 'Which CAD software do you use?', a: 'SolidWorks, Onshape, Inventor and AutoCAD. Most of our engineers are Certified SolidWorks Professionals (CSWP). For steel pole analysis we use PLS-POLE.' },
  { q: 'What if an engineer is not the right fit?', a: 'Tell us. You are involved in the interviews from the start, and if expectations are not met we will work with you until we find the right match.' },
  { q: 'Can engineers visit us in the US?', a: 'Many of our engineers hold B1 visas and can travel to the US and stay for extended periods.' },
];
