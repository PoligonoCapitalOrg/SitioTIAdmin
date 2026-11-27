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
