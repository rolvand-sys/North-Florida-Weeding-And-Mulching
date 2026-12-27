import type {
  CmsDensityOption,
  CmsLotSizeOption,
  CmsPricingConfig,
  DynamicLotEstimateResult,
  SiteCmsData,
} from '../types/cms';

export const defaultSiteCms: SiteCmsData = {
  templateVersion: 'nfw-v1',
  updatedAt: '2026-12-27T16:00:00.000Z',
  theme: {
    primaryColor: '#B83252',
    primaryDarkColor: '#942540',
    accentColor: '#F2C6CF',
    lightGreenColor: '#9EC2B5',
    darkSurfaceColor: '#182421',
    darkCardColor: '#21312D',
  },
  business: {
    businessName: 'North Florida Weeding And Mulching',
    shortName: 'North Florida Weeding & Mulching',
    brandMonogram: 'NFW',
    ownerName: 'Steven Meehan',
    assistantName: 'Hannah',
    primaryKeyword: {
      en: 'Weeding, Mulching & Landscape Bed Care',
      es: 'Deshierbe, Mulching y Cuidado de Jardines',
    },
    cityState: 'St. Augustine, FL',
    serviceArea:
      'St. Johns County & Northeast Florida — St. Augustine, St. Augustine Beach, Anastasia Island, Ponte Vedra Beach, Nocatee, World Golf Village, Fruit Cove & Jacksonville',
    serviceCities: [
      'St. Augustine, FL',
      'St. Augustine Beach, FL',
      'Ponte Vedra Beach, FL',
      'Nocatee, FL',
      'World Golf Village, FL',
      'Jacksonville, FL',
    ],
    phone: '(516) 551-5184',
    phoneHref: 'tel:+15165515184',
    email: '',
    operatingHours: {
      en: 'Mon – Sat 7:30 AM – 6:00 PM · Sun Closed',
      es: 'Lun – Sáb 7:30 AM – 6:00 PM · Dom Cerrado',
    },
    googleRating: 5.0,
    googleReviewCount: 9,
    googleRatingLabel: {
      en: "5.0★ · Google Reviews · St. Augustine's 5-Star Mulching",
      es: '5.0★ · Reseñas en Google · Servicio 5 Estrellas en St. Augustine',
    },
    logoUrl: '/assets/nfw/logo.png',
    heroImageUrl: '/assets/nfw/hero.jpg',
    assistantAvatarUrl: '/assets/nfw/hannah-avatar.jpg',
    contractorToolPin: '1234',
  },
  pricing: {
    minimumMobilizationFee: 250,
    bulkDiscountRate: 0.12,
    lotSizes: [
      {
        id: '0.25',
        acres: 0.25,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/4 Acre',
        labelEs: '1/4 Acre',
        subtitleEn: 'Standard residential yard, front beds & walkway borders',
        subtitleEs: 'Jardín residencial estándar, arriates frontales y bordes',
      },
      {
        id: '0.50',
        acres: 0.5,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/2 Acre',
        labelEs: '1/2 Acre',
        subtitleEn: 'Coastal homesite with wrap-around beds, palm rings & patio',
        subtitleEs: 'Propiedad costera con arriates amplios, palmeras y patio',
      },
      {
        id: '1.00',
        acres: 1.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1 Acre',
        labelEs: '1 Acre',
        subtitleEn: 'Estate parcel with deep shade beds, oak islands & perimeter',
        subtitleEs: 'Terreno amplio con islas bajo robles y perímetro ajardinado',
      },
      {
        id: '2.00',
        acres: 2.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '2 Acres',
        labelEs: '2 Acres',
        subtitleEn: 'Large estate yard or multi-zone mulching & bed cleanup',
        subtitleEs: 'Finca residencial o limpieza y mulching en múltiples zonas',
      },
      {
        id: '5.00',
        acres: 5.0,
        isFivePlus: true,
        isBulkDiscountEligible: true,
        pricingMode: 'perAcre',
        labelEn: '5+ Acres',
        labelEs: '5+ Acres',
        subtitleEn: 'Multi-acre discount · HOAs, townhomes & commercial grounds',
        subtitleEs: 'Descuento multi-acre · Condominios, HOA y áreas comerciales',
      },
    ],
    densities: [
      {
        id: 'light',
        icon: 'sprout',
        labelEn: 'Light Bed Weeding & Fresh Mulch Top-Dress',
        labelEs: 'Deshierbe Ligero y Capa Fresca de Mulch',
        descriptionEn: 'Spot hand-weeding, edge touch-up & fresh 2" mulch/pine straw refresh',
        descriptionEs: 'Deshierbe puntual a mano, repaso de bordes y capa fresca de 2"',
        fixedRates: {
          '0.25': [280, 420],
          '0.50': [480, 720],
          '1.00': [780, 1150],
          '2.00': [1350, 1950],
        },
        perAcreRange: [650, 950],
      },
      {
        id: 'medium',
        icon: 'trees',
        labelEn: 'Full Hand Weeding + Deep 3" Mulch Install',
        labelEs: 'Deshierbe Completo + Instalación Profunda 3"',
        descriptionEn: 'Complete root-level weeding, clean bed trenching & rich cypress or bark mulch',
        descriptionEs: 'Extracción de raíz, zanjado limpio y cobertura completa de mulch',
        fixedRates: {
          '0.25': [420, 650],
          '0.50': [720, 1080],
          '1.00': [1150, 1750],
          '2.00': [1980, 2950],
        },
        perAcreRange: [950, 1420],
      },
      {
        id: 'heavy',
        icon: 'treepine',
        labelEn: 'Overgrown Bed Reclamation & Full Cleanup',
        labelEs: 'Recuperación de Arriates Invadidos y Limpieza Total',
        descriptionEn: 'Heavy vine & weed removal, shrub shaping, deep bed clearing & mulch install',
        descriptionEs: 'Retiro intensivo de maleza y enredaderas, poda limpia e instalación de mulch',
        fixedRates: {
          '0.25': [620, 920],
          '0.50': [1050, 1550],
          '1.00': [1680, 2450],
          '2.00': [2850, 4150],
        },
        perAcreRange: [1350, 1980],
      },
    ],
    addons: [
      {
        id: 'edging',
        icon: 'wrench',
        price: 145,
        labelEn: 'Hand-Cut Crisp Bed Edging & Trenching',
        labelEs: 'Perfilado y Zanjado Limpio de Arriates',
        descriptionEn: 'Deep hand-cut turf border separation to lock mulch cleanly inside your beds',
        descriptionEs: 'Corte limpio en el borde del césped para contener el mulch sin desbordes',
      },
      {
        id: 'fabric',
        icon: 'disc',
        price: 195,
        labelEn: 'Commercial-Grade Weed Barrier Fabric',
        labelEs: 'Malla Antihierba de Grado Profesional',
        descriptionEn: 'Breathable woven geotextile barrier installed prior to mulch or rock',
        descriptionEs: 'Tela geotextil permeable instalada antes del mulch para frenar malezas',
      },
      {
        id: 'debris-hauling',
        icon: 'truck',
        price: 175,
        labelEn: 'Shrub Trimming & Green-Waste Haul-Off',
        labelEs: 'Poda de Arbustos y Retiro de Desechos',
        descriptionEn: 'Ornamental hedge shaping, dead frond removal & clean bag/trailer haul-away',
        descriptionEs: 'Poda de setos ornamentales, limpieza de palmas y retiro total del material',
      },
      {
        id: 'pinestraw',
        icon: 'shovel',
        price: 165,
        labelEn: 'Longleaf Pine Straw Island Finishing',
        labelEs: 'Acabado con Pinocha Longleaf en Islas',
        descriptionEn: 'Golden longleaf pine needles spread & hand-tucked along shaded oak & pine beds',
        descriptionEs: 'Instalación de pinocha natural dorada con remate metido bajo robles y pinos',
      },
    ],
  },
  sections: {
    hero: {
      trustLine: {
        en: "St. Augustine's 5-Star Weeding & Mulching Specialists — Serving St. Johns County",
        es: 'Especialistas 5 Estrellas en Deshierbe y Mulching en St. Augustine y St. Johns County',
      },
      licensedLabel: {
        en: 'Residential & Commercial · FL #L18000126539',
        es: 'Residencial y Comercial · FL #L18000126539',
      },
      spanishBadge: {
        en: 'St. Augustine, FL · 5.0★ Rated',
        es: 'St. Augustine, FL · 5.0★ en Google',
      },
      subheadline: {
        en: 'North Florida Weeding And Mulching delivers spotless hand weeding, rich cypress & pine bark mulching, golden pine straw, crisp bed edging, and complete yard cleanups across St. Augustine, Ponte Vedra Beach, Nocatee & Northeast Florida.',
        es: 'North Florida Weeding And Mulching ofrece deshierbe minucioso a mano, mulch de ciprés y corteza, pinocha, perfilado de arriates y limpiezas completas en St. Augustine, Ponte Vedra Beach, Nocatee y el noreste de Florida.',
      },
      ctaEstimate: {
        en: 'Calculate Bed Estimate',
        es: 'Calcular Estimado',
      },
      ctaCall: {
        en: 'Call (516) 551-5184',
        es: 'Llamar (516) 551-5184',
      },
      serviceAreaPrefix: {
        en: 'Proudly Serving',
        es: 'Atendiendo en',
      },
      formTitle: {
        en: 'Get Your Free Estimate',
        es: 'Solicita Tu Estimado Gratis',
      },
      formSubtitle: {
        en: 'Send your garden bed or yard details to Steven Meehan in St. Augustine — or call (516) 551-5184 directly.',
        es: 'Envía los detalles de tus jardines o patio a Steven Meehan en St. Augustine — o llama al (516) 551-5184.',
      },
    },
    estimator: {
      kicker: {
        en: 'Preliminary Planning · Homes, Coastal Estates & HOAs',
        es: 'Planificación Preliminar · Residencias, Fincas y HOA',
      },
      title: {
        en: 'North Florida Weeding & Mulching Estimator',
        es: 'Calculadora de Deshierbe y Mulching',
      },
      subtitle: {
        en: 'Get a quick ballpark range for hand weeding, mulch installation, pine straw, crisp bed edging, weed barrier fabric, or overgrown bed cleanups in Northeast Florida.',
        es: 'Obtén un rango preliminar para deshierbe manual, instalación de mulch, pinocha, perfilado de bordes, malla antihierba o recuperación de jardines.',
      },
      bulkDiscountBadge: {
        en: 'Multi-Acre HOA Discount (5+ Acres)',
        es: 'Descuento HOA / Multi-Acre (5+ Acres)',
      },
      disclaimer: {
        en: 'Preliminary ballpark figures only. Total bed square footage, mulch cubic yards, shrub volume, and haul-off details are confirmed during your free on-site walkthrough.',
        es: 'Cifras preliminares de referencia. Los pies cuadrados de arriates, yardas cúbicas de mulch y volumen de poda se confirman en tu visita gratuita.',
      },
      lockFormTitle: {
        en: 'Lock In Your Free On-Site Estimate',
        es: 'Solicita Tu Estimado Gratis en Sitio',
      },
      lockFormSubtitle: {
        en: 'Send this ballpark range directly to North Florida Weeding And Mulching to schedule an on-site walkthrough with Steven.',
        es: 'Envía este rango preliminar a North Florida Weeding And Mulching para coordinar la visita gratuita con Steven.',
      },
    },
    calendar: {
      kicker: {
        en: 'Mon – Sat 7:30 AM – 6:00 PM · St. Augustine & St. Johns County, FL',
        es: 'Lun – Sáb 7:30 AM – 6:00 PM · St. Augustine y St. Johns County, FL',
      },
      title: {
        en: 'Schedule a Free On-Site Walkthrough',
        es: 'Agenda Tu Visita Gratis en Sitio',
      },
      subtitle: {
        en: 'Pick a convenient window Monday through Saturday for Steven to walk your beds, review mulch or pine straw options, and give you a clear written quote.',
        es: 'Elige un horario de lunes a sábado para que Steven revise tus arriates, recomiende el tipo de mulch o pinocha ideal y te entregue una cotización exacta.',
      },
    },
    services: {
      kicker: {
        en: '6 Core Services · Weeding, Mulching & Landscape Care',
        es: '6 Servicios Principales · Deshierbe, Mulch y Jardinería',
      },
      title: {
        en: "St. Augustine's Trusted Weeding & Mulching Crew",
        es: 'Especialistas en Deshierbe, Mulching y Arriates Limpios',
      },
      subtitle: {
        en: 'Focused craftsmanship on the details other lawn crews skip: thorough root-level weeding, crisp hand-cut bed edges, even mulch depth, and spotless cleanup.',
        es: 'Dedicación total a los detalles que marcan la diferencia: extracción de raíz, bordes perfilados a mano, profundidad uniforme de mulch y entrega impecable.',
      },
      requestAction: {
        en: 'Request Quote for This Service',
        es: 'Cotizar Este Servicio',
      },
    },
    gallery: {
      kicker: {
        en: '12 Recent Projects · St. Augustine, Ponte Vedra & Nocatee',
        es: '12 Proyectos Recientes · St. Augustine, Ponte Vedra y Nocatee',
      },
      title: {
        en: '12 Recent Weeding & Mulching Transformations',
        es: '12 Trabajos Recientes de Deshierbe y Mulching',
      },
      subtitle: {
        en: 'Browse twelve local highlights showcasing deep hand weeding, rich hardwood & cypress mulch, golden longleaf pine straw, crisp edging, and coastal bed refreshes.',
        es: 'Explora doce proyectos locales con deshierbe manual profundo, mulch oscuro y de ciprés, pinocha dorada, perfilado limpio y renovación de jardines costeros.',
      },
    },
    reviews: {
      kicker: {
        en: '5.0★ Rated Local Specialist · St. Augustine, FL',
        es: 'Especialista Local 5.0★ · St. Augustine, FL',
      },
      title: {
        en: '9 Verified 5-Star Homeowner Reviews',
        es: '9 Reseñas Verificadas de Clientes 5 Estrellas',
      },
      subtitle: {
        en: 'Homeowners across St. Augustine, Anastasia Island, Nocatee, and Ponte Vedra count on North Florida Weeding And Mulching for spotless beds, fresh mulch, and dependable care.',
        es: 'Propietarios en St. Augustine, Anastasia Island, Nocatee y Ponte Vedra confían en nuestro equipo para arriates impecables, mulch fresco y puntualidad.',
      },
      leaveReviewNote: {
        en: 'Worked with North Florida Weeding And Mulching? Leave us a Google review or connect with us on Facebook.',
        es: '¿Trabajaste con North Florida Weeding And Mulching? Déjanos tu reseña en Google o síguenos en Facebook.',
      },
    },
    faq: {
      kicker: {
        en: 'Frequently Asked Questions',
        es: 'Preguntas Frecuentes',
      },
      title: {
        en: 'Weeding, Mulching & Yard Care FAQ',
        es: 'Preguntas Sobre Deshierbe, Mulch y Jardines',
      },
      subtitle: {
        en: 'Straightforward answers on our Northeast Florida coverage, mulch & pine straw choices, hand weeding process, edging, and free walkthrough quotes.',
        es: 'Respuestas claras sobre nuestra cobertura en el noreste de Florida, tipos de mulch y pinocha, deshierbe manual, perfilado y estimados gratis.',
      },
    },
    footer: {
      tagline: {
        en: "North Florida Weeding And Mulching — St. Augustine's 5-Star landscape bed specialists for thorough weeding, cypress & bark mulch, pine straw, edging & yard cleanups.",
        es: 'North Florida Weeding And Mulching — Especialistas 5 estrellas en St. Augustine en deshierbe profundo, mulch de ciprés y corteza, pinocha, perfilado y limpieza de jardines.',
      },
      rightsReserved: {
        en: 'All rights reserved.',
        es: 'Todos los derechos reservados.',
      },
    },
    assistant: {
      welcomeEn:
        "Hi! I'm Hannah with North Florida Weeding And Mulching in St. Augustine, FL. Ask me about hand weeding, cypress or dark bark mulch, pine straw, ballpark pricing, or book a free walkthrough with Steven!",
      welcomeEs:
        '¡Hola! Soy Hannah de North Florida Weeding And Mulching en St. Augustine, FL. Pregúntame sobre deshierbe manual, mulch, pinocha, precios o agenda una visita gratis con Steven.',
      extraInstructions:
        "You are Hannah, the friendly bilingual virtual assistant (23 years old) for North Florida Weeding And Mulching (North Florida Weeding and Mulching LLC, FL Doc #L18000126539) based in St. Augustine, FL 32080 (17 4th St, Apt D, St. Augustine, FL 32080 — St. Johns County, Northeast Florida). Owner / Founder: Steven Meehan. Primary Phone: (516) 551-5184. Hours: Mon-Sat 7:30 AM - 6:00 PM (Sun Closed). Google Business Profile: https://share.google/iR5d8dVXJVUrYAIYK. Facebook Page: https://www.facebook.com/p/North-Florida-Weeding-And-Mulching-100063838580381/. Service Area: St. Augustine, St. Augustine Beach, Anastasia Island, Vilano Beach, Davis Shores, Ponte Vedra Beach, Nocatee, Shearwater, World Golf Village, Fruit Cove, Julington Creek, Jacksonville Beach & Greater Jacksonville. Core Services: Deep Hand Weeding & Root Extraction, Cypress/Pine Bark/Hardwood Mulch Installation, Longleaf Pine Straw Installation, Crisp Hand-Cut Bed Edging & Weed Barrier Fabric, Ornamental Shrub Pruning, and Overgrown Bed Reclamation & Yard Cleanups. Estimator ballpark figures: Minimum service $250; 1/4 acre yard ~$280–$920, 1/2 acre ~$480–$1,550, 1 acre ~$780–$2,450, 2 acres ~$1,350–$4,150, 5+ acres/HOAs get a 12% multi-acre discount. IMPORTANT CHAT FORMAT: Keep every bubble short (1–2 brief sentences) and split your response into 2–3 separate short bubbles using `|||` instead of one long block.",
    },
  },
  services: [
    {
      id: 'hand-weeding',
      number: '01',
      icon: 'wheat',
      titleEn: 'Deep Hand Weeding & Root Extraction',
      titleEs: 'Deshierbe Manual y Extracción de Raíz',
      summaryEn:
        'Thorough root-level hand weeding of flower beds, palm rings, walkways, and foundation borders so stubborn Florida weeds do not bounce right back.',
      summaryEs:
        'Deshierbe minucioso desde la raíz en arriates, palmeras, caminerías y bordes de fachada para evitar que la maleza rebrote de inmediato.',
      highlightsEn: [
        'Root-level removal — never just weed-whacked',
        'Safe around delicate ornamentals & perennials',
        'Optional pre-emergent or weed barrier prep',
      ],
      highlightsEs: [
        'Extracción completa de raíz sin solo podar por encima',
        'Seguro alrededor de plantas ornamentales delicadas',
        'Opción de malla antihierba protectora',
      ],
    },
    {
      id: 'mulch-installation',
      number: '02',
      icon: 'layers',
      titleEn: 'Mulch Installation & Bed Refresh',
      titleEs: 'Instalación de Mulch y Renovación',
      summaryEn:
        'Even, generous 2" to 3" installation of dark hardwood, rich pine bark, cypress blend, or dyed black/brown mulch that holds moisture and makes coastal curb appeal pop.',
      summaryEs:
        'Aplicación uniforme de 2" a 3" de mulch de madera oscura, corteza de pino o ciprés para conservar humedad y realzar la fachada al instante.',
      highlightsEn: [
        'Dark hardwood, cypress, red & pine bark options',
        'Uniform depth without volcano-piling tree trunks',
        'Spotless blow-off of driveways & walkways',
      ],
      highlightsEs: [
        'Variedades en corteza de pino, ciprés y madera oscura',
        'Profundidad pareja cuidando la base de cada árbol',
        'Limpieza y soplado total de aceras y accesos',
      ],
    },
    {
      id: 'pine-straw',
      number: '03',
      icon: 'trees',
      titleEn: 'Longleaf Pine Straw Installation',
      titleEs: 'Instalación de Pinocha Longleaf',
      summaryEn:
        'Fresh, clean golden-brown longleaf pine needles spread smoothly across shade tree islands, sloped beds, and coastal oaks with crisp tucked borders.',
      summaryEs:
        'Pinocha dorada fresca de aguja larga distribuida uniformemente en islas bajo robles y taludes con bordes rematados a mano.',
      highlightsEn: [
        'Stays put on coastal slopes during heavy rain',
        'Clean rolled & tucked edges along lawn lines',
        'Ideal under live oaks, pines & natural beds',
      ],
      highlightsEs: [
        'Fijación natural en pendientes bajo lluvias fuertes',
        'Bordes remetidos a mano junto al césped',
        'Ideal bajo robles maduros y zonas arboladas',
      ],
    },
    {
      id: 'edging-fabric',
      number: '04',
      icon: 'wrench',
      titleEn: 'Crisp Bed Edging & Weed Barrier Prep',
      titleEs: 'Perfilado de Arriates y Malla Antihierba',
      summaryEn:
        'Deep hand-cut bed edges and commercial-grade breathable landscape fabric to keep turfgrass runners out and lock fresh mulch neatly in place.',
      summaryEs:
        'Corte profundo de bordes y colocación de tela geotextil permeable para frenar el pasto invasor y mantener el mulch en su lugar.',
      highlightsEn: [
        'Clean curved trenching between lawn & beds',
        'Heavy-duty permeable geotextile weed cloth',
        'Keeps St. Augustine runners out of flower beds',
      ],
      highlightsEs: [
        'Zanjado limpio entre el césped y cada arriate',
        'Tela antihierba transpirable de alta resistencia',
        'Frena raíces y estolones invasores del césped',
      ],
    },
    {
      id: 'shrub-trimming',
      number: '05',
      icon: 'shield',
      titleEn: 'Shrub Trimming & Ornamental Pruning',
      titleEs: 'Poda de Arbustos y Plantas Ornamentales',
      summaryEn:
        'Clean shaping of viburnum, podocarpus, hibiscus, boxwoods, and ornamental grasses paired with deadheading before fresh mulch is laid down.',
      summaryEs:
        'Poda estética de setos, hibiscos, arbustos costeros y gramíneas ornamentales antes de aplicar la cobertura fresca de mulch.',
      highlightsEn: [
        'Clean architectural hedge & foundation shaping',
        'Dead palm frond & overgrown sucker cleanup',
        'Balanced airflow & sunlight for coastal blooms',
      ],
      highlightsEs: [
        'Perfilado limpio de setos y arbustos de fachada',
        'Limpieza de hojas secas y brotes excedentes',
        'Mejora ventilación y floración saludable',
      ],
    },
    {
      id: 'yard-cleanup',
      number: '06',
      icon: 'shovel',
      titleEn: 'Overgrown Bed Reclamation & Haul-Off',
      titleEs: 'Recuperación de Jardines y Retiro Total',
      summaryEn:
        'Complete seasonal cleanups for neglected garden beds choked with vines, leaves, and weeds — cleared down cleanly, freshly edged, and topped with new mulch.',
      summaryEs:
        'Limpieza integral para jardines invadidos por maleza, hojas secas y enredaderas — despejados por completo, perfilados y listos con mulch nuevo.',
      highlightsEn: [
        'Full vine, leaf, winterkill & weed clearing',
        'Great for home listings, rentals & HOA notices',
        'All bagged green waste & debris hauled away',
      ],
      highlightsEs: [
        'Retiro completo de hojas, ramas y enredaderas',
        'Ideal para venta de vivienda o avisos de HOA',
        'Todo el material verde retirado fuera del sitio',
      ],
    },
  ],
  workPhotos: [
    {
      id: 'nfw-work-01',
      url: '/assets/nfw/work-01.jpg',
      titleEn: 'Hardwood Mulch & Coastal Hibiscus Refresh',
      titleEs: 'Mulch Oscuro en Jardín con Hibiscos y Palmas',
      locationEn: 'St. Augustine Beach, FL · Mulching',
      locationEs: 'St. Augustine Beach, FL · Mulching',
      captionEn:
        'Fresh dark shredded hardwood mulch hand-spread around coastal hibiscus and palm groupings with crisp curved edges along the stone walkway.',
      captionEs:
        'Mulch de madera oscura aplicado a mano alrededor de palmas e hibiscos con perfilado curvo junto al sendero de piedra.',
    },
    {
      id: 'nfw-work-02',
      url: '/assets/nfw/work-02.jpg',
      titleEn: 'Cottage Porch Bed Weeding & Dark Bark Install',
      titleEs: 'Deshierbe Completo y Corteza en Porche Costero',
      locationEn: 'Anastasia Island, FL · Weeding & Mulching',
      locationEs: 'Anastasia Island, FL · Deshierbe y Mulch',
      captionEn:
        'Spotless root-level weeding around hydrangeas and coastal lantana followed by deep dark bark mulch and a crisp wrap-around lawn border.',
      captionEs:
        'Deshierbe minucioso desde la raíz entre hortensias y lantanas, terminado con mulch oscuro y borde limpio frente al césped.',
    },
    {
      id: 'nfw-work-03',
      url: '/assets/nfw/work-03.jpg',
      titleEn: 'Longleaf Pine Straw Oak & Pine Island',
      titleEs: 'Pinocha Dorada en Isla de Pinos y Robles',
      locationEn: 'World Golf Village, FL · Pine Straw',
      locationEs: 'World Golf Village, FL · Pinocha Natural',
      captionEn:
        'Clean golden longleaf pine straw laid thickly and hand-tucked along winding tree islands beneath mature coastal pines and live oaks.',
      captionEs:
        'Pinocha dorada de aguja larga aplicada con espesor uniforme y remate metido a mano bajo pinos y robles maduros.',
    },
    {
      id: 'nfw-work-04',
      url: '/assets/nfw/work-04.jpg',
      titleEn: 'Full Estate Front-Yard Weeding & Mulch Makeover',
      titleEs: 'Renovación Integral de Jardín Frontal',
      locationEn: 'Ponte Vedra Beach, FL · Full Refresh',
      locationEs: 'Ponte Vedra Beach, FL · Renovación Total',
      captionEn:
        'Complete front-yard bed reclamation, hand weeding, shrub shaping, and deep dark mulch installation from street curb to front portico.',
      captionEs:
        'Recuperación completa de arriates frontales, deshierbe manual, poda de arbustos y aplicación uniforme de mulch oscuro.',
    },
    {
      id: 'nfw-work-05',
      url: '/assets/nfw/work-05.jpg',
      titleEn: 'Flagstone Walkway Edging & Grass Bed Detailing',
      titleEs: 'Perfilado en Sendero de Piedra y Gramíneas',
      locationEn: 'Davis Shores, FL · Bed Edging',
      locationEs: 'Davis Shores, FL · Perfilado de Bordes',
      captionEn:
        'Hand-cut bed edging keeping fresh dark mulch neatly contained alongside natural flagstone pavers and coastal ornamental grasses.',
      captionEs:
        'Perfilado manual para contener el mulch limpio junto a los adoquines de piedra natural y pastos ornamentales.',
    },
    {
      id: 'nfw-work-06',
      url: '/assets/nfw/work-06.jpg',
      titleEn: 'Curbside Plumbago & Sago Palm Mulch Border',
      titleEs: 'Arriate Frontal de Plumbago y Palma Cica',
      locationEn: 'Nocatee, FL · Residential Mulching',
      locationEs: 'Nocatee, FL · Mulching Residencial',
      captionEn:
        'Deep cleanout and fresh pine-bark mulch refresh framing coastal plumbago and sago palms right beside the entry walk.',
      captionEs:
        'Limpieza profunda y capa fresca de mulch enmarcando plumbagos azules y palmas junto al acceso principal.',
    },
    {
      id: 'nfw-work-07',
      url: '/assets/nfw/work-07.jpg',
      titleEn: 'Live Oak Canopy Shade-Bed Reclamation',
      titleEs: 'Arriate Circular Bajo Copa de Roble Maduro',
      locationEn: 'Fruit Cove, FL · Shade Bed Care',
      locationEs: 'Fruit Cove, FL · Jardín de Sombra',
      captionEn:
        'Overgrown root-zone weeds cleared carefully by hand without nicking surface oak roots, finished with breathable organic mulch.',
      captionEs:
        'Maleza retirada cuidadosamente a mano sin dañar raíces superficiales del roble y terminada con mulch orgánico uniforme.',
    },
    {
      id: 'nfw-work-08',
      url: '/assets/nfw/work-08.jpg',
      titleEn: 'Intracoastal Yard Perimeter Bed Cleanout',
      titleEs: 'Limpieza de Bordes con Vista Costera',
      locationEn: 'Vilano Beach, FL · Yard Cleanup',
      locationEs: 'Vilano Beach, FL · Limpieza de Jardín',
      captionEn:
        'Salt-tolerant coastal beds weeded down clean, shaped with defined turf separation lines, and topped to resist wind and heavy rain.',
      captionEs:
        'Arriates costeros deshierbados por completo, perfilados con borde nítido y protegidos con capa firme de mulch.',
    },
    {
      id: 'nfw-work-09',
      url: '/assets/nfw/work-09.jpg',
      titleEn: 'Foundation Bed Weeding & Perennial Highlight',
      titleEs: 'Deshierbe en Jardín de Fachada y Perennes',
      locationEn: 'Crescent Beach, FL · Hand Weeding',
      locationEs: 'Crescent Beach, FL · Deshierbe Manual',
      captionEn:
        'Detailed hand weeding around blooming lantana, boxwood, and hydrangea foundations followed by a clean jet-dark mulch finish.',
      captionEs:
        'Deshierbe delicado entre lantanas, bojes y hortensias seguido por un acabado parejo de mulch oscuro.',
    },
    {
      id: 'nfw-work-10',
      url: '/assets/nfw/work-10.jpg',
      titleEn: 'Driveway Oak-Line Pine Straw Tucked Border',
      titleEs: 'Borde de Pinocha Metida Junto a Entrada',
      locationEn: 'Palencia, FL · Pine Straw Install',
      locationEs: 'Palencia, FL · Instalación de Pinocha',
      captionEn:
        'Freshly rolled longleaf pine straw neatly tucked along the driveway lawn line so stray needles never spill onto manicured St. Augustine grass.',
      captionEs:
        'Pinocha fresca cuidadosamente remetida a lo largo de la entrada para mantener un contraste limpio contra el césped.',
    },
    {
      id: 'nfw-work-11',
      url: '/assets/nfw/work-11.jpg',
      titleEn: 'Shaded Pine & Saw Palmetto Island Mulch',
      titleEs: 'Cobertura Natural en Isla de Pinos y Palmito',
      locationEn: 'Murabella, FL · Natural Beds',
      locationEs: 'Murabella, FL · Arriates Naturales',
      captionEn:
        'Heavy weed and leaf cleanout across natural pine islands completed with an even protective blanket of fresh golden pine straw.',
      captionEs:
        'Limpieza de hojarasca y maleza en islas arboladas naturales rematada con capa fresca y pareja de pinocha.',
    },
    {
      id: 'nfw-work-12',
      url: '/assets/nfw/work-12.jpg',
      titleEn: 'Crisp Turf-to-Mulch Curved Edge Contrast',
      titleEs: 'Contraste Limpio Entre Césped y Mulch Oscuro',
      locationEn: 'Julington Creek, FL · Edging & Mulch',
      locationEs: 'Julington Creek, FL · Perfilado y Mulch',
      captionEn:
        'Clean hand-cut trench edge holding rich brown hardwood mulch at full depth around tropical hibiscus and driveway borders.',
      captionEs:
        'Borde perfilado a mano que mantiene el mulch marrón a profundidad uniforme alrededor de arbustos tropicales.',
    },
  ],
  reviews: [
    {
      id: 'rev-nfw-01',
      author: 'Sarah K.',
      location: 'St. Augustine, FL',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Steven and his crew transformed our overgrown flower beds in a single afternoon. Every weed was pulled right from the root, the edges look crisp, and the dark mulch made our whole front yard stand out.',
      textEs:
        'Steven y su equipo transformaron nuestros arriates invadidos en una sola tarde. Sacaron cada maleza de raíz, los bordes quedaron nítidos y el mulch oscuro renovó toda la fachada.',
    },
    {
      id: 'rev-nfw-02',
      author: 'Daniel R.',
      location: 'St. Augustine Beach, FL',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Best mulching company in St. Augustine by far. They showed up on time, cleared out stubborn dollarweed and torpedo grass from every bed, and spread fresh cypress mulch evenly around our palms.',
      textEs:
        'La mejor empresa de mulching en St. Augustine con diferencia. Llegaron puntuales, retiraron malezas difíciles en cada arriate y esparcieron mulch de ciprés de forma pareja.',
    },
    {
      id: 'rev-nfw-03',
      author: 'Melissa W.',
      location: 'World Golf Village, FL',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'We had North Florida Weeding And Mulching install fresh pine straw under our live oaks and front beds. The tucked edges look super clean and they left the driveway cleaner than when they arrived.',
      textEs:
        'Contratamos a North Florida Weeding And Mulching para instalar pinocha bajo nuestros robles y en la entrada. Los bordes metidos se ven impecables y dejaron el acceso súper limpio.',
    },
    {
      id: 'rev-nfw-04',
      author: 'Gregory P.',
      location: 'Anastasia Island, FL',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Steven gave a fair written estimate after walking the property and never tried to upsell things we did not need. Our shrub trimming, hand weeding, and mulch refresh got an instant compliment from our neighbors.',
      textEs:
        'Steven nos dio un presupuesto justo tras recorrer la propiedad sin intentar vendernos extras innecesarios. La poda, el deshierbe manual y el mulch nuevo recibieron elogios de los vecinos.',
    },
    {
      id: 'rev-nfw-05',
      author: 'Lauren H.',
      location: 'Nocatee, FL',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Our HOA sent a reminder about weeding and fresh mulch before a busy weekend. Steven fit us in quickly, knocked out all the hand weeding, laid weed fabric cleanly, and made our beds look magazine-ready.',
      textEs:
        'Nuestra asociación HOA pidió limpiar y renovar el mulch con poco margen de tiempo. Steven nos hizo espacio rápido, deshierbó todo a mano, puso malla protectora y dejó el jardín de revista.',
    },
    {
      id: 'rev-nfw-06',
      author: 'Thomas B.',
      location: 'Ponte Vedra Beach, FL',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'You can tell right away they care about craftsmanship. No volcano-piling mulch up against tree bark, zero crushed perennials, and sharp bed lines all the way around the backyard patio.',
      textEs:
        'Se nota de inmediato el cuidado en los detalles: sin amontonar mulch contra los troncos, cero plantas maltratadas y líneas de borde muy limpias en todo el patio trasero.',
    },
    {
      id: 'rev-nfw-07',
      author: 'Carmen D.',
      location: 'Davis Shores, FL',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'We needed a full cleanup before listing our home for sale. They cleared months of coastal vines, edged every flower bed, spread dark bark mulch, and hauled all the green waste off site.',
      textEs:
        'Necesitábamos una limpieza total antes de poner la casa en venta. Retiraron meses de enredaderas, perfilaron cada arriate, pusieron mulch oscuro y se llevaron todo el desecho verde.',
    },
    {
      id: 'rev-nfw-08',
      author: 'Kevin M.',
      location: 'Fruit Cove, FL',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Super dependable and hardworking crew. I travel often for work and needed someone trustworthy to get the front and back yard beds cleaned and mulched properly—five stars every time.',
      textEs:
        'Equipo súper confiable y trabajador. Viajo bastante por trabajo y necesitaba a alguien serio para dejar limpios y con mulch los jardines delantero y trasero — cinco estrellas siempre.',
    },
    {
      id: 'rev-nfw-09',
      author: 'Angela C.',
      location: 'Palencia, FL',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Everything promised during the walkthrough was done with pride. Deep weeding, neat shrub pruning, and rich dark mulch that still looks freshly installed weeks later.',
      textEs:
        'Todo lo acordado en la visita se cumplió con esmero. Deshierbe profundo, poda limpia de arbustos y un mulch oscuro que semanas después sigue luciendo recién instalado.',
    },
  ],
  faqs: [
    {
      id: 'faq-area',
      questionEn: 'What areas does North Florida Weeding And Mulching serve?',
      questionEs: '¿Qué zonas atiende North Florida Weeding And Mulching?',
      answerEn:
        'Based in St. Augustine, FL (32080), we serve homeowners, estates, and HOAs across St. Johns County and Northeast Florida — including St. Augustine Beach, Anastasia Island, Vilano Beach, Davis Shores, Ponte Vedra Beach, Nocatee, World Golf Village, Fruit Cove, Julington Creek, and Greater Jacksonville.',
      answerEs:
        'Con base en St. Augustine, FL (32080), atendemos residencias, fincas y HOA en St. Johns County y el noreste de Florida: St. Augustine Beach, Anastasia Island, Vilano Beach, Ponte Vedra Beach, Nocatee, World Golf Village, Fruit Cove, Julington Creek y Jacksonville.',
    },
    {
      id: 'faq-weeding',
      questionEn: 'Do you pull weeds by hand or only spray herbicide?',
      questionEs: '¿Retiran la maleza a mano o solo aplican herbicida?',
      answerEn:
        'We pull weeds thoroughly by hand right down to the root system so unsightly dead stalks are removed completely and desirable flowers stay safe. We also offer clean bed trenching and commercial weed-barrier fabric to slow regrowth.',
      answerEs:
        'Extraemos la maleza a mano desde la raíz para eliminar tallos secos antiestéticos sin dañar tus plantas ornamentales. También ofrecemos zanjado de bordes y tela geotextil antihierba.',
    },
    {
      id: 'faq-mulch-types',
      questionEn: 'What types of mulch and pine straw do you install?',
      questionEs: '¿Qué tipos de mulch y pinocha instalan?',
      answerEn:
        'We install dark shredded hardwood, rich pine bark nuggets and fines, golden or natural cypress mulch, dyed black or brown mulch, and fresh longleaf pine straw — all laid at an even 2"–3" depth.',
      answerEs:
        'Instalamos mulch de madera oscura triturada, corteza de pino, ciprés natural, mulch teñido en negro o marrón y pinocha fresca de aguja larga, siempre con espesor uniforme de 2" a 3".',
    },
    {
      id: 'faq-prep',
      questionEn: 'Do you clean up old leaves, vines, and overgrown shrubs before mulching?',
      questionEs: '¿Limpian hojas viejas, enredaderas y arbustos antes de poner el mulch?',
      answerEn:
        'Yes. Every full bed refresh includes clearing dead leaves, pulling overgrown vines, shaping shrubs upon request, cutting crisp bed edges, blowing off all walkways and driveways, and hauling green waste away.',
      answerEs:
        'Sí. Cada renovación completa incluye retiro de hojas, extracción de enredaderas, poda opcional de arbustos, perfilado limpio de bordes, soplado de accesos y retiro total del desecho vegetal.',
    },
    {
      id: 'faq-pricing',
      questionEn: 'How are weeding and mulching estimates calculated?',
      questionEs: '¿Cómo se calculan los precios de deshierbe y mulching?',
      answerEn:
        'Pricing depends on total bed square footage, current weed density, cubic yards of mulch or bales of pine straw needed, plus any optional edging, shrub trimming, or weed fabric. Our online estimator gives a quick ballpark and Steven Meehan confirms an exact written quote on a free site walk.',
      answerEs:
        'El precio depende del tamaño de los arriates, densidad actual de maleza, yardas de mulch o pacas de pinocha necesarias y extras como perfilado, poda o malla. Nuestra calculadora da un rango preliminar y Steven Meehan confirma el precio exacto en una visita gratis.',
    },
    {
      id: 'faq-contact',
      questionEn: 'How do I book a free walkthrough or reach Steven?',
      questionEs: '¿Cómo agendo una visita gratis o contacto a Steven?',
      answerEn:
        'We work Monday through Saturday from 7:30 AM to 6:00 PM (closed Sundays). Call or text (516) 551-5184, book directly on our interactive calendar, or chat with Hannah right on this page.',
      answerEs:
        'Atendemos de lunes a sábado de 7:30 AM a 6:00 PM (domingos cerrado). Llama al (516) 551-5184, agenda directamente en nuestro calendario en línea o escribe a Hannah desde esta misma página.',
    },
  ],
};

export function createStarterTemplateCms(): SiteCmsData {
  const clone = structuredClone(defaultSiteCms);
  clone.updatedAt = new Date().toISOString();
  return clone;
}

export function interpolateClearingRangeForAcres(
  pricing: CmsPricingConfig,
  density: CmsDensityOption,
  rawAcres: number
): [number, number] {
  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 0.25;
  const minFee = pricing.minimumMobilizationFee || 250;

  if (safeAcres >= 5) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const anchors: Array<{ acres: number; range: [number, number] }> = [];
  for (const lot of pricing.lotSizes) {
    const fixed = density.fixedRates[lot.id];
    if (lot.pricingMode === 'fixed' && fixed && lot.acres > 0 && lot.acres < 5) {
      anchors.push({ acres: lot.acres, range: [fixed[0], fixed[1]] });
    }
  }
  anchors.sort((a, b) => a.acres - b.acres);

  const fiveAcreAnchor: [number, number] = [
    Math.round(density.perAcreRange[0] * 5),
    Math.round(density.perAcreRange[1] * 5),
  ];

  if (anchors.length === 0) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const first = anchors[0];
  if (safeAcres <= first.acres) {
    if (Math.abs(safeAcres - first.acres) < 0.0001) {
      return [Math.max(minFee, first.range[0]), Math.max(minFee, first.range[1])];
    }
    const ratio = safeAcres / first.acres;
    const estMin = Math.max(minFee, Math.round(first.range[0] * ratio));
    const estMax = Math.max(estMin, Math.round(first.range[1] * ratio));
    return [estMin, estMax];
  }

  const allAnchors = [...anchors, { acres: 5, range: fiveAcreAnchor }];
  for (let i = 0; i < allAnchors.length - 1; i++) {
    const lo = allAnchors[i];
    const hi = allAnchors[i + 1];
    if (safeAcres <= hi.acres + 0.0001) {
      if (Math.abs(safeAcres - hi.acres) < 0.0001) {
        return [Math.max(minFee, hi.range[0]), Math.max(minFee, hi.range[1])];
      }
      const span = hi.acres - lo.acres;
      const t = span > 0 ? (safeAcres - lo.acres) / span : 0;
      const estMin = Math.max(minFee, Math.round(lo.range[0] + (hi.range[0] - lo.range[0]) * t));
      const estMax = Math.max(estMin, Math.round(lo.range[1] + (hi.range[1] - lo.range[1]) * t));
      return [estMin, estMax];
    }
  }

  const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
  const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
  return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
}

export function calculateCustomAcreageEstimate(
  pricing: CmsPricingConfig,
  rawAcres: number,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];
  const minFee = pricing.minimumMobilizationFee || 250;

  if (!density) {
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 0.25;
  const [rawBaseMin, rawBaseMax] = interpolateClearingRangeForAcres(pricing, density, safeAcres);
  const baseMin = Math.max(minFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = safeAcres >= 5 && pricing.bulkDiscountRate > 0;
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(minFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: false,
    isPerAcreRate: safeAcres >= 5,
    perAcreRange: density.perAcreRange,
  };
}

export function getDensityPreviewForLot(
  density: CmsDensityOption,
  lot?: CmsLotSizeOption
): { min: number; max: number; isPerAcre: boolean } {
  if (!lot || lot.pricingMode === 'perAcre') {
    return {
      min: density.perAcreRange[0],
      max: density.perAcreRange[1],
      isPerAcre: true,
    };
  }

  const fixed = density.fixedRates[lot.id];
  if (fixed) {
    return {
      min: fixed[0],
      max: fixed[1],
      isPerAcre: false,
    };
  }

  return {
    min: Math.round(density.perAcreRange[0] * lot.acres),
    max: Math.round(density.perAcreRange[1] * lot.acres),
    isPerAcre: false,
  };
}

export function calculateDynamicLotEstimate(
  pricing: CmsPricingConfig,
  lotSizeId: string,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const lot =
    pricing.lotSizes.find((item) => item.id === lotSizeId) ?? pricing.lotSizes[0];
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];

  if (!lot || !density) {
    const minFee = pricing.minimumMobilizationFee || 250;
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const isPerAcreRate = lot.pricingMode === 'perAcre';
  const fixed = density.fixedRates[lot.id];
  const rawBaseMin =
    isPerAcreRate || !fixed
      ? Math.round(density.perAcreRange[0] * lot.acres)
      : fixed[0];
  const rawBaseMax =
    isPerAcreRate || !fixed
      ? Math.round(density.perAcreRange[1] * lot.acres)
      : fixed[1];

  const baseMin = Math.max(pricing.minimumMobilizationFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = Boolean(lot.isBulkDiscountEligible && pricing.bulkDiscountRate > 0);
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(pricing.minimumMobilizationFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: Boolean(lot.isFivePlus),
    isPerAcreRate,
    perAcreRange: density.perAcreRange,
  };
}
