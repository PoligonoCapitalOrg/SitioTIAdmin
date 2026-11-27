// ==============================================================================
// INTERFACES PARA: Configuración de Mi Cuenta (ConfiguracionCuenta.tsx)
// ==============================================================================

// ── INPUT: Datos necesarios para pre-llenar la vista del perfil ──
export interface CuentaInitData {
    nombreCompleto: string;             // Nombre actual del usuario (Ej: "Alejandro Gómez")
    correoCorporativo: string;          // Email del usuario (Solo lectura, no editable por él mismo)
    telefono: string;                   // Número de contacto actual
    rolPrimario: string;                // Etiqueta del rol principal para el Avatar (Ej: "TI Admin")
  }
  
  // ── OUTPUT 1: Datos enviados al actualizar la información personal ──
  export interface ActualizarPerfilOutput {
    nombreCompleto: string;             // Nuevo nombre en caso de corrección
    telefono: string;                   // Nuevo número de contacto
    // Nota: El correo no se incluye en el output porque está deshabilitado (disabled) en la UI
  }
  
  // ── OUTPUT 2: Datos enviados al solicitar cambio de contraseña ──
  export interface ActualizarPasswordOutput {
    passwordActual: string;             // Contraseña vigente para validar identidad
    passwordNueva: string;              // Nueva credencial de acceso
    // Nota: La confirmación de contraseña se valida en el Frontend, 
    // no es necesario enviarla al Backend.
  }
  
  
  // ==============================================================================
  // INTERFACES PARA: Gestión de Roles y Permisos (GestionRoles.tsx)
  // ==============================================================================
  
  // ── INPUT: Datos necesarios para renderizar pestañas y matriz ──
  export interface RolItemInput {
    rolId: string;                      // Identificador único del rol (Ej: "ti_admin")
    nombreRol: string;                  // Etiqueta visible del rol (Ej: "TI Admin")
    cantidadUsuarios: number;           // Número de usuarios que poseen este rol actualmente
  }
  
  export interface GestionRolesInitData {
    rolesDisponibles: RolItemInput[];   // Lista para generar las pestañas (Tabs) de roles
    // Nota: La matriz base de módulos (MATRIZ_PERMISOS_BASE) suele ser constante en el Front,
    // pero si el Backend la dicta, se recibiría aquí.
    permisosPorRol: Record<string, Record<string, boolean>>; // Diccionario de permisos activos por cada rolId
  }
  
  // ── OUTPUT: Datos generados al crear o editar los permisos de un rol ──
  export interface GuardarRolOutput {
    rolId?: string;                     // ID del rol (Opcional: Si no viene o es "nuevo_...", es creación)
    nombreRol: string;                  // Nombre asignado al rol
    permisosAsignados: Record<string, boolean>; // Mapa clave-valor con los permisos activados 
    // Ej: { "p1-view": true, "p1-edit": false, "p4-exp-0": true }
  }
  
  
  // ==============================================================================
  // INTERFACES PARA: Gestión de Usuarios (GestionUsuarios.tsx)
  // ==============================================================================
  
  // ── INPUT: Datos necesarios para llenar la tabla y catálogos del modal ──
  export interface UsuarioFilaInput {
    usuarioId: number | string;         // Identificador único del colaborador
    nombre: string;                     // Nombre(s)
    apellidoPaterno: string;            // Primer apellido
    apellidoMaterno: string;            // Segundo apellido
    correo: string;                     // Email corporativo
    roles: string[];                    // Arreglo de roles asignados (Ej: ["TI Admin", "Auditor"])
    area: string;                       // Área a la que pertenece
    departamento: string;               // Departamento específico
    liderDirecto: string;               // Nombre o ID de su jefe directo
    nivelAutorizacion: string;          // Jerarquía para aprobaciones
    usuarioSustituto: string;           // Persona que lo cubre en ausencias
    ausente: string;                    // Estatus de ausencia ("Sí" o "No")
  }
  
  export interface GestionUsuariosInitData {
    listaUsuarios: UsuarioFilaInput[];  // Arreglo completo para llenar la tabla principal
    catalogoRoles: string[];            // Opciones disponibles para el selector múltiple de Roles
    // Opcional: catalogoAreas, catalogoDepartamentos si se vuelven selects dinámicos en el futuro
  }
  
  // ── OUTPUT: Datos enviados al backend al guardar el modal (Crear/Editar) ──
  export interface GuardarUsuarioOutput {
    usuarioId?: number | string;        // ID del usuario (Si es 0 o undefined, es Creación)
    nombre: string;                     // (Requerido) Nombre de pila
    apellidoPaterno: string;            // (Requerido) Primer apellido
    apellidoMaterno: string;            // (Opcional) Segundo apellido
    correo: string;                     // Correo (Solo se envía si es Creación, en edición está deshabilitado)
    roles: string[];                    // Arreglo de roles seleccionados en el modal
    area: string;                       // Texto del área asignada
    departamento: string;               // Texto del departamento asignado
    liderDirecto: string;               // (Requerido) Responsable del colaborador
    usuarioSustituto: string;           // (Requerido) Contacto de respaldo
  }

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

// ==============================================================================
// INTERFACES PARA: Asignación de Equipo (AsignarEquipo.tsx)
// ==============================================================================

// ── INPUT: Datos necesarios para llenar los selectores del formulario ──
export interface EquipoDisponibleInput {
    equipoId: string;           // Identificador único (UUID) en la tabla 'equipment'
    descripcionEquipo: string;  // Etiqueta UI compuesta (Ej: "Dell Latitude 5530 (SN-123456)")
  }
  
  export interface ColaboradorInput {
    colaboradorId: string;       // Identificador único (UUID) en la tabla 'users'
    nombreCompleto: string;      // Concatenación de 'first_name' y 'last_name' (Ej: "Alejandro Gómez")
    correoCorporativo: string;   // Campo 'email' en DB, útil para filtros del Autocomplete
  }
  
  export interface AsignarEquipoInitData {
    equiposDisponibles: EquipoDisponibleInput[]; // Listado de equipos con status = 'disponible'
    colaboradoresActivos: ColaboradorInput[];    // Listado de usuarios con is_active = true
  }
  
  // ── OUTPUT: Datos generados por el formulario para enviar al backend ──
  export interface AsignarEquipoOutput {
    equipoId: string;           // UUID del equipo seleccionado a actualizar
    colaboradorId: string;      // UUID del usuario receptor (Foreign Key en DB)
    fechaAsignacion: string;    // Fecha de entrega física en formato "YYYY-MM-DD"
    notasEntrega: string;       // Texto libre que irá a la tabla 'equipment_assignments'
  }
  
  
  // ==============================================================================
  // INTERFACES PARA: Registro de Equipo (RegistroEquipo.tsx)
  // ==============================================================================
  
  // ── INPUT: Datos necesarios para llenar los selectores del formulario ──
  export interface OpcionCatalogoInput {
    catalogoId: string;         // Valor interno para la DB (Ej: "pc_hotels", "win11_pro")
    etiquetaVisual: string;     // Texto amigable visible en el dropdown (Ej: "PC Hotels")
  }
  
  export interface RegistroEquipoInitData {
    catalogoEmpresas: OpcionCatalogoInput[];           // Opciones de empresas/entidades dueñas
    catalogoSistemasOperativos: OpcionCatalogoInput[]; // Opciones de sistemas operativos (OS)
  }
  
  // ── OUTPUT: Datos generados por el formulario para enviar al backend ──
  export interface RegistroEquipoOutput {
    marca: string;              // Fabricante del dispositivo (Ej: "Dell", "HP")
    modelo: string;             // Modelo específico del hardware (Ej: "Latitude 5530")
    numeroSerie: string;        // Columna 'serial_number' (UNIQUE en la DB)
    fechaCompra: string;        // Columna 'purchase_date' en formato "YYYY-MM-DD"
    empresaId: string;          // Entidad corporativa propietaria (Referencia o Enum en DB)
    sistemaOperativoId: string; // Sistema operativo preinstalado (Referencia o Enum en DB)
    estadoFisico: string;       // Columna 'status' (Ej: "nuevo", "bueno", "mantenimiento")
    passwordAdmin?: string;     // Contraseña local de TI (Opcional, debe ir cifrada)
    
    // -- Especificaciones Técnicas --
    procesadorCpu: string;      // Especificación del procesador (Ej: "Intel Core i7-1255U")
    memoriaRam: string;         // Capacidad de memoria RAM (Ej: "16gb")
    almacenamientoRom: string;  // Tipo y capacidad de disco duro (Ej: "512gbssd")
    tarjetaGraficaGpu: string;  // Especificación de gráficos (Ej: "Intel Iris Xe")
  }
  
  
  // ==============================================================================
  // INTERFACES PARA: Lista de Inventario (ListaInventario.tsx)
  // ==============================================================================
  
  // ── INPUT: Datos necesarios para renderizar la tabla de inventario ──
  export interface EquipoInventarioInput {
    equipoId: string;           // Identificador único (UUID) en la tabla 'equipment'
    numeroSerie: string;        // Columna 'serial_number' visible para el usuario
    marca: string;              // Fabricante del dispositivo
    modelo: string;             // Modelo específico del hardware
    empresaPropietaria: string; // Entidad dueña del equipo (Ej: "PC Corporativo")
    colaboradorAsignado: string;// Nombre del usuario asignado (vacío o null si está en stock)
    estadoEquipo: string;       // Condición actual (Ej: "disponible", "asignado")
  }
  
  export interface ListaInventarioInitData {
    inventarioEquipos: EquipoInventarioInput[]; // Listado global de equipos registrados
  }
  
  // ── OUTPUT: (No aplica) ──
  // Nota: La vista de ListaInventario es de "Solo Lectura" (Read-Only). 
  // Las modificaciones ocurren navegando hacia el componente FichaEquipo.
  
  
  // ==============================================================================
  // INTERFACES PARA: Solicitudes y Tickets (SolicitudesTickets.tsx)
  // ==============================================================================
  
  // ── INPUT: Datos necesarios para llenar la tabla y el dropdown de técnicos ──
  export interface TecnicoTiInput {
    tecnicoId: string;          // Identificador (UUID) del técnico en la tabla 'users'
    nombreCompleto: string;     // Nombre visible en el select de asignación
  }
  
  export interface SolicitudTicketInput {
    ticketId: string;           // ID del ticket (Ej: 1042 o UUID según tu DB)
    nombreSolicitante: string;  // Nombre del empleado que levantó el ticket
    puestoSolicitante: string;  // Columna 'job_title' del usuario solicitante
    empresaSolicitante: string; // Columna 'company' del usuario solicitante
    asuntoTicket: string;       // Resumen del problema (Columna 'subject')
    nivelUrgencia: string;      // Columna 'urgency' (Ej: "Alta", "Media", "Baja")
    fechaRegistro: string;      // Columna 'created_at' formateada a texto (Ej: "2026-06-19")
    tecnicoAsignadoId: string;  // Foreign Key 'assigned_tech_id' (vacío si nadie lo atiende)
  }
  
  export interface SolicitudesTicketsInitData {
    tecnicosDisponibles: TecnicoTiInput[];      // Catálogo de personal de TI activo
    ticketsPendientes: SolicitudTicketInput[];  // Listado de tickets que requieren atención
  }
  
  // ── OUTPUT: Datos generados al seleccionar un técnico en el dropdown ──
  export interface AsignarTecnicoOutput {
    ticketId: string;           // El ID (PK) del ticket que se va a actualizar
    tecnicoId: string;          // El UUID del técnico que se guardará en 'assigned_tech_id'
  }
