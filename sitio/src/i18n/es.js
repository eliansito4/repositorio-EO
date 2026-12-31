// Textos en español. La estructura debe coincidir con en.js
export default {
  lang: 'es',
  cv: '/CV-Elian-Ortega-ES.pdf',
  title: 'Elian Ortega, developer full stack',
  description: 'Portafolio de Elian Ortega, developer full stack en Barranquilla. Aplicaciones web completas, de la base de datos a la interfaz.',
  ui: {
    skipContent: 'Saltar al contenido', skipAnim: 'Saltar animación', night: 'Noche', day: 'Día', toNight: 'Cambiar a modo noche', toDay: 'Cambiar a modo día',
    main: 'Principal', sections: 'Secciones', floors: 'Plantas del edificio', other: 'EN', otherLabel: 'View in English', no3d: 'Tu navegador no pudo mostrar el edificio en 3D. Todo el contenido está más abajo.', photo: 'Foto de Elian Ortega'
  },
  hero: {
    title: 'Construyo productos web, piso por piso.',
    text: 'Soy Elian Ortega, developer full stack. Creo aplicaciones completas, de la base de datos a la interfaz.',
    cta: 'Ver proyectos', contact: 'Contacto', cv: 'Descargar CV'
  },
  // De arriba a abajo, igual que las plantas del edificio
  nav: [
    { id: 'proyectos', label: 'Proyectos', hint: 'Jerdd y JerddPos' },
    { id: 'servicios', label: 'Servicios', hint: 'Lo que puedo hacer por ti' },
    { id: 'habilidades', label: 'Habilidades', hint: 'Con qué trabajo' },
    { id: 'sobre-mi', label: 'Sobre mí', hint: 'Música, fútbol y pesas' },
    { id: 'contacto', label: 'Contacto' }
  ],
  projects: [
    { key: 'jerdd', name: 'Jerdd', url: 'https://www.jerdd.com', link: 'Abrir Jerdd', alt: 'Portada de Jerdd con el titular: Tu barbería reserva sola. Tú solo atiendes.',
      text: 'Plataforma de reservas para barberías y salones. El cliente elige profesional, día y hora desde un enlace, y el negocio lleva su agenda, caja, inventario y comisiones en un solo panel. La construí completa, del diseño a la API, con 415 pruebas automáticas.',
      stack: 'Next.js, React, TypeScript, Node.js, Express, Prisma, Tailwind CSS, Vitest' },
    { key: 'jerddpos', name: 'JerddPos', url: 'https://pos.jerdd.workers.dev', link: 'Abrir JerddPos', alt: 'Panel principal de JerddPos con ventas, flujo de caja y cuentas por cobrar y por pagar',
      text: 'Sistema de punto de venta para facturar y controlar el inventario. Lo construí completo: ventas, caja, inventario, reportes, roles y links de pago.',
      stack: 'Next.js, React, TypeScript, PostgreSQL, Supabase, Cloudflare Workers' }
  ],
  services: [
    { name: 'Aplicaciones web a medida', text: 'Desde la base de datos hasta la pantalla que usa tu equipo.' },
    { name: 'Reservas, ventas e inventario', text: 'Sistemas para agendar, facturar, cuadrar caja y saber qué queda.' },
    { name: 'Sitios interactivos', text: 'Páginas con 3D y animación, como esta.' }
  ],
  skills: [
    { name: 'Interfaz', text: 'Next.js, React, TypeScript, Tailwind CSS, shadcn/ui' },
    { name: 'Servidor y datos', text: 'Node.js, Express, Prisma, zod, PostgreSQL, Supabase' },
    { name: 'Publicación y calidad', text: 'Vitest, Swagger, ESLint, GitHub, Cloudflare Workers' }
  ],
  about: [
    'Me guían tres ideas. Del estoicismo, ocuparme de lo que depende de mí. De <i lang="la">carpe diem</i>, no dejar para mañana lo que puedo construir hoy. Y de <i lang="zh-Latn">wù jí bì fǎn</i> (<span lang="zh">物极必反</span>), que todo lo que llega a su extremo se revierte: por eso busco el equilibrio.',
    'Fuera de la pantalla: música, fútbol y entrenamiento.'
  ],
  education: { title: 'Formación', items: [
    { name: 'Ingeniería de Sistemas', text: 'Universidad Autónoma del Caribe. En curso, quinto semestre.' },
    { name: 'Técnico en Programación de Software', text: 'SENA.' }
  ] },
  lost: { title: 'Este piso no existe.', text: 'La página que buscas no está en el edificio. Elige un piso o vuelve a la entrada.', home: 'Volver a la entrada', gap: 'Piso 404' },
  og: 'Edificio de cuatro plantas con el rótulo Elian Ortega, junto al texto: Construyo productos web, piso por piso.',
  contact: '¿Tienes un proyecto o buscas developer para tu equipo? Escríbeme.'
};
