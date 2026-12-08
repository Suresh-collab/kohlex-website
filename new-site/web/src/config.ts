// One place for contact details. Change here, and every page updates.
//
// email: ku3@kohlex.com until the stakeholder agrees a new address
//        (decision of 8 December 2026, see Questioner Asked/Decisions.html).
// phone: the number printed on the live site. The August audit found the live
//        link dials +1 800 830 5517 instead; confirm which is real before demo.
export const SITE = {
  name: 'Kohlex',
  url: 'https://kohlex.com',
  email: 'ku3@kohlex.com',
  phoneDisplay: '+1 800 656 1952',
  phoneTel: '+18006561952',
  draft: true, // shows the "draft copy" tag on every page
};

export const SERVICES = [
  {
    slug: 'industrial-design',
    name: 'Industrial design',
    short: 'Form, ergonomics, colour and finish, from sketches to photoreal renders.',
  },
  {
    slug: 'mechanical-engineering',
    name: 'Mechanical engineering',
    short: 'Production-ready CAD, drawings and a bill of materials your manufacturer can quote from.',
  },
  {
    slug: 'electrical-engineering',
    name: 'Electrical engineering',
    short: 'Schematics, PCB layout and a tested prototype board.',
  },
  {
    slug: 'iot-devices',
    name: 'IoT devices',
    short: 'Connected hardware and firmware, from sensor to cloud dashboard.',
  },
];

export const NAV = [
  { href: '/services/', label: 'Services' },
  { href: '/work/', label: 'Work' },
  { href: '/how-it-works/', label: 'How it works' },
  { href: '/about/', label: 'About' },
];
