export type CaseCategory =
  | 'Familia'
  | 'Sucesiones'
  | 'Contratos y Notarial'
  | 'Inmobiliario y Civil'
  | 'Penal'
  | 'Laboral';

export interface CaseQuestion {
  id: string;
  label: string;
  type: 'select' | 'text';
  placeholder?: string;
  options?: string[];
}

export interface LegalCase {
  id: string;
  title: string;
  shortTitle: string;
  category: CaseCategory;
  featured?: boolean;
  badge?: string;
  summary: string;
  legalNote: string;
  estimatedTime: string;
  keywords: string[];
  questions: CaseQuestion[];
}

export const CASE_CATEGORIES: Array<'Todos' | CaseCategory> = [
  'Todos',
  'Familia',
  'Sucesiones',
  'Contratos y Notarial',
  'Inmobiliario y Civil',
  'Penal',
  'Laboral',
];

export const LEGAL_CASES: LegalCase[] = [
  {
    id: 'demanda-alimentos',
    title: 'Demanda de Pensión de Alimentos',
    shortTitle: 'Demanda de Alimentos',
    category: 'Familia',
    featured: true,
    badge: 'Más solicitado',
    summary:
      'Inicia tu demanda de alimentos aunque el padre no esté en planilla ni tenga boletas de pago. Proceso exonerado de tasas judiciales.',
    legalNote: 'Hasta el 60% de ingresos (Art. 648 CPC y Art. 481 Código Civil).',
    estimatedTime: 'Orientación hoy mismo',
    keywords: [
      'alimentos',
      'pension',
      'pensión',
      'hijo',
      'hijos',
      'padre',
      'planilla',
      'boletas',
      'manutencion',
      'manutención',
      'demanda',
      'familia',
      'no me pasa',
      'niño',
    ],
    questions: [
      {
        id: 'situacion_laboral',
        label: '¿Cómo trabaja el obligado (padre/madre)?',
        type: 'select',
        options: [
          'En planilla / trabajo formal',
          'Trabajo independiente / informal',
          'No sé exactamente dónde trabaja',
          'Tiene negocio propio o empresa',
        ],
      },
      {
        id: 'cantidad_hijos',
        label: '¿Para cuántos hijos es la pensión?',
        type: 'select',
        options: ['1 hijo(a)', '2 hijos', '3 o más hijos', 'Hijo mayor estudiando'],
      },
      {
        id: 'tiene_partida',
        label: '¿Cuentas con partida de nacimiento reconocida?',
        type: 'select',
        options: [
          'Sí, ya está reconocido(a)',
          'No está reconocido(a) aún (necesito filiación)',
          'No estoy seguro(a)',
        ],
      },
    ],
  },
  {
    id: 'incumplimiento-redam',
    title: 'Cobro de Pensiones Atrasadas, REDAM y Denuncia Penal',
    shortTitle: 'Incumplimiento / REDAM',
    category: 'Familia',
    featured: true,
    badge: 'Alta prioridad',
    summary:
      'Si ya tienes sentencia o acta de conciliación y dejó de pagar, ejecutamos devengados, inscripción en el REDAM y denuncia por omisión.',
    legalNote: 'Ley N.° 28970 (REDAM) y Art. 149 del Código Penal.',
    estimatedTime: 'Acción inmediata',
    keywords: [
      'redam',
      'deuda',
      'devengados',
      'no paga',
      'dejo de pagar',
      'omision',
      'omisión',
      'asistencia familiar',
      'carcel',
      'cárcel',
      'denuncia penal',
      'pension',
      'alimentos',
      'liquidacion',
    ],
    questions: [
      {
        id: 'documento_previo',
        label: '¿Con qué documento se fijó la pensión?',
        type: 'select',
        options: [
          'Sentencia judicial',
          'Acta de conciliación',
          'Acuerdo de palabra (sin documento)',
        ],
      },
      {
        id: 'meses_atraso',
        label: '¿Cuántos meses de atraso acumula aproximadamente?',
        type: 'select',
        options: ['1 a 3 meses', '4 a 6 meses', '7 a 12 meses', 'Más de 1 año'],
      },
    ],
  },
  {
    id: 'sucesion-intestada',
    title: 'Sucesión Intestada (Declaratoria de Herederos)',
    shortTitle: 'Sucesión Intestada',
    category: 'Sucesiones',
    featured: true,
    badge: 'Más solicitado',
    summary:
      'Tramita la declaratoria de herederos ante notaría o juzgado e inscríbela en SUNARP para disponer legalmente de inmuebles, cuentas o vehículos.',
    legalNote: 'Vía notarial rápida o judicial con inscripción en Registros Públicos.',
    estimatedTime: 'Evaluación en el día',
    keywords: [
      'sucesion',
      'sucesión',
      'intestada',
      'herencia',
      'herederos',
      'fallecio',
      'falleció',
      'testamento',
      'sunarp',
      'declaratoria',
      'casa heredada',
      'propiedad',
      'padres',
    ],
    questions: [
      {
        id: 'acuerdo_herederos',
        label: '¿Los herederos están de acuerdo con el trámite?',
        type: 'select',
        options: [
          'Sí, todos estamos de acuerdo',
          'Hay desacuerdo o conflicto entre herederos',
          'Soy heredero único',
          'No estoy seguro(a)',
        ],
      },
      {
        id: 'bienes_herencia',
        label: '¿Qué bienes se desean heredar?',
        type: 'select',
        options: [
          'Casa, departamento o terreno',
          'Cuentas bancarias / AFP / ONP',
          'Vehículo(s)',
          'Varios bienes (inmuebles y cuentas)',
        ],
      },
    ],
  },
  {
    id: 'minuta-compraventa',
    title: 'Minutas de Compraventa y Contratos',
    shortTitle: 'Minuta de Compraventa',
    category: 'Contratos y Notarial',
    featured: true,
    badge: 'Más solicitado',
    summary:
      'Redacción y firma de abogado para minutas de compraventa de inmuebles, terrenos, anticipos de legítima, donaciones y contratos seguros.',
    legalNote: 'Revisión registral preventiva para evitar estafas o cargas ocultas.',
    estimatedTime: 'Entrega en 24 – 48h',
    keywords: [
      'minuta',
      'compraventa',
      'compra venta',
      'contrato',
      'casa',
      'terreno',
      'departamento',
      'inmueble',
      'notaria',
      'notaría',
      'escritura',
      'vender',
      'comprar',
      'donacion',
      'anticipo',
    ],
    questions: [
      {
        id: 'tipo_contrato',
        label: '¿Qué documento necesitas redactar o revisar?',
        type: 'select',
        options: [
          'Minuta de compraventa de inmueble / terreno',
          'Anticipo de legítima o donación',
          'Contrato de arrendamiento (alquiler)',
          'Reconocimiento de deuda / préstamo',
          'Otro contrato civil o comercial',
        ],
      },
      {
        id: 'estado_registral',
        label: '¿El bien está inscrito en SUNARP?',
        type: 'select',
        options: ['Sí, tiene partida registral', 'No / solo posesión', 'No estoy seguro(a)'],
      },
    ],
  },
  {
    id: 'cartas-notariales',
    title: 'Redacción y Envío de Cartas Notariales',
    shortTitle: 'Cartas Notariales',
    category: 'Contratos y Notarial',
    featured: true,
    badge: 'Trámite rápido',
    summary:
      'Cartas notariales con sustento jurídico sólido para cobro de deudas, desalojo de inquilinos, resolución de contratos o rectificaciones.',
    legalNote: 'Documento con fecha cierta y valor probatorio ante cualquier proceso.',
    estimatedTime: 'Redacción el mismo día',
    keywords: [
      'carta',
      'notarial',
      'carta notarial',
      'cobro',
      'deuda',
      'inquilino',
      'intimacion',
      'intimación',
      'requerimiento',
      'incumplimiento',
      'contrato',
      'rectificacion',
    ],
    questions: [
      {
        id: 'motivo_carta',
        label: '¿Cuál es el motivo principal de la carta notarial?',
        type: 'select',
        options: [
          'Exigir pago de deuda o dinero prestado',
          'Desalojo / entrega de inmueble por inquilino',
          'Resolución o incumplimiento de contrato',
          'Reclamo laboral o empresarial',
          'Rectificación / difamación / otro motivo',
        ],
      },
    ],
  },
  {
    id: 'aumento-reduccion-alimentos',
    title: 'Aumento, Reducción o Exoneración de Alimentos',
    shortTitle: 'Modificar Pensión',
    category: 'Familia',
    summary:
      'Actualiza el monto de una pensión vigente cuando cambian las necesidades del hijo o la capacidad económica del obligado, o solicita exoneración.',
    legalNote: 'Procede con nueva evaluación de ingresos y carga familiar.',
    estimatedTime: 'Evaluación hoy',
    keywords: [
      'aumento',
      'reduccion',
      'reducción',
      'exoneracion',
      'exoneración',
      'bajar pension',
      'subir pension',
      'mayor de edad',
      'alimentos',
      'prorrateo',
    ],
    questions: [
      {
        id: 'tipo_modificacion',
        label: '¿Qué trámite deseas solicitar?',
        type: 'select',
        options: [
          'Aumento de pensión de alimentos',
          'Reducción de pensión de alimentos',
          'Exoneración (hijo mayor de edad / independiente)',
          'Prorrateo de alimentos',
        ],
      },
    ],
  },
  {
    id: 'divorcio',
    title: 'Divorcio Rápido (Mutuo Acuerdo o por Causal)',
    shortTitle: 'Divorcio',
    category: 'Familia',
    summary:
      'Gestionamos tu divorcio por vía notarial/municipal (separación convencional) o judicial por causal, protegiendo bienes e hijos.',
    legalNote: 'Desde 2 años de matrimonio para separación convencional rápida.',
    estimatedTime: 'Evaluación hoy',
    keywords: [
      'divorcio',
      'separacion',
      'separación',
      'matrimonio',
      'esposo',
      'esposa',
      'mutuo acuerdo',
      'causal',
      'bienes',
      'sociedad conyugal',
    ],
    questions: [
      {
        id: 'modalidad_divorcio',
        label: '¿Existe acuerdo con tu cónyuge?',
        type: 'select',
        options: [
          'Sí, ambos estamos de acuerdo (divorcio rápido)',
          'No hay acuerdo / está ausente (vía judicial)',
          'Aún no lo hemos conversado',
        ],
      },
      {
        id: 'hijos_bienes',
        label: '¿Tienen hijos menores o bienes en común?',
        type: 'select',
        options: [
          'Ni hijos menores ni bienes en común',
          'Solo hijos menores',
          'Solo bienes en común',
          'Hijos menores y bienes en común',
        ],
      },
    ],
  },
  {
    id: 'tenencia-visitas',
    title: 'Tenencia, Régimen de Visitas y Permiso de Viaje',
    shortTitle: 'Tenencia y Visitas',
    category: 'Familia',
    summary:
      'Defendemos el bienestar de tus hijos mediante conciliación o demanda de tenencia exclusiva/compartida, régimen de visitas o autorización de viaje.',
    legalNote: 'Basado en el interés superior del niño y la Ley N.° 31590.',
    estimatedTime: 'Evaluación hoy',
    keywords: [
      'tenencia',
      'visitas',
      'regimen',
      'régimen',
      'custodia',
      'viaje',
      'permiso',
      'hijo',
      'hijos',
      'no me deja ver',
    ],
    questions: [
      {
        id: 'necesidad_familia',
        label: '¿Qué necesitas gestionar?',
        type: 'select',
        options: [
          'Tenencia exclusiva o compartida',
          'Régimen de visitas para ver a mi hijo(a)',
          'Autorización judicial de viaje al exterior',
          'Variación de tenencia',
        ],
      },
    ],
  },
  {
    id: 'desalojo-inmobiliario',
    title: 'Desalojo, Prescripción y Saneamiento de Propiedades',
    shortTitle: 'Desalojo e Inmuebles',
    category: 'Inmobiliario y Civil',
    summary:
      'Recupera tu inmueble ante inquilinos morosos u ocupantes precarios, o regulariza la propiedad mediante prescripción adquisitiva y titulación.',
    legalNote: 'Desalojo con allanamiento futuro, ocupante precario y saneamiento SUNARP.',
    estimatedTime: 'Evaluación hoy',
    keywords: [
      'desalojo',
      'inquilino',
      'alquiler',
      'moroso',
      'precario',
      'casa',
      'terreno',
      'prescripcion',
      'prescripción',
      'titulo',
      'título',
      'propiedad',
      'sunarp',
      'saneamiento',
    ],
    questions: [
      {
        id: 'tipo_inmueble',
        label: '¿Cuál es tu situación inmobiliaria?',
        type: 'select',
        options: [
          'Inquilino no paga o no quiere salir',
          'Ocupante sin contrato (precario / invasión)',
          'Prescripción adquisitiva / titulación de terreno',
          'Independización o saneamiento registral',
        ],
      },
    ],
  },
  {
    id: 'defensa-penal',
    title: 'Defensa Penal, Denuncias y Medidas de Protección',
    shortTitle: 'Defensa Penal',
    category: 'Penal',
    summary:
      'Asistencia legal ante comisarías, Fiscalía y juzgados penales. Redacción de denuncias, defensa en investigaciones y medidas de protección.',
    legalNote: 'Atención urgente ante citaciones fiscales o policiales.',
    estimatedTime: 'Atención prioritaria',
    keywords: [
      'penal',
      'denuncia',
      'fiscalia',
      'fiscalía',
      'comisaria',
      'comisaría',
      'policia',
      'policía',
      'estafa',
      'robo',
      'violencia',
      'proteccion',
      'protección',
      'citacion',
      'delito',
    ],
    questions: [
      {
        id: 'rol_penal',
        label: '¿En qué situación te encuentras?',
        type: 'select',
        options: [
          'Quiero presentar una denuncia',
          'Recibí una citación de Fiscalía o Comisaría',
          'Solicito medidas de protección (violencia familiar)',
          'Necesito defensa en un proceso penal en curso',
        ],
      },
    ],
  },
  {
    id: 'derecho-laboral',
    title: 'Despido Arbitrario y Beneficios Laborales',
    shortTitle: 'Laboral / Despido',
    category: 'Laboral',
    summary:
      'Reclama tu liquidación, CTS, vacaciones, gratificaciones o indemnización por despido arbitrario ante SUNAFIL o el Poder Judicial.',
    legalNote: 'Cálculo de beneficios sociales y defensa de derechos laborales.',
    estimatedTime: 'Evaluación hoy',
    keywords: [
      'laboral',
      'despido',
      'arbitrario',
      'trabajo',
      'liquidacion',
      'liquidación',
      'cts',
      'sunafil',
      'sueldo',
      'gratificacion',
      'vacaciones',
      'empleador',
    ],
    questions: [
      {
        id: 'tipo_laboral',
        label: '¿Cuál es el problema laboral?',
        type: 'select',
        options: [
          'Despido arbitrario o injustificado',
          'No me pagan liquidación / CTS / beneficios',
          'Trabajo sin planilla (desnaturalización)',
          'Hostilidad laboral o denuncia en SUNAFIL',
        ],
      },
    ],
  },
  {
    id: 'otro-caso',
    title: 'Otro Caso o Consulta Legal Personalizada',
    shortTitle: 'Otro Caso Legal',
    category: 'Inmobiliario y Civil',
    summary:
      '¿Tu situación no aparece en la lista? Cuéntanos brevemente tu caso y un abogado de C. Legal te orientará directamente por WhatsApp.',
    legalNote: 'Derecho civil, administrativo, cobranzas, Indecopi y más.',
    estimatedTime: 'Orientación hoy mismo',
    keywords: [
      'otro',
      'consulta',
      'asesoria',
      'asesoría',
      'abogado',
      'indecopi',
      'cobranza',
      'demanda',
      'tramite',
      'trámite',
      'general',
    ],
    questions: [
      {
        id: 'tema_libre',
        label: '¿Sobre qué tema es tu consulta?',
        type: 'text',
        placeholder: 'Ej: Cobro de deuda, rectificación de partida, Indecopi...',
      },
    ],
  },
];

export const FAQ_ITEMS = [
  {
    q: '¿Puedo iniciar una demanda de alimentos si el padre no está en planilla ni tiene boletas?',
    a: 'Sí. En el Perú no necesitas que el padre esté en planilla ni presentar boletas de pago. Con la partida de nacimiento de tu hijo el juez fija la pensión igual, y además el proceso de alimentos está exonerado de tasas judiciales.',
  },
  {
    q: '¿Cuánto le corresponde de pensión de alimentos a mi hijo en el Perú?',
    a: 'No existe un monto fijo igual para todos. La ley peruana permite fijar hasta el 60% de los ingresos del obligado (Art. 648 CPC), incluyendo sueldo, gratificaciones y utilidades. El juez evalúa 3 criterios (Art. 481 del Código Civil): necesidades del hijo, capacidad económica del padre y cuántas cargas familiares tiene.',
  },
  {
    q: '¿Qué pasa si el padre deja de pagar la pensión fijada por el juez?',
    a: 'No es solo una deuda civil. Puede ser inscrito en el REDAM (Registro de Deudores Alimentarios Morosos, Ley N.° 28970), lo que afecta créditos bancarios y cuentas, y si persiste el incumplimiento enfrenta denuncia penal por omisión a la asistencia familiar (Art. 149 del Código Penal), sancionada incluso con pena privativa de libertad.',
  },
  {
    q: '¿Atienden casos fuera de Lima?',
    a: 'Sí, atendemos en todo el Perú. Gracias a la Mesa de Partes Electrónica del Poder Judicial, audiencias virtuales y coordinaciones notariales, llevamos trámites y asesorías para clientes en cualquier región del país e incluso peruanos en el extranjero.',
  },
  {
    q: '¿Cómo funciona la consulta al llenar el formulario?',
    a: 'Al seleccionar tu caso y completar el formulario, nuestro sistema organiza automáticamente los datos clave de tu consulta y te redirige a nuestro WhatsApp oficial con el mensaje listo para enviar. Así el abogado revisa tu situación sin hacerte perder tiempo repitiendo información.',
  },
];
