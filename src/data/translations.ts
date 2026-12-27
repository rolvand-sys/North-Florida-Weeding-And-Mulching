export type Language = 'en' | 'es';

export interface ScopeChip {
  label: string;
  line: string;
}

export interface StandardTermItem {
  title: string;
  body: string;
}

export interface TranslationSchema {
  nav: {
    estimator: string;
    schedule: string;
    services: string;
    ourWork: string;
    reviews: string;
    faq: string;
    callNow: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    googleReviewsSuffix: string;
    serviceFocusLabel: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    locationLabel: string;
    locationPlaceholder: string;
    acreageLabel: string;
    acreageOptions: string[];
    submitButton: string;
    validationError: string;
    successTitle: string;
    successMessage: string;
    successReset: string;
  };
  estimator: {
    step1Title: string;
    customAcreageLabel: string;
    customAcreagePlaceholder: string;
    customAcreageHint: string;
    quickPresetsLabel: string;
    acresUnitSingular: string;
    acresUnitPlural: string;
    step2Title: string;
    step3Title: string;
    step3Optional: string;
    outputTitle: string;
    baseClearingLabel: string;
    addonsRowLabel: string;
    perAcreSuffix: string;
    estimateNoteTitle: string;
    estimateNoteBody: string;
    estimateNoteAssistantCta: string;
    estimateNoteCalendarCta: string;
    mobileAddonsShort: string;
    mobileJumpToSummary: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    addressLabel: string;
    addressPlaceholder: string;
    timelineLabel: string;
    timelineOptions: string[];
    lockSubmitButton: string;
    validationError: string;
    confirmedTitle: string;
    confirmedSubtitle: string;
    summaryAcreage: string;
    summaryDensity: string;
    summaryAddons: string;
    noAddonsSelected: string;
    summaryEstimate: string;
    summaryContact: string;
    summaryTimeline: string;
    adjustEstimateAction: string;
  };
  gallery: {
    zoomLabel: string;
    fallbackLabel: string;
    closeLightbox: string;
    prevPhoto: string;
    nextPhoto: string;
  };
  reviews: {
    googleBadge: string;
  };
  footer: {
    contactTitle: string;
    hoursTitle: string;
    serviceAreaTitle: string;
    navigationTitle: string;
    ownerAgendaButton: string;
    contractorToolButton: string;
  };
  contractorTool: {
    pinModalTitle: string;
    pinModalSubtitle: string;
    closePinModal: string;
    pinLabel: string;
    pinError: string;
    unlockButton: string;
    generatorTitle: string;
    fieldQuoteLabel: string;
    downloadPdfButton: string;
    lockButton: string;
    closeGenerator: string;
    tabEdit: string;
    tabPreview: string;
    clientNameLabel: string;
    clientNamePlaceholder: string;
    clientNameFallback: string;
    clientContactLabel: string;
    clientContactPlaceholder: string;
    clientContactFallback: string;
    propertyAddressLabel: string;
    propertyAddressPlaceholder: string;
    propertyAddressFallback: string;
    parcelLocationLabel: string;
    acreageLabel: string;
    acreagePlaceholder: string;
    estimatedAreaPrefix: string;
    tbdLabel: string;
    validForLabel: string;
    validForPlaceholder: string;
    validForPrefix: string;
    validPrefix: string;
    scopeLabel: string;
    tapChipsHint: string;
    scopeChips: ScopeChip[];
    scopePlaceholder: string;
    scopeFallback: string;
    detailedScopeHeading: string;
    totalPriceLabel: string;
    depositPercentLabel: string;
    depositDueLabel: string;
    balanceDueLabel: string;
    termsIncludedNote: string;
    serviceAreaPrefix: string;
    proposalHeading: string;
    quoteNumberPrefix: string;
    issuedLabel: string;
    preparedForLabel: string;
    quoteSummaryHeading: string;
    totalQuotedPriceLabel: string;
    depositDuePrefix: string;
    balanceUponCompletionLabel: string;
    standardTermsHeading: string;
    standardTerms: StandardTermItem[];
    clientSignatureLabel: string;
    dateLabel: string;
    preparedByPrefix: string;
    licensedContractorNote: string;
    authorizedContractorLabel: string;
  };
}

export const translations: Record<Language, TranslationSchema> = {
  en: {
    nav: {
      estimator: 'Bed Estimator',
      schedule: 'Site Visit',
      services: 'Services',
      ourWork: 'Our Work',
      reviews: 'Reviews',
      faq: 'FAQ',
      callNow: 'Call',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      googleReviewsSuffix: 'Google Reviews',
      serviceFocusLabel: 'Requested Service',
      nameLabel: 'Your Name',
      namePlaceholder: 'e.g. Rachel Foster',
      phoneLabel: 'Phone Number',
      phonePlaceholder: '(516) 555-0199',
      locationLabel: 'Property Address or Neighborhood',
      locationPlaceholder: 'e.g. St. Augustine, FL or Nocatee',
      acreageLabel: 'Property / Yard Size',
      acreageOptions: [
        'Under 1/4 Acre (Front/Back Beds)',
        '1/4 – 1/2 Acre Residential Yard',
        '1/2 – 1 Acre Coastal Lot',
        '1 – 2 Acres Estate Grounds',
        '2+ Acres / HOA / Commercial',
      ],
      submitButton: 'Get Your Free Quote',
      validationError: 'Please enter your name, a valid phone number, and property location.',
      successTitle: 'Quote Request Received',
      successMessage:
        'Thank you! Steven and the North Florida Weeding And Mulching team will review your project details and follow up shortly — or call us at (516) 551-5184.',
      successReset: 'Submit another project',
    },
    estimator: {
      step1Title: '1. Select Your Property or Lot Size',
      customAcreageLabel: 'Lot Size in Acres (decimals supported, e.g. 0.50)',
      customAcreagePlaceholder: 'e.g. 0.50',
      customAcreageHint: 'Enter any property size from 0.10 to 50 acres, or tap a quick preset below.',
      quickPresetsLabel: 'Quick presets',
      acresUnitSingular: 'Acre',
      acresUnitPlural: 'Acres',
      step2Title: '2. Select Weeding Intensity & Mulch Scope',
      step3Title: '3. Optional Add-Ons',
      step3Optional: 'Optional',
      outputTitle: 'Estimated Project Investment',
      baseClearingLabel: 'Weeding & Mulching',
      addonsRowLabel: 'Selected Add-Ons',
      perAcreSuffix: '/ acre',
      estimateNoteTitle: 'Important Clarifying Note',
      estimateNoteBody:
        'These figures are preliminary estimated prices only. A quick on-site evaluation is required to measure bed square footage and confirm exact mulch or pine straw cubic yardage. You can book your free walkthrough directly with Hannah, our virtual assistant, or using the calendar right below.',
      estimateNoteAssistantCta: 'Book with Hannah (AI Assistant)',
      estimateNoteCalendarCta: 'Go to Booking Calendar',
      mobileAddonsShort: 'add-ons',
      mobileJumpToSummary: 'View Summary',
      nameLabel: 'Full Name',
      namePlaceholder: 'e.g. Mark Miller',
      phoneLabel: 'Phone Number',
      phonePlaceholder: '(516) 555-0142',
      addressLabel: 'Property Address / Neighborhood',
      addressPlaceholder: 'St. Augustine, FL / St. Johns County',
      timelineLabel: 'Preferred Timeline',
      timelineOptions: [
        'As soon as possible (This week)',
        'Within 2 – 4 weeks',
        'Planning / Seasonal refresh (1–3 months)',
      ],
      lockSubmitButton: 'Lock In Estimate & Request Site Visit',
      validationError: 'Please enter your name, a valid 7+ digit phone number, and property address.',
      confirmedTitle: 'Estimate Locked & Logged',
      confirmedSubtitle:
        'North Florida Weeding And Mulching will review your yard details and follow up to coordinate your free on-site walkthrough.',
      summaryAcreage: 'Property Size',
      summaryDensity: 'Scope',
      summaryAddons: 'Add-Ons',
      noAddonsSelected: 'None selected',
      summaryEstimate: 'Estimated Range',
      summaryContact: 'Contact Details',
      summaryTimeline: 'Timeline',
      adjustEstimateAction: 'Adjust Estimate Parameters',
    },
    gallery: {
      zoomLabel: 'Enlarge project photo',
      fallbackLabel: 'North Florida Weeding And Mulching',
      closeLightbox: 'Close photo viewer',
      prevPhoto: 'Previous photo',
      nextPhoto: 'Next photo',
    },
    reviews: {
      googleBadge: 'Google Review',
    },
    footer: {
      contactTitle: 'Contact & Base',
      hoursTitle: 'Service Hours',
      serviceAreaTitle: 'Service Area',
      navigationTitle: 'Quick Links',
      ownerAgendaButton: 'Owner Agenda',
      contractorToolButton: 'Field Quote PDF',
    },
    contractorTool: {
      pinModalTitle: 'Contractor Field Quote Access',
      pinModalSubtitle: 'Enter your 4-digit PIN to create or print a client proposal PDF.',
      closePinModal: 'Close PIN dialog',
      pinLabel: 'Contractor PIN',
      pinError: 'Invalid contractor PIN. Please verify and try again.',
      unlockButton: 'Unlock Field Quote Tool',
      generatorTitle: 'Field Quote & Proposal Builder',
      fieldQuoteLabel: 'Field Quote',
      downloadPdfButton: 'Print / Save PDF',
      lockButton: 'Lock Tool',
      closeGenerator: 'Close quote builder',
      tabEdit: 'Edit Details',
      tabPreview: 'Proposal Preview',
      clientNameLabel: 'Client Name',
      clientNamePlaceholder: 'e.g. Thomas Ward',
      clientNameFallback: 'Homeowner',
      clientContactLabel: 'Client Phone / Email',
      clientContactPlaceholder: '(516) 555-0188',
      clientContactFallback: 'Phone / Email on file',
      propertyAddressLabel: 'Property Address / Community',
      propertyAddressPlaceholder: 'St. Augustine / Ponte Vedra / Nocatee, FL',
      propertyAddressFallback: 'Property location TBD',
      parcelLocationLabel: 'Project Site',
      acreageLabel: 'Lot / Bed Scope Size',
      acreagePlaceholder: 'e.g. 1/2 Acre Residential Beds',
      estimatedAreaPrefix: 'Project Scope',
      tbdLabel: 'TBD',
      validForLabel: 'Quote Valid For',
      validForPlaceholder: '14 Days',
      validForPrefix: 'Valid for',
      validPrefix: 'Valid',
      scopeLabel: 'Scope of Work',
      tapChipsHint: 'Tap chips to insert',
      scopeChips: [
        {
          label: 'Deep Hand Weeding',
          line: '• Root-level hand weeding across all flower beds, palm rings & walkway borders.',
        },
        {
          label: 'Mulch Installation',
          line: '• Even 2"–3" installation of dark hardwood / cypress / pine bark mulch with driveway blow-off.',
        },
        {
          label: 'Longleaf Pine Straw',
          line: '• Fresh longleaf pine straw laid & hand-tucked neatly along oak islands and shade beds.',
        },
        {
          label: 'Edging & Weed Barrier',
          line: '• Hand-cut crisp bed edging trench & breathable commercial-grade weed fabric install.',
        },
        {
          label: 'Trimming & Cleanup',
          line: '• Ornamental shrub pruning, vine clearing & green-waste haul-off.',
        },
      ],
      scopePlaceholder:
        'Describe hand weeding, mulch type & depth, pine straw, bed edging, shrub trimming, or yard cleanup...',
      scopeFallback:
        'Hand weeding, mulch or pine straw installation, crisp bed edging, and yard cleanup per walkthrough.',
      detailedScopeHeading: 'Detailed Scope of Work',
      totalPriceLabel: 'Total Quoted Price ($)',
      depositPercentLabel: 'Deposit (%)',
      depositDueLabel: 'Deposit Due',
      balanceDueLabel: 'Balance Upon Completion',
      termsIncludedNote:
        'Standard St. Johns County weeding, mulching & bed care terms included automatically.',
      serviceAreaPrefix: 'Service Area',
      proposalHeading: 'Written Estimate & Proposal',
      quoteNumberPrefix: 'Quote #',
      issuedLabel: 'Issued',
      preparedForLabel: 'Prepared For',
      quoteSummaryHeading: 'Investment Summary',
      totalQuotedPriceLabel: 'Total Quoted Investment',
      depositDuePrefix: 'Deposit Due to Schedule',
      balanceUponCompletionLabel: 'Balance Due Upon Completion',
      standardTermsHeading: 'Standard Weeding, Mulching & Yard Care Terms',
      standardTerms: [
        {
          title: 'Irrigation & Underground Lines:',
          body: 'Client will note any shallow drip lines, low-voltage landscape wiring, invisible fence cables, or fragile sprinkler heads prior to bed edging and weeding.',
        },
        {
          title: 'Materials & Bed Coverage:',
          body: 'Scope includes weeding, mulch or pine straw materials, edging, or pruning strictly as listed above. Additional beds or extra cubic yards requested on site will be approved prior to install.',
        },
        {
          title: 'Access & HOA Coordination:',
          body: 'Unlocked gate access for wheelbarrows and mulch staging near driveway is appreciated. Color/material choices matching HOA guidelines are confirmed in advance.',
        },
        {
          title: 'Weather & Payment Terms:',
          body: 'Scheduling may adjust for heavy rain to protect fresh beds and turf. Balance is due upon walkthrough and completion of work.',
        },
      ],
      clientSignatureLabel: 'Client Signature',
      dateLabel: 'Date',
      preparedByPrefix: 'Prepared by',
      licensedContractorNote:
        'North Florida Weeding and Mulching LLC · St. Augustine, FL 32080 · (516) 551-5184',
      authorizedContractorLabel: 'Owner / Lead Specialist',
    },
  },
  es: {
    nav: {
      estimator: 'Cotizador',
      schedule: 'Agendar Visita',
      services: 'Servicios',
      ourWork: 'Trabajos',
      reviews: 'Reseñas',
      faq: 'Preguntas',
      callNow: 'Llamar',
      openMenu: 'Abrir menú de navegación',
      closeMenu: 'Cerrar menú de navegación',
    },
    hero: {
      googleReviewsSuffix: 'Reseñas en Google',
      serviceFocusLabel: 'Servicio Solicitado',
      nameLabel: 'Tu Nombre',
      namePlaceholder: 'Ej. Laura Mendoza',
      phoneLabel: 'Número de Teléfono',
      phonePlaceholder: '(516) 555-0199',
      locationLabel: 'Dirección o Zona de Tu Casa',
      locationPlaceholder: 'Ej. St. Augustine, FL o Nocatee',
      acreageLabel: 'Tamaño del Jardín / Lote',
      acreageOptions: [
        'Menos de 1/4 Acre (Arriates Frontales/Traseros)',
        '1/4 – 1/2 Acre Jardín Residencial',
        '1/2 – 1 Acre Lote Costero',
        '1 – 2 Acres Propiedad Amplia',
        '2+ Acres / HOA / Comercial',
      ],
      submitButton: 'Solicitar Cotización Gratis',
      validationError: 'Por favor ingresa tu nombre, un teléfono válido y la ubicación de la propiedad.',
      successTitle: 'Solicitud Recibida',
      successMessage:
        '¡Gracias! Steven y el equipo de North Florida Weeding And Mulching revisarán los detalles de tu jardín y te contactarán pronto — o llama al (516) 551-5184.',
      successReset: 'Enviar otro proyecto',
    },
    estimator: {
      step1Title: '1. Selecciona el Tamaño de Tu Propiedad',
      customAcreageLabel: 'Tamaño en acres (admite decimales, ej. 0.50)',
      customAcreagePlaceholder: 'Ej. 0.50',
      customAcreageHint: 'Escribe cualquier medida desde 0.10 hasta 50 acres, o toca un tamaño rápido abajo.',
      quickPresetsLabel: 'Tamaños rápidos',
      acresUnitSingular: 'Acre',
      acresUnitPlural: 'Acres',
      step2Title: '2. Nivel de Maleza y Alcance del Mulch',
      step3Title: '3. Servicios Adicionales',
      step3Optional: 'Opcional',
      outputTitle: 'Inversión Estimada del Proyecto',
      baseClearingLabel: 'Deshierbe y Mulching',
      addonsRowLabel: 'Adicionales Seleccionados',
      perAcreSuffix: '/ acre',
      estimateNoteTitle: 'Nota Aclaratoria',
      estimateNoteBody:
        'Estos valores son únicamente precios estimados. Para confirmar el costo exacto hace falta una visita gratuita para medir tus arriates y calcular las yardas de mulch o pinocha, la cual puedes pedir ahora con Hannah, nuestra asistente virtual, o en el calendario de abajo.',
      estimateNoteAssistantCta: 'Reservar con Hannah (Asistente Virtual)',
      estimateNoteCalendarCta: 'Ir al Calendario de Reservas',
      mobileAddonsShort: 'extras',
      mobileJumpToSummary: 'Ver Resumen',
      nameLabel: 'Nombre Completo',
      namePlaceholder: 'Ej. Carlos Méndez',
      phoneLabel: 'Número de Teléfono',
      phonePlaceholder: '(516) 555-0142',
      addressLabel: 'Dirección o Comunidad',
      addressPlaceholder: 'St. Augustine, FL / St. Johns County',
      timelineLabel: 'Fecha Deseada',
      timelineOptions: [
        'Lo antes posible (Esta semana)',
        'En 2 – 4 semanas',
        'Planeación / Renovación estacional (1–3 meses)',
      ],
      lockSubmitButton: 'Fijar Estimado y Solicitar Visita',
      validationError: 'Ingresa tu nombre, teléfono válido de 7+ dígitos y dirección de la propiedad.',
      confirmedTitle: 'Estimado Registrado',
      confirmedSubtitle:
        'North Florida Weeding And Mulching revisará los detalles de tu jardín y te contactará para coordinar la evaluación gratuita en sitio.',
      summaryAcreage: 'Superficie',
      summaryDensity: 'Alcance',
      summaryAddons: 'Adicionales',
      noAddonsSelected: 'Ninguno seleccionado',
      summaryEstimate: 'Rango Estimado',
      summaryContact: 'Datos de Contacto',
      summaryTimeline: 'Plazo',
      adjustEstimateAction: 'Ajustar Parámetros del Estimado',
    },
    gallery: {
      zoomLabel: 'Ampliar foto del proyecto',
      fallbackLabel: 'North Florida Weeding And Mulching',
      closeLightbox: 'Cerrar visor de fotos',
      prevPhoto: 'Foto anterior',
      nextPhoto: 'Foto siguiente',
    },
    reviews: {
      googleBadge: 'Reseña Google',
    },
    footer: {
      contactTitle: 'Contacto y Base',
      hoursTitle: 'Horario de Atención',
      serviceAreaTitle: 'Área de Servicio',
      navigationTitle: 'Navegación',
      ownerAgendaButton: 'Agenda Dueño',
      contractorToolButton: 'PDF Cotización',
    },
    contractorTool: {
      pinModalTitle: 'Acceso para Cotización en Campo',
      pinModalSubtitle: 'Ingresa tu PIN de 4 dígitos para generar e imprimir una propuesta en PDF.',
      closePinModal: 'Cerrar ventana de PIN',
      pinLabel: 'PIN de Contratista',
      pinError: 'PIN incorrecto. Verifica e intenta de nuevo.',
      unlockButton: 'Desbloquear Generador PDF',
      generatorTitle: 'Generador de Propuesta en Campo',
      fieldQuoteLabel: 'Cotización',
      downloadPdfButton: 'Imprimir / Guardar PDF',
      lockButton: 'Bloquear',
      closeGenerator: 'Cerrar generador',
      tabEdit: 'Editar Datos',
      tabPreview: 'Vista Previa PDF',
      clientNameLabel: 'Nombre del Cliente',
      clientNamePlaceholder: 'Ej. Tomás Morales',
      clientNameFallback: 'Propietario',
      clientContactLabel: 'Teléfono / Correo del Cliente',
      clientContactPlaceholder: '(516) 555-0188',
      clientContactFallback: 'Contacto en archivo',
      propertyAddressLabel: 'Dirección / Comunidad',
      propertyAddressPlaceholder: 'St. Augustine / Ponte Vedra / Nocatee, FL',
      propertyAddressFallback: 'Ubicación por confirmar',
      parcelLocationLabel: 'Sitio del Proyecto',
      acreageLabel: 'Área / Alcance',
      acreagePlaceholder: 'Ej. 1/2 Acre Jardines Residenciales',
      estimatedAreaPrefix: 'Alcance del Proyecto',
      tbdLabel: 'Por definir',
      validForLabel: 'Validez de Cotización',
      validForPlaceholder: '14 Días',
      validForPrefix: 'Válida por',
      validPrefix: 'Válida',
      scopeLabel: 'Alcance del Trabajo',
      tapChipsHint: 'Toca para agregar',
      scopeChips: [
        {
          label: 'Deshierbe Manual',
          line: '• Deshierbe profundo desde la raíz en todos los arriates, palmas y caminerías.',
        },
        {
          label: 'Instalación de Mulch',
          line: '• Capa uniforme de 2"–3" de mulch de madera oscura / ciprés / corteza de pino con soplado limpio.',
        },
        {
          label: 'Pinocha Longleaf',
          line: '• Pinocha dorada fresca aplicada y remetida a mano en islas bajo robles y pinos.',
        },
        {
          label: 'Perfilado y Malla',
          line: '• Zanjado limpio de bordes e instalación de malla antihierba geotextil permeable.',
        },
        {
          label: 'Poda y Limpieza',
          line: '• Poda de arbustos ornamentales, retiro de enredaderas y desechos vegetales.',
        },
      ],
      scopePlaceholder:
        'Describe deshierbe manual, tipo de mulch o pinocha, perfilado de bordes, poda o limpieza...',
      scopeFallback:
        'Deshierbe manual, instalación de mulch o pinocha, perfilado limpio y limpieza general según visita.',
      detailedScopeHeading: 'Alcance Detallado del Trabajo',
      totalPriceLabel: 'Precio Total Cotizado ($)',
      depositPercentLabel: 'Anticipo (%)',
      depositDueLabel: 'Anticipo Requerido',
      balanceDueLabel: 'Saldo al Finalizar',
      termsIncludedNote:
        'Incluye términos estándar de deshierbe, mulching y cuidado de jardines en St. Johns County.',
      serviceAreaPrefix: 'Área de Servicio',
      proposalHeading: 'Estimado y Propuesta Escrita',
      quoteNumberPrefix: 'Cotización #',
      issuedLabel: 'Emitida',
      preparedForLabel: 'Preparado Para',
      quoteSummaryHeading: 'Resumen de Inversión',
      totalQuotedPriceLabel: 'Inversión Total Cotizada',
      depositDuePrefix: 'Anticipo para Agendar',
      balanceUponCompletionLabel: 'Saldo al Completar el Trabajo',
      standardTermsHeading: 'Términos y Condiciones Estándar',
      standardTerms: [
        {
          title: 'Riego y Líneas Subterráneas:',
          body: 'El cliente señalará cualquier línea de goteo superficial, cableado de iluminación de jardín o cerca invisible antes de perfilar y deshierbar.',
        },
        {
          title: 'Materiales y Cobertura:',
          body: 'El alcance cubre deshierbe, mulch o pinocha, perfilado o poda según lo detallado arriba. Zonas o yardas adicionales solicitadas en sitio se aprueban previamente.',
        },
        {
          title: 'Acceso y Normas HOA:',
          body: 'Se agradece acceso abierto para carretillas y descarga temporal de material cerca de la entrada. Los tonos aprobados por HOA se confirman antes de instalar.',
        },
        {
          title: 'Clima y Pago:',
          body: 'La programación puede ajustarse ante lluvia intensa para proteger arriates y césped. El saldo final se liquida al revisar y completar el trabajo.',
        },
      ],
      clientSignatureLabel: 'Firma del Cliente',
      dateLabel: 'Fecha',
      preparedByPrefix: 'Preparado por',
      licensedContractorNote:
        'North Florida Weeding and Mulching LLC · St. Augustine, FL 32080 · (516) 551-5184',
      authorizedContractorLabel: 'Propietario / Especialista Principal',
    },
  },
};
