/* ==========================================================================
   DATOS EDITABLES DEL SITIO
   --------------------------------------------------------------------------
   Todo el contenido (textos, links, rutas de video/foto) vive en este archivo.
   No hace falta tocar los componentes para actualizar la web.

   Archivos estáticos: colocalos en /public
     - Foto de perfil  → public/perfil.jpg
     - Video del Pañol → public/videos/panol-demo.mp4
   ========================================================================== */

/* --------------------------------------------------------------------------
   1. DATOS PERSONALES
   -------------------------------------------------------------------------- */
export const profile = {
  name: 'Carlos Suppo',
  brand: 'Carlos Suppo', // texto que aparece en la navbar
  role: 'Operaciones, Análisis de Datos e Implementación con IA',
  location: 'Neuquén, Argentina',
  photo: '/perfil.jpg',
}

/* --------------------------------------------------------------------------
   2. PERFILES / ENFOQUES (parámetro ?perfil= de la URL)
   - key: valor en la URL ('' = todos)
   - pitch: propuesta de valor que se muestra en el Hero
   -------------------------------------------------------------------------- */
export const PROFILES = {
  todos: {
    key: 'todos',
    label: 'Todos los enfoques',
    shortLabel: 'Todos',
    pitch:
      'Combino experiencia real en gestión operativa con análisis de datos e implementación ágil de IA para diseñar sistemas que ordenan procesos, reducen errores y convierten información dispersa en decisiones concretas.',
  },
  operaciones: {
    key: 'operaciones',
    label: 'Operaciones y Gestión',
    shortLabel: 'Operaciones',
    pitch:
      'Digitalizo la operación diaria: trazabilidad de inventario con QR, control de stock y contratos en tiempo real y monitoreo de equipos para anticipar fallas, reduciendo pérdidas, tiempos muertos y dependencia de planillas manuales.',
  },
  datos: {
    key: 'datos',
    label: 'Datos y BI',
    shortLabel: 'Datos y BI',
    pitch:
      'Transformo datos crudos en tableros claros y accionables: desde contratos, stock y telemetría de equipos hasta análisis legislativo, socioeconómico y cartografía electoral, con foco en métricas que realmente guían decisiones.',
  },
}

/* --------------------------------------------------------------------------
   3. CASOS DE ESTUDIO
   - categories: ['operaciones'] | ['datos'] | ['datos', 'operaciones']
   - actions: botones de la tarjeta
       { type: 'video',   label }               → abre modal con video
       { type: 'details', label }               → abre modal con detalles
       { type: 'link',    label, href }         → enlace externo (nueva pestaña)
   - note: aclaración opcional bajo el título (ej. 'Demo con datos ficticios.')
   - video: { src: '/videos/archivo.mp4', poster?: '/imagen.jpg' }
            o { youtubeId: 'dQw4w9WgXcQ' }  (si existe youtubeId, se usa YouTube)
   -------------------------------------------------------------------------- */
export const projects = [
  {
    id: 'panol-qr',
    title: 'Pañol Digital con Trazabilidad QR',
    categories: ['operaciones'],
    type: 'Sistema Privado / Interno',
    visibility: 'private',
    problem:
      'Más de 300 materiales, instrumentos y reactivos de laboratorio y taller controlados a mano: préstamos sin registro, faltantes detectados tarde y reactivos vencidos sin aviso.',
    solution:
      'Aplicación web con etiquetas QR por ítem: retiros y devoluciones se registran escaneando desde el celular, con alertas de stock bajo y vencimientos, y un asistente de IA que genera informes de auditoría y reposición.',
    impact:
      'Trazabilidad completa de cada préstamo, inventario actualizado en tiempo real y decisiones de reposición basadas en datos, no en recuentos manuales.',
    tools: ['React', 'Firebase', 'QR', 'IA (Claude)', 'Tailwind CSS'],
    actions: [{ type: 'video', label: 'Ver demostración en video' }],
    video: {
      src: '/videos/panol-demo.mp4',
      poster: '/videos/panol-poster.jpg',
      youtubeId: '', // opcional: si completás esto se usa YouTube en lugar del .mp4
    },
    modalTitle: 'Cómo funciona el Pañol Digital',
    highlights: [
      {
        title: 'Escaneo QR desde el celular',
        text: 'Cada ítem tiene su etiqueta QR. Se escanea con la cámara del teléfono para registrar retiros y devoluciones en segundos.',
      },
      {
        title: 'Trazabilidad de préstamos',
        text: 'Cada movimiento queda asociado a la persona, fecha y hora, generando un historial auditable de quién tiene qué.',
      },
      {
        title: 'Stock en tiempo real',
        text: 'El inventario se actualiza al instante, con alertas de stock bajo, reactivos por vencer e informes automáticos con IA.',
      },
    ],
  },
  {
    id: 'tableros-contratos-stock',
    title: 'Tableros de Gestión: Contratos y Stock de Materiales',
    categories: ['datos', 'operaciones'],
    type: 'Solución en vivo',
    visibility: 'live',
    problem:
      'En operaciones industriales (ej. petróleo y gas), el avance de contratos y el stock de materiales se siguen en planillas aisladas: sobreconsumos, facturas trabadas y capital inmovilizado pasan desapercibidos.',
    solution:
      'Dos tableros interactivos con filtros por contratista, estado, período y categoría: uno para contratos y certificaciones, otro para control de materiales.',
    impact:
      'Visión consolidada para anticipar sobreconsumos de contratos, destrabar el circuito de pago y reducir stock inmovilizado u obsoleto.',
    tools: ['Tableros BI', 'Excel / Sheets', 'SQL', 'JavaScript'],
    actions: [
      { type: 'link', label: 'Explorar demo interactiva', href: 'https://demo-datosur-geopark.netlify.app/' },
      { type: 'details', label: 'Ver detalles' },
    ],
    note: 'Demo con datos ficticios.',
    modalTitle: 'Métricas clave de los tableros',
    highlights: [
      {
        title: 'Consumo por contrato',
        text: 'Monto consumido versus monto contratado por contratista, con variación de tarifas en el tiempo.',
      },
      {
        title: 'Circuito HES → factura → pago',
        text: 'Seguimiento de cada certificación (HES) hasta su facturación y pago, para detectar dónde se traba el flujo.',
      },
      {
        title: 'Cobertura e inmovilizado',
        text: 'Cobertura de stock frente al plazo de entrega, stock inmovilizado y material candidato a baja.',
      },
    ],
  },
  {
    id: 'telemetria-flota',
    title: 'Telemetría de Flota y Detección Temprana de Fallas',
    categories: ['datos', 'operaciones'],
    type: 'Solución en vivo',
    visibility: 'live',
    problem:
      'Motogeneradores, motocompresores y autoelevadores generan miles de lecturas de sensores, pero las fallas se detectan recién cuando el equipo ya se detuvo.',
    solution:
      'Tablero de flota con disponibilidad, energía y gas producidos, más un índice de salud por equipo calculado con un modelo de IA que detecta desvíos según carga y temperatura.',
    impact:
      'Alertas tempranas antes de la parada forzada, diferenciando fallas del equipo de fallas del instrumento, para planificar el mantenimiento.',
    tools: ['Python', 'Machine Learning', 'Tableros BI', 'Telemetría'],
    actions: [
      { type: 'link', label: 'Explorar demo interactiva', href: 'https://telemetria-demo-suppo.netlify.app/' },
      { type: 'details', label: 'Ver detalles' },
    ],
    note: 'Demo con datos simulados.',
    modalTitle: 'Cómo funciona el monitoreo de flota',
    highlights: [
      {
        title: 'Disponibilidad real',
        text: 'Horas operando sobre horas del período menos paradas programadas, por equipo y para toda la flota.',
      },
      {
        title: 'Índice de salud con IA',
        text: 'Un modelo aprende el comportamiento normal de cada equipo y marca alerta cuando el índice cae bajo el umbral.',
      },
      {
        title: 'Sensor clavado',
        text: 'Una regla separada detecta lecturas constantes: falla del instrumento, no del equipo, para no generar falsas alarmas.',
      },
    ],
  },
  {
    id: 'mapeo-electoral-centenario',
    title: 'Monitor y Cartografía Electoral: Centenario 2027',
    categories: ['datos'],
    type: 'Análisis Territorial / Público',
    visibility: 'public',
    problem:
      'Las encuestas y escenarios electorales locales suelen presentarse en tablas difíciles de leer, sin lectura territorial.',
    solution:
      'Mapa interactivo de Centenario con vistas de encuestas y simulación de escenarios, para ver cómo cambia el resultado según el territorio.',
    impact:
      'Lectura territorial clara para planificar estrategia, priorizar zonas y comunicar escenarios de forma visual.',
    tools: ['Cartografía / GIS', 'JavaScript', 'Simulación', 'Ciencia Política'],
    actions: [
      { type: 'link', label: 'Ver tablero en vivo', href: 'https://simulador-electoral-centenario-2027.netlify.app/' },
    ],
    note: 'Datos ficticios para simulación.',
  },
  {
    id: 'radar-legislativo',
    title: 'Radar Legislativo de Neuquén 2024–2025',
    categories: ['datos'],
    type: 'Análisis Público / Datos Abiertos',
    visibility: 'public',
    problem:
      'Los registros de la Legislatura son públicos, pero no permiten ver quién impulsa los proyectos ni cuántos llegan realmente al recinto.',
    solution:
      'Análisis de 2.397 expedientes deduplicados, cruzados con su autor y bloque político, con evolución mensual y tasa de llegada al recinto por origen.',
    impact:
      'Hallazgos concretos: el 42% llega a Orden del Día y la oposición dialoguista logra que el 64% de sus proyectos llegue al recinto, más que el oficialismo.',
    tools: ['Python', 'Datos Abiertos', 'Visualización', 'Ciencia Política'],
    actions: [{ type: 'link', label: 'Ver análisis en vivo', href: 'https://radarlegislativoneuquen.netlify.app/' }],
  },
  {
    id: 'radar-pobreza',
    title: 'Radar de Pobreza: Neuquén vs. Nación',
    categories: ['datos'],
    type: 'Análisis Público / INDEC',
    visibility: 'public',
    problem:
      'Los datos de pobreza del INDEC se comunican semestre a semestre, sin mostrar cómo evoluciona la brecha entre Neuquén y el país.',
    solution:
      'Serie 2016–2026 de pobreza e indigencia (EPH) de Neuquén-Plottier frente al promedio nacional, con contexto de gobierno y del ciclo de Vaca Muerta.',
    impact:
      'Muestra que la ventaja neuquina no es constante: hoy alcanza su máximo histórico (−12,7 p.p.) tras casi desaparecer entre 2020 y 2022.',
    tools: ['Python', 'INDEC / EPH', 'Series de tiempo', 'Visualización'],
    actions: [
      { type: 'link', label: 'Ver análisis en vivo', href: 'https://analisis-pobreza-neuquen-vs-nacion.netlify.app/' },
    ],
  },
]

/* --------------------------------------------------------------------------
   4. DATO SUR (consultora)
   -------------------------------------------------------------------------- */
export const datoSur = {
  name: 'Dato Sur',
  url: 'https://www.datosur.com.ar/',
  tagline: 'Consultoría en digitalización y datos para PyMEs y comercios de la región',
  description:
    'Dato Sur es mi espacio de consultoría para negocios que quieren dejar de decidir “a ojo”. Acompaño a PyMEs y comercios a ordenar su información, digitalizar procesos y contar con tableros simples para ver qué se vende, qué falta y dónde se pierde dinero.',
  services: [
    { title: 'Digitalización de procesos', text: 'De planillas y papel a herramientas web simples y ordenadas.' },
    { title: 'Tableros de control', text: 'Ventas, stock y márgenes en un solo lugar, actualizados.' },
    { title: 'Optimización operativa', text: 'Menos tareas manuales, menos errores, más tiempo para vender.' },
  ],
}

/* --------------------------------------------------------------------------
   5. TRAYECTORIA (resumen ejecutivo)
   -------------------------------------------------------------------------- */
export const about = {
  title: 'Un perfil híbrido: operación, análisis y tecnología',
  paragraphs: [
    'Vengo del trabajo operativo y técnico en laboratorio, donde aprendí cómo funcionan en la práctica los inventarios, los procedimientos y los problemas cotidianos de un equipo.',
    'Mi paso por Ciencia Política me dio el hábito de analizar información y entender contextos, pero hoy mi foco está puesto de lleno en el mundo de los datos y la tecnología. No vengo de una carrera tradicional de sistemas: mi fuerte es entender qué necesita una operación y apoyarme en herramientas modernas e Inteligencia Artificial para construir soluciones funcionales rápido.',
    'Estoy en constante aprendizaje, sumando herramientas técnicas todos los días para hacer el puente entre el problema real y una solución digital simple.',
  ],
  highlights: [
    { value: 'Operación', label: 'Gestión y técnica de laboratorio' },
    { value: 'Análisis', label: 'Ciencia Política y datos' },
    { value: 'IA', label: 'Implementación ágil' },
  ],
}

/* --------------------------------------------------------------------------
   6. ECOSISTEMA DE TRABAJO (agrupado por capacidades)
   - icon: nombre de ícono definido en src/components/About.jsx
   -------------------------------------------------------------------------- */
export const skillGroups = [
  {
    title: 'Análisis y Datos',
    icon: 'chart',
    items: ['Excel / Google Sheets avanzado', 'Tableros de control (BI)', 'SQL (nociones básicas)', 'Análisis asistido por IA'],
  },
  {
    title: 'Construcción Digital con IA',
    icon: 'code',
    items: [
      'Desarrollo asistido por IA (React / Tailwind)',
      'Bases de datos en la nube (Firebase)',
      'Despliegue web (Vercel / Netlify)',
      'Automatización de flujos',
    ],
  },
  {
    title: 'Gestión Operativa',
    icon: 'ops',
    items: ['Digitalización de inventarios (QR)', 'Ordenamiento de procesos', 'Documentación y reportes'],
  },
]

/* --------------------------------------------------------------------------
   7. CONTACTO
   -------------------------------------------------------------------------- */
export const contact = {
  linkedin: 'https://www.linkedin.com/in/carlos-suppo-a795012b2/',
  linkedinLabel: 'linkedin.com/in/carlos-suppo',
  email: 'carlos.suppo25@gmail.com',
  whatsapp: '5492995836378', // código de país + área + número, sin "+" ni espacios
  whatsappLabel: '+54 9 299 583-6378',
  whatsappMessage: 'Hola! Vi tu web y me gustaría conversar sobre un proyecto.',
}
