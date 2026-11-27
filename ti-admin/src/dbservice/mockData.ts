
import {
    Equipo,
    Solicitud 
} from "@/uitools/interfaces"

// ─────────────────────────────────────────────
//  DATA
// ─────────────────────────────────────────────
export const HERRAMIENTAS_POR_PUESTO = {
    recepcion: [
      { nombre: "Mews PMS", stock: "ok" },
      { nombre: "Office Suite", stock: "ok" },
      { nombre: "Impresora fiscal", stock: "low" },
      { nombre: "Scanner", stock: "ok" },
      { nombre: "Outlook / Email", stock: "ok" },
      { nombre: "Teams / Comunicación", stock: "ok" },
    ],
    contabilidad: [
      { nombre: "CONTPAQi Contabilidad", stock: "none" },
      { nombre: "Business Central", stock: "low" },
      { nombre: "Excel Avanzado", stock: "ok" },
      { nombre: "Office Suite", stock: "ok" },
      { nombre: "Adobe Acrobat", stock: "ok" },
      { nombre: "Portal SAT", stock: "ok" },
    ],
    rh: [
      { nombre: "CONTPAQi Nómina", stock: "low" },
      { nombre: "Office Suite", stock: "ok" },
      { nombre: "Teams / Comunicación", stock: "ok" },
      { nombre: "Outlook / Email", stock: "ok" },
      { nombre: "Business Central", stock: "low" },
      { nombre: "Firma electrónica SAT", stock: "ok" },
    ],
    ti: [
      { nombre: "Visual Studio Code", stock: "ok" },
      { nombre: "TeamViewer / AnyDesk", stock: "ok" },
      { nombre: "Antivirus Corporativo", stock: "low" },
      { nombre: "Active Directory", stock: "ok" },
      { nombre: "SCCM / Gestión remota", stock: "none" },
      { nombre: "Backup Tools", stock: "ok" },
    ],
    operaciones: [
      { nombre: "Business Central", stock: "ok" },
      { nombre: "BizAgi Modeler", stock: "ok" },
      { nombre: "Office Suite", stock: "ok" },
      { nombre: "Mews PMS", stock: "ok" },
      { nombre: "Teams / Comunicación", stock: "ok" },
      { nombre: "Power BI", stock: "low" },
    ],
    ventas: [
      { nombre: "CRM / Salesforce", stock: "none" },
      { nombre: "Office Suite", stock: "ok" },
      { nombre: "Outlook / Email", stock: "ok" },
      { nombre: "Teams / Comunicación", stock: "ok" },
      { nombre: "Power BI", stock: "low" },
    ],
    gerencia: [
      { nombre: "Business Central", stock: "ok" },
      { nombre: "Power BI", stock: "ok" },
      { nombre: "Office Suite", stock: "ok" },
      { nombre: "Teams / Comunicación", stock: "ok" },
      { nombre: "Adobe Acrobat Pro", stock: "low" },
      { nombre: "Zoom / Videoconferencia", stock: "ok" },
    ],
    administrativo: [
      { nombre: "Office Suite", stock: "ok" },
      { nombre: "Outlook / Email", stock: "ok" },
      { nombre: "Teams / Comunicación", stock: "ok" },
      { nombre: "Scanner / Digitalización", stock: "ok" },
    ],
  };
  
export const EQUIPO_SUGERIDO_DETALLES = {
    recepcion: {
      label: "Laptop Básica",
      spec: "RAM: 8GB, SSD 256GB, i5 o similar",
      perfil: "Bajo requerimiento gráfico, fluidez en PMS y ofimática.",
    },
    contabilidad: {
      label: "Laptop Media Gama",
      spec: "RAM: 16GB, SSD 512GB, i7 o similar",
      perfil: "Manejo de ERPs, Excel pesado y múltiples sesiones.",
    },
    rh: {
      label: "Laptop Media Gama",
      spec: "RAM: 16GB, SSD 512GB, i7",
      perfil: "Nómina, ERPs y videoconferencias simultáneas.",
    },
    ti: {
      label: "Laptop Alta Gama",
      spec: "RAM: 32GB, SSD 1TB, i9 o AMD Ryzen 9",
      perfil: "Virtualización, soporte remoto, desarrollo y alto desempeño.",
    },
    operaciones: {
      label: "Laptop Media Gama",
      spec: "RAM: 16GB, SSD 512GB, i7",
      perfil: "ERP + BI + modelos de proceso BizAgi.",
    },
    ventas: {
      label: "Laptop Portátil",
      spec: "RAM: 8GB, SSD 256GB, ultrabook",
      perfil: "Movilidad, CRM, presentaciones.",
    },
    gerencia: {
      label: "Laptop Premium / MacBook",
      spec: "RAM: 16GB+, pantalla alta resolución",
      perfil: "Productividad ejecutiva, videoconferencias, presentaciones.",
    },
    administrativo: {
      label: "Laptop Básica o Desktop",
      spec: "RAM: 8GB, SSD 256GB",
      perfil: "Ofimática estándar.",
    },
  };
  
  export const INVENTARIO = [
    {
      ns: "SN-001-DL",
      marca: "Dell",
      modelo: "Latitude 5530",
      ram: "16 GB",
      rom: "512 GB SSD",
      cpu: "Intel i7-1255U",
      so: "Windows 11 Pro",
      vida: 4,
      asignado: "—",
      estado: "disponible",
      perfil: "contabilidad,rh,operaciones,gerencia",
    },
    {
      ns: "SN-002-HP",
      marca: "HP",
      modelo: "EliteBook 840 G9",
      ram: "16 GB",
      rom: "512 GB SSD",
      cpu: "Intel i7-1235U",
      so: "Windows 11 Pro",
      vida: 3,
      asignado: "—",
      estado: "disponible",
      perfil: "contabilidad,rh,operaciones",
    },
    {
      ns: "SN-003-LV",
      marca: "Lenovo",
      modelo: "ThinkPad E14 Gen 4",
      ram: "8 GB",
      rom: "256 GB SSD",
      cpu: "Intel i5-1235U",
      so: "Windows 11 Home",
      vida: 4,
      asignado: "—",
      estado: "disponible",
      perfil: "recepcion,administrativo,ventas",
    },
    {
      ns: "SN-004-AP",
      marca: "Apple",
      modelo: 'MacBook Pro 14"',
      ram: "32 GB",
      rom: "1 TB SSD",
      cpu: "Apple M2 Pro",
      so: "macOS Sonoma",
      vida: 5,
      asignado: "Roberto Alvarado",
      estado: "asignado",
      perfil: "ti,gerencia",
    },
    {
      ns: "SN-005-DL",
      marca: "Dell",
      modelo: "XPS 15 9530",
      ram: "32 GB",
      rom: "1 TB SSD",
      cpu: "Intel i9-13900H",
      so: "Windows 11 Pro",
      vida: 2,
      asignado: "Luis Pacheco",
      estado: "asignado",
      perfil: "ti,gerencia",
    },
    {
      ns: "SN-006-LV",
      marca: "Lenovo",
      modelo: "IdeaPad Slim 5",
      ram: "8 GB",
      rom: "256 GB SSD",
      cpu: "AMD Ryzen 5 5500U",
      so: "Windows 11 Home",
      vida: 4,
      asignado: "—",
      estado: "disponible",
      perfil: "recepcion,administrativo,ventas",
    },
    {
      ns: "SN-007-HP",
      marca: "HP",
      modelo: "Pavilion x360",
      ram: "8 GB",
      rom: "512 GB SSD",
      cpu: "Intel i5-1235U",
      so: "Windows 11 Home",
      vida: 1,
      asignado: "Sandra Reyes",
      estado: "asignado",
      perfil: "administrativo",
    },
  ];

  export const INVENTARIO_INICIAL: Equipo[] = [
    { ns: "ST-9921", marca: "Dell", modelo: "Vostro 3400", ram: "8GB", rom: "256GB SSD", cpu: "Intel i3", so: "Windows 11", vida: 3, asignado: "—", estado: "disponible", perfil: ["recepcion", "administrativo"] },
    { ns: "ST-4412", marca: "Lenovo", modelo: "ThinkPad E14", ram: "16GB", rom: "512GB SSD", cpu: "AMD Ryzen 5", so: "Windows 11", vida: 1, asignado: "—", estado: "disponible", perfil: ["contabilidad", "rh"] },
    { ns: "ST-8823", marca: "Apple", modelo: "MacBook Pro M2", ram: "16GB", rom: "512GB SSD", cpu: "M2 Apple Silicon", so: "macOS", vida: 4, asignado: "—", estado: "disponible", perfil: ["ti", "gerencia"] },
    { ns: "ST-1024", marca: "HP", modelo: "ProBook 450", ram: "8GB", rom: "1TB HDD", cpu: "Intel i5", so: "Windows 10", vida: 0.5, asignado: "Pedro Páramo", estado: "asignado", perfil: ["ventas"] },
  ];
  
  export const SOLICITUDES_INICIALES: Solicitud[] = [
    { id: "#001", colaborador: "María López Hernández", puesto: "Recepcionista", puestoClave: "recepcion", empresa: "PC Hotels", ingreso: "15/06/2026", equipoSugerido: "Laptop Básica", estado: "Pendiente" },
    { id: "#002", colaborador: "Carlos Mendoza Ruiz", puesto: "Contador", puestoClave: "contabilidad", empresa: "PC Corporativo", ingreso: "18/06/2026", equipoSugerido: "Laptop Media", estado: "Pendiente" },
    { id: "#003", colaborador: "Ana Torres Vargas", puesto: "Soporte TI", puestoClave: "ti", empresa: "PC Servicios", ingreso: "20/06/2026", equipoSugerido: "Laptop Alta Gama", estado: "Pendiente" },
  ];
  
  let selectedEquip = null;
  let currentColaborador = "";
  let currentPuestoClave = "";