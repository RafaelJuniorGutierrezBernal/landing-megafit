export const siteConfig = {
 name: "MegaFit Gym",
  shortName: "MegaFit",
  slogan: "Transforma tu cuerpo. Cambia tu vida.",
  description: "El mejor gimnasio del Suroccidente de Barranquilla. Entrenadores certificados, máquinas modernas y clases grupales para todos los niveles.",
  titleSEO: "MegaFit Gym · Gimnasio en Barranquilla",
  descriptionSEO: "Transforma tu cuerpo. Cambia tu vida. Gimnasio 4.7 estrellas con entrenadores certificados en el barrio Suroccidente.",

  // Contacto
  contact: {
    tagline: "Contacto",
    title: "Visítanos o escríbenos",
    description: "Estamos listos para ayudarte a alcanzar tus metas.",
    phoneDisplay: "300 500 7851",
    phoneUrl: "+573005007851",
    whatsappMessage: "Hola, quiero información sobre MegaFit Gym 💪",
    get whatsappUrl() {
      return `https://wa.me/${this.phoneUrl.replace("+", "")}?text=${encodeURIComponent(this.whatsappMessage)}`;
    },
    address: "Cra. 26b #74C-20, Suroccidente, Barranquilla, Atlántico",
    hoursTitle: "Horario de atención",
    hoursLines: ["Lunes a Viernes", "6:00 a.m. – 9:00 p.m.", "Sábado y Domingo", "7:00 a.m. – 3:00 p.m."],
    ctaPrimary: "Escríbenos por WhatsApp",
  },

  // Navbar
  navLinks: [
    { href: "#inicio", label: "Inicio" },
    { href: "#servicios", label: "Servicios" },
    { href: "#nosotros", label: "Nosotros" },
    { href: "#contacto", label: "Contacto" },
  ],

  // Hero Section
  hero: {
    badge: "Calificación 4.7 estrellas · 95 opiniones en Google",
    titlePart1: "Transforma tu cuerpo.",
    titlePart2: "Cambia tu vida.",
    subtitle: "El mejor gimnasio del Suroccidente de Barranquilla. Entrenadores certificados y máquinas modernas para todos los niveles.",
    ctaPrimary: "¡Empieza hoy!",
    ctaSecondary: "Ver servicios",
    stats: "+95 opiniones",
    statsText: "de clientes satisfechos",
    floatingBadge1: { icon: "💪", title: "Entrenadores certificados", subtitle: "Listos para guiarte" },
    floatingBadge2: { icon: "⭐", title: "4.7 en Google" },
  },

  // Services Section
  services: {
    tagline: "Nuestros servicios",
    title: "Entrenamiento integral",
    description: "Todo lo que necesitas para alcanzar tus metas en un solo lugar.",
    items: [
      { icon: "💪", title: "Musculación", desc: "Equipos modernos en perfecto estado para trabajar cada grupo muscular." },
      { icon: "🚴", title: "Cardio", desc: "Bicicletas estáticas y máquinas cardio para quemar calorías eficazmente." },
      { icon: "🏋️", title: "Clases grupales", desc: "Dinámicas, divertidas y con música para mantenerte motivado." },
      { icon: "🥊", title: "Entrenamiento funcional", desc: "Ejercicios de alto rendimiento para mejorar tu condición física." },
      { icon: "🧘", title: "Estiramiento", desc: "Recuperación activa y flexibilidad para cuidar tu cuerpo." },
      { icon: "👨‍🏫", title: "Entrenador personal", desc: "Guía personalizada para alcanzar tus objetivos más rápido." },
    ],
  },

  // Why Us Section
  whyUs: {
    tagline: "¿Por qué elegirnos?",
    title: "Más que un gym, tu comunidad",
    items: [
      {
        icon: "⭐",
        title: "4.7 estrellas en Google",
        desc: "95 opiniones de clientes reales que confían en nuestro servicio y resultados.",
      },
      {
        icon: "🕐",
        title: "Horario amplio",
        desc: "Abierto hasta las 9 p.m. de lunes a viernes para que nunca pierdas tu entrenamiento.",
      },
      {
        icon: "👨‍🏫",
        title: "Entrenadores certificados",
        desc: "Capacitados para resolver tus dudas y guiarte hacia tus metas.",
      },
    ],
  },

  // Testimonial Section
  testimonial: {
    quote: "El mejor gimnasio del barrio El Silencio y sus alrededores. Excelente infraestructura, entrenadores capacitados y clases grupales increíbles. El horario es muy cómodo para no dejar de asistir.",
    authorInitials: "JP",
    authorName: "Julio Pino",
    authorRole: "Cliente · Barranquilla",
  },

  // Footer
  footer: {
    copyright: `© ${new Date().getFullYear()} MegaFit Gym. Todos los derechos reservados.`,
  }
};

