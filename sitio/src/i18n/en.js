// English copy. Keep the same shape as es.js
export default {
  lang: 'en',
  cv: '/CV-Elian-Ortega-EN.pdf',
  title: 'Elian Ortega, full stack developer',
  description: 'Portfolio of Elian Ortega, a full stack developer in Barranquilla, Colombia. Complete web applications, from the database to the interface.',
  ui: {
    skipContent: 'Skip to content', skipAnim: 'Skip animation', night: 'Night', day: 'Day', toNight: 'Switch to night mode', toDay: 'Switch to day mode',
    main: 'Main', sections: 'Sections', floors: 'Building floors', other: 'ES', otherLabel: 'Ver en español', no3d: 'Your browser could not show the 3D building. All the content is below.', photo: 'Photo of Elian Ortega'
  },
  hero: {
    title: 'I build web products, floor by floor.',
    text: 'I’m Elian Ortega, a full stack developer. I create complete applications, from the database to the interface.',
    cta: 'View projects', contact: 'Contact', cv: 'Download CV'
  },
  nav: [
    { id: 'projects', label: 'Projects', hint: 'Jerdd and JerddPos' },
    { id: 'services', label: 'Services', hint: 'What I can do for you' },
    { id: 'skills', label: 'Skills', hint: 'What I work with' },
    { id: 'about', label: 'About me', hint: 'Music, football and weights' },
    { id: 'contact', label: 'Contact' }
  ],
  projects: [
    { key: 'jerdd', name: 'Jerdd', url: 'https://www.jerdd.com', link: 'Open Jerdd', alt: 'Jerdd home page, in Spanish, with a form to create a barbershop booking page',
      text: 'Booking platform for barbershops and salons. Clients pick a professional, day and time from a link, while the business runs its calendar, cash register, inventory and commissions from one dashboard. I built all of it, from the design to the API, with 415 automated tests.',
      stack: 'Next.js, React, TypeScript, Node.js, Express, Prisma, Tailwind CSS, Vitest' },
    { key: 'jerddpos', name: 'JerddPos', url: 'https://pos.jerdd.workers.dev', link: 'Open JerddPos', alt: 'JerddPos dashboard, in Spanish, with sales, cash flow, receivables and payables',
      text: 'Point of sale system for invoicing and inventory control. I built all of it: sales, cash register, inventory, reports, roles and payment links.',
      stack: 'Next.js, React, TypeScript, PostgreSQL, Supabase, Cloudflare Workers' }
  ],
  services: [
    { name: 'Custom web applications', text: 'From the database to the screen your team uses.' },
    { name: 'Bookings, sales and inventory', text: 'Systems to schedule, invoice, balance the register and know what’s in stock.' },
    { name: 'Interactive websites', text: 'Pages with 3D and animation, like this one.' }
  ],
  skills: [
    { name: 'Interface', text: 'Next.js, React, TypeScript, Tailwind CSS, shadcn/ui' },
    { name: 'Server and data', text: 'Node.js, Express, Prisma, zod, PostgreSQL, Supabase' },
    { name: 'Delivery and quality', text: 'Vitest, Swagger, ESLint, GitHub, Cloudflare Workers' }
  ],
  about: [
    'Three ideas guide me. From Stoicism, to take care of what depends on me. From <i lang="la">carpe diem</i>, not to leave for tomorrow what I can build today. And from <i lang="zh-Latn">wù jí bì fǎn</i> (<span lang="zh">物极必反</span>), that anything pushed to its extreme turns back, which is why I look for balance.',
    'Away from the screen: music, football and training.'
  ],
  education: { title: 'Education', items: [
    { name: 'Systems Engineering', text: 'Universidad Autónoma del Caribe. In progress, fifth semester.' },
    { name: 'Software Programming Technician', text: 'SENA, Colombia.' }
  ] },
  lost: { title: 'This floor doesn’t exist.', text: 'The page you’re looking for isn’t in the building. Pick a floor or go back to the entrance.', home: 'Back to the entrance', gap: 'Floor 404' },
  og: 'Four-storey building with an Elian Ortega sign, next to the text: I build web products, floor by floor.',
  contact: 'Have a project, or looking for a developer for your team? Write to me.'
};
