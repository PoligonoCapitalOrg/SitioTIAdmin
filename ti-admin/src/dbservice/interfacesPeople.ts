// ==============================================================================
// INTERFACES PARA: Registro de Nuevo Ingreso (NuevoIngreso.tsx)
// ==============================================================================

// ── INPUT: Datos necesarios para llenar los selectores del formulario ──
export interface OpcionGeneralInput {
    catalogoId: string;                 // Valor interno para la base de datos (Ej: "hoteleria", "rh")
    etiquetaVisual: string;             // Texto amigable visible en el dropdown
  }
  
  export interface NuevoIngresoInitData {
    catalogoEmpresas: OpcionGeneralInput[]; // Opciones de empresas o unidades de negocio
    catalogoPuestos: OpcionGeneralInput[];  // Opciones de puestos de trabajo disponibles
    // Opcional: catálogos de herramientas y software según el puesto
  }
  
  // ── OUTPUT: Datos generados por el formulario para crear el Onboarding ──
  export interface NuevoIngresoOutput {
    nombreCandidato: string;            // Nombre completo del nuevo colaborador
    empresaId: string;                  // Identificador de la empresa a la que ingresa
    puestoId: string;                   // Identificador del puesto/rol que ocupará
    fechaIngreso: string;               // Fecha de entrada oficial en formato "YYYY-MM-DD"
    correoSugerido: string;             // Propuesta de email corporativo (puede estar vacío)
    herramientasIds: string[];          // Arreglo de IDs de las herramientas de hardware requeridas
    softwareIds: string[];              // Arreglo de IDs del software/licencias requeridas
    observacionesAdicionales: string;   // Notas libres para el equipo de TI (Columna 'observaciones')
  }
  
  
  // ==============================================================================
  // INTERFACES PARA: Crear Solicitud de Ticket (SolicitudTicket.tsx)
  // ==============================================================================
  
  // ── INPUT: Datos necesarios para llenar los selectores del formulario ──
  export interface CategoriaTicketInput {
    categoriaId: string;                // Identificador de la categoría (Ej: "hardware", "redes")
    nombreCategoria: string;            // Etiqueta visual de la categoría
  }
  
  export interface PrioridadTicketInput {
    prioridadId: string;                // Identificador de la urgencia (Ej: "alta", "baja")
    nombrePrioridad: string;            // Etiqueta visual de la prioridad
  }
  
  export interface SolicitudTicketInitData {
    categoriasDisponibles: CategoriaTicketInput[]; // Listado de clasificaciones de soporte
    prioridadesDisponibles: PrioridadTicketInput[];// Listado de niveles de impacto permitidos
  }
  
  // ── OUTPUT: Datos generados al enviar un nuevo ticket al backend ──
  export interface CrearTicketOutput {
    asuntoTicket: string;               // Resumen corto del problema (Columna 'subject')
    categoriaId: string;                // ID de la clasificación del fallo (Columna 'category')
    prioridadId: string;                // ID del nivel de urgencia o impacto (Columna 'priority')
    descripcionProblema: string;        // Texto detallado del incidente (Columna 'description')
    // Nota: El solicitante (requester_id) lo deducirá el backend desde el token de sesión
  }
  
  
  // ==============================================================================
  // INTERFACES PARA: Mis Solicitudes / Historial (MisTickets.tsx)
  // ==============================================================================
  
  // ── INPUT: Datos necesarios para renderizar las dos tablas del empleado ──
  export interface TicketPendienteInput {
    ticketId: string;                   // Identificador único y visible del ticket (Ej: "TK-1042")
    fechaRegistro: string;              // Fecha en la que se creó la solicitud
    asuntoTicket: string;               // Resumen del problema reportado
    tecnicoAsignado: string;            // Nombre del agente de TI (o "Pendiente de asignar")
    ultimaActualizacion: string;        // Texto relativo de la última modificación (Ej: "Hace 2 horas")
  }
  
  export interface TicketHistorialInput {
    ticketId: string;                   // Identificador único del ticket cerrado
    fechaRegistro: string;              // Fecha en la que se creó originalmente
    asuntoTicket: string;               // Resumen del problema reportado
    fechaCierre: string;                // Fecha en la que el ticket fue marcado como Resuelto/Cerrado
  }
  
  export interface MisTicketsInitData {
    ticketsPendientes: TicketPendienteInput[]; // Listado de tickets activos del usuario actual
    ticketsHistorial: TicketHistorialInput[];  // Listado de tickets terminados del usuario actual
  }
  
  // ── OUTPUT: (No aplica) ──
  // Nota: La vista de MisTickets es únicamente de "Solo Lectura" (Read-Only) para el empleado.