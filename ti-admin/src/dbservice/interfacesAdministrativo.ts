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