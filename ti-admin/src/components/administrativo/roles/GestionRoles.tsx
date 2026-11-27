import React, { useState, useMemo } from "react";
import {
  Box, Typography, Button, TextField, InputAdornment, MenuItem, Pagination,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Checkbox, Stack, IconButton
} from "@mui/material";
import InsertDriveFileIcon from "@mui/icons-material/InsertDriveFile";
import FolderSharedIcon from "@mui/icons-material/FolderShared";
import BallotIcon from "@mui/icons-material/Ballot";
import HistoryIcon from "@mui/icons-material/History";
import LaptopIcon from "@mui/icons-material/Laptop";
import AddIcon from "@mui/icons-material/Add";
import DesktopWindowsIcon from "@mui/icons-material/DesktopWindows";
import BadgeIcon from "@mui/icons-material/Badge";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import SearchIcon from "@mui/icons-material/Search";

// ── INTERFACES ──
interface RoleTab { id: string; name: string; count: number; }
interface PermisoRow {
  id: string;
  name: string;
  category: "SOPORTE Y TICKETS" | "INVENTARIO TI" | "TALENTO HUMANO" | "ADMINISTRACIÓN";
  icon: React.ReactNode;
  isFilter?: boolean; 
  hasView: boolean;
  hasEdit: boolean;
  hasImport?: boolean;
  hasExport?: boolean;
  specialImport?: string; 
  specialExport?: string[]; 
}

// ── CONSTANTES Y DATOS ──
const CATEGORIAS = ["SOPORTE Y TICKETS", "INVENTARIO TI", "TALENTO HUMANO", "ADMINISTRACIÓN"] as const;

// ── 1. SIMULACIÓN DE BASE DE DATOS DE PERMISOS ──
// Plantilla en blanco para cuando se crea un "Nuevo Rol"
const PERMISOS_DEFAULT: Record<string, boolean> = {};

// Objeto para TI Admin (Acceso casi total)
const PERMISOS_TI_ADMIN: Record<string, boolean> = {
  "p1-view": true, "p1-edit": true, "p2-view": true, "p3-view": true, "p3-edit": true,
  "p4-view": true, "p4-exp-0": true, "p4-exp-1": true, "p5-view": true, "p5-edit": true, "p5-exp-0": true,
  "p6-view": true, "p6-edit": true, "p6-imp-0": true, "p7-view": true, "p7-edit": true,
  "p8-view": false, "p8-edit": false, "p9-view": true, "p9-edit": false,
  "p10-view": true, "p10-edit": true, "p10-exp-0": true, "p11-view": true, "p11-edit": true,
  "p12-view": true, "p12-edit": true,
};

// Objeto para Administrativo / Recursos Humanos
const PERMISOS_ADMINISTRATIVO: Record<string, boolean> = {
  "p1-view": true, "p1-edit": true, "p2-view": true, "p3-view": false, "p3-edit": false,
  "p4-view": false, "p5-view": true, "p5-edit": false, "p6-view": false, "p7-view": false,
  "p8-view": true, "p8-edit": true, "p9-view": true, "p9-edit": true, // Control total en RH
  "p10-view": true, "p10-edit": false, "p11-view": false, "p12-view": true, "p12-edit": true,
};

// Objeto para Usuario General (Solo ve lo suyo)
const PERMISOS_GENERAL: Record<string, boolean> = {
  "p1-view": true, "p1-edit": true, // Puede crear tickets
  "p2-view": true, // Puede ver sus tickets
  "p9-view": true, "p9-edit": true, // Puede solicitar equipo
  "p12-view": true, "p12-edit": false, // Solo ve sus datos de cuenta
};

// Diccionario que vincula el ID del rol con su objeto de la BD
const DB_PERMISOS: Record<string, Record<string, boolean>> = {
  ti_admin: PERMISOS_TI_ADMIN,
  administrativo: PERMISOS_ADMINISTRATIVO,
  general: PERMISOS_GENERAL,
};

// Estado inicial de las pestañas
const INITIAL_ROLES_LIST: RoleTab[] = [
  { id: "ti_admin", name: "TI Admin", count: 4 },
  { id: "administrativo", name: "Administrativo (People)", count: 3 },
  { id: "general", name: "General (Colaboradores)", count: 85 },
];

const MATRIZ_PERMISOS_BASE: PermisoRow[] = [
  { id: "p1", category: "SOPORTE Y TICKETS", name: "Nuevo Ticket General", icon: <InsertDriveFileIcon sx={{ fontSize: "16px" }} />, hasView: true, hasEdit: true },
  { id: "p2", category: "SOPORTE Y TICKETS", name: "Mis Tickets (Historial Personal)", icon: <FolderSharedIcon sx={{ fontSize: "16px" }} />, hasView: true, hasEdit: false },
  { id: "p3", category: "SOPORTE Y TICKETS", name: "Bandeja de Solicitudes Pendientes", icon: <BallotIcon sx={{ fontSize: "16px" }} />, hasView: true, hasEdit: true },
  { id: "p4", category: "SOPORTE Y TICKETS", name: "Historial Global de Tickets", icon: <HistoryIcon sx={{ fontSize: "16px" }} />, hasView: true, hasEdit: false, hasExport: true, specialExport: ["Exportar a CSV", "Exportar a PDF"] },
  { id: "p5", category: "INVENTARIO TI", name: "Catálogo de Inventario", icon: <LaptopIcon sx={{ fontSize: "16px" }} />, hasView: true, hasEdit: true, hasExport: true, specialExport: ["Reporte de Stock"] },
  { id: "p6", category: "INVENTARIO TI", name: "Registro de Equipo Nuevo", icon: <AddIcon sx={{ fontSize: "16px" }} />, hasView: true, hasEdit: true, hasImport: true, specialImport: "Carga Masiva (CSV)" },
  { id: "p7", category: "INVENTARIO TI", name: "Asignación de Equipos", icon: <DesktopWindowsIcon sx={{ fontSize: "16px" }} />, hasView: true, hasEdit: true },
  { id: "p8", category: "TALENTO HUMANO", name: "Registro de Nuevo Ingreso", icon: <BadgeIcon sx={{ fontSize: "16px" }} />, hasView: true, hasEdit: true },
  { id: "p9", category: "TALENTO HUMANO", name: "Solicitud de Equipo (Onboarding)", icon: <InsertDriveFileIcon sx={{ fontSize: "16px" }} />, hasView: true, hasEdit: true },
  { id: "p10", category: "ADMINISTRACIÓN", name: "Gestión de Usuarios", icon: <PeopleAltIcon sx={{ fontSize: "16px" }} />, hasView: true, hasEdit: true, hasExport: true, specialExport: ["Directorio Activo"] },
  { id: "p11", category: "ADMINISTRACIÓN", name: "Gestión de Roles y Permisos", icon: <AdminPanelSettingsIcon sx={{ fontSize: "16px" }} />, hasView: true, hasEdit: true },
  { id: "p12", category: "ADMINISTRACIÓN", name: "Datos Generales de la Cuenta", icon: <FolderSharedIcon sx={{ fontSize: "16px" }} />, hasView: true, hasEdit: true },
];

// ── ESTILOS REUTILIZABLES ──
const checkboxSx = { color: "rgba(255,255,255,0.2)", "&.Mui-checked": { color: "#3b82f6" } };
const tableCellBaseSx = { borderBottom: "1px solid rgba(255, 255, 255, 0.04)" };
const tableHeaderSx = { fontSize: "11px", fontWeight: 700, color: "#64748b", py: 1.5, borderBottom: "none" };
const EmptyDash = () => <Typography sx={{ color: "rgba(255,255,255,0.15)", fontSize: "13px", textAlign: "center" }}>—</Typography>;

export default function GestionRoles() {
  const [rolesList, setRolesList] = useState<RoleTab[]>(INITIAL_ROLES_LIST);
  const [activeRoleId, setActiveRoleId] = useState("ti_admin");
  const [searchQuery, setSearchQuery] = useState("");
  const [perPage, setPerPage] = useState(25);

  // Cargamos los permisos iniciales desde nuestra DB simulada
  const [checkedState, setCheckedState] = useState<Record<string, boolean>>(DB_PERMISOS["ti_admin"]);

  // ── MANEJADORES DE CAMBIO DE ROL ──
  const handleRoleSelection = (roleId: string) => {
    setActiveRoleId(roleId);
    // Extraemos la información de la base de datos (o cargamos el default si es un rol nuevo)
    const permisosCargados = DB_PERMISOS[roleId] || PERMISOS_DEFAULT;
    setCheckedState(permisosCargados);
  };

  const handleCrearNuevoRol = () => {
    const nuevoId = `nuevo_${Date.now()}`; // Simular un ID único
    const nuevoRol: RoleTab = { id: nuevoId, name: "Nuevo Rol sin guardar", count: 0 };
    
    setRolesList([...rolesList, nuevoRol]);
    setActiveRoleId(nuevoId);
    setCheckedState(PERMISOS_DEFAULT); // Limpiamos la tabla para el nuevo rol
  };

  const handleCheckboxChange = (key: string) => {
    setCheckedState((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const permisosFiltrados = useMemo(() => {
    return MATRIZ_PERMISOS_BASE.filter((p) => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
  }, [searchQuery]);

  // ── HELPERS DE RENDERIZADO PARA CELDAS ──
  const renderSimpleCheckbox = (hasPermission: boolean, key: string) => {
    if (!hasPermission) return <EmptyDash />;
    return <Checkbox size="small" checked={!!checkedState[key]} onChange={() => handleCheckboxChange(key)} sx={checkboxSx} />;
  };

  const renderComplexCheckboxes = (hasPermission?: boolean, items?: string | string[], prefixKey?: string) => {
    if (!hasPermission || !items || !prefixKey) return <EmptyDash />;
    const labels = Array.isArray(items) ? items : [items];

    return (
      <Box sx={{ display: "flex", flexDirection: "column", alignItems: "flex-start", pl: 3 }}>
        {labels.map((label, idx) => {
          const key = `${prefixKey}-${idx}`;
          return (
            <Stack key={key} direction="row" sx={{ alignItems: "center" }}>
              <Checkbox size="small" checked={!!checkedState[key]} onChange={() => handleCheckboxChange(key)} sx={checkboxSx} />
              <Typography sx={{ fontSize: "11px", color: "#94a3b8" }}>{label}</Typography>
            </Stack>
          );
        })}
      </Box>
    );
  };

  return (
    <Box sx={{ width: "100%", display: "flex", flexDirection: "column", gap: 3, pt: 2, pb: 6 }}>
      
      {/* ── HEADER & NUEVO ROL ── */}
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 2 }}>
        <Box>
          <Typography variant="h1" sx={{ color: "#f0f4ff", fontWeight: 700, display: "flex", alignItems: "center", gap: 1.5, fontSize: "24px" }}>
            <AdminPanelSettingsIcon sx={{ color: "#3b82f6", fontSize: "32px" }} /> Roles y Permisos
          </Typography>
          <Typography sx={{ color: "#94a3b8", fontSize: "15px", mt: 0.5 }}>
            Gestiona el nivel de acceso y las acciones permitidas para cada tipo de usuario en el sistema.
          </Typography>
        </Box>
        <Button 
          variant="contained" 
          startIcon={<AddIcon />} 
          onClick={handleCrearNuevoRol}
          sx={{ bgcolor: "#3b82f6", textTransform: "none", fontWeight: 600, color: "#fff", "&:hover": { bgcolor: "#2563eb" } }}
        >
          Nuevo Rol
        </Button>
      </Box>

      {/* ── SELECTOR DE ROLES ── */}
      <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
        <Typography sx={{ fontSize: "12px", fontWeight: 600, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px" }}>
          Selecciona un rol para editar
        </Typography>
        <Box sx={{ display: "flex", gap: 1, overflowX: "auto", pb: 1, "&::-webkit-scrollbar": { height: "5px" }, "&::-webkit-scrollbar-thumb": { bgcolor: "rgba(255,255,255,0.05)", borderRadius: "10px" } }}>
          {rolesList.map((role) => {
            const isActive = activeRoleId === role.id;
            return (
              <Box key={role.id} onClick={() => handleRoleSelection(role.id)} sx={{ display: "flex", alignItems: "center", gap: 1.25, p: "8px 16px", borderRadius: "20px", border: "1px solid", borderColor: isActive ? "rgba(59, 130, 246, 0.4)" : "rgba(255, 255, 255, 0.07)", bgcolor: isActive ? "rgba(59, 130, 246, 0.1)" : "#162236", cursor: "pointer", transition: "all 0.2s", "&:hover": { bgcolor: isActive ? "rgba(59, 130, 246, 0.15)" : "rgba(255,255,255,0.04)" } }}>
                <BadgeIcon sx={{ fontSize: "16px", color: isActive ? "#60a5fa" : "#64748b" }} />
                <Typography sx={{ fontSize: "13px", fontWeight: isActive ? 600 : 500, color: isActive ? "#f0f4ff" : "#94a3b8" }}>{role.name}</Typography>
                <Box sx={{ px: "7px", py: "1px", borderRadius: "10px", fontSize: "11px", fontWeight: 700, bgcolor: isActive ? "#3b82f6" : "rgba(255,255,255,0.05)", color: isActive ? "#fff" : "#64748b" }}>{role.count}</Box>
                {isActive && (
                  <Stack direction="row" spacing={0.25} sx={{ ml: 1, pl: 1, borderLeft: "1px solid rgba(255,255,255,0.15)", alignItems: "center" }}>
                    <IconButton size="small" sx={{ p: 0.25, color: "#94a3b8", "&:hover": { color: "#fff" } }}><EditIcon sx={{ fontSize: "14px" }} /></IconButton>
                    <IconButton size="small" sx={{ p: 0.25, color: "#ef4444", "&:hover": { color: "#f87171" } }}><DeleteIcon sx={{ fontSize: "14px" }} /></IconButton>
                  </Stack>
                )}
              </Box>
            );
          })}
        </Box>
      </Box>

      {/* ── BÚSQUEDA Y PAGINACIÓN ── */}
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 2, flexWrap: "wrap", bgcolor: "#162236", p: 1.5, borderRadius: "8px", border: "1px solid rgba(255, 255, 255, 0.07)" }}>
        <TextField placeholder="Buscar permisos..." size="small" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} sx={{ width: { xs: "100%", sm: "300px" }, "& .MuiOutlinedInput-root": { color: "#f0f4ff", bgcolor: "rgba(255, 255, 255, 0.02)", "& fieldset": { borderColor: "rgba(255, 255, 255, 0.12)" }, "&.Mui-focused fieldset": { borderColor: "#3b82f6" } } }} slotProps={{ input: { startAdornment: <InputAdornment position="start"><SearchIcon fontSize="small" sx={{ color: "#64748b" }} /></InputAdornment> } }} />
        <Box sx={{ display: "flex", alignItems: "center", gap: 3, flexWrap: "wrap" }}>
          <TextField select size="small" value={perPage} onChange={(e) => setPerPage(Number(e.target.value))} sx={{ width: "150px", "& .MuiOutlinedInput-root": { color: "#f0f4ff", "& fieldset": { borderColor: "rgba(255, 255, 255, 0.12)" } } }}>
            <MenuItem value={10}>10 por página</MenuItem>
            <MenuItem value={25}>25 por página</MenuItem>
            <MenuItem value={50}>50 por página</MenuItem>
          </TextField>
          <Typography sx={{ fontSize: "13px", color: "#94a3b8" }}>1-12 de 12 registros</Typography>
          <Pagination count={1} variant="outlined" shape="rounded" size="small" sx={{ "& .MuiPaginationItem-root": { color: "#94a3b8", borderColor: "rgba(255,255,255,0.12)" } }} />
        </Box>
      </Box>

      {/* ── MATRIZ DE PERMISOS ── */}
      <TableContainer sx={{ border: "1px solid rgba(255, 255, 255, 0.07)", borderRadius: "10px", bgcolor: "#162236" }}>
        <Table size="small" sx={{ minWidth: 1000 }}>
          <TableHead sx={{ bgcolor: "rgba(255, 255, 255, 0.02)", borderBottom: "2px solid rgba(255,255,255,0.07)" }}>
            <TableRow>
              <TableCell sx={{ ...tableHeaderSx, width: "35%" }}>MÓDULO / VISTA</TableCell>
              <TableCell align="center" sx={tableHeaderSx}>VISUALIZAR</TableCell>
              <TableCell align="center" sx={tableHeaderSx}>EDITAR / CREAR</TableCell>
              <TableCell align="center" sx={tableHeaderSx}>IMPORTAR</TableCell>
              <TableCell align="center" sx={tableHeaderSx}>EXPORTAR</TableCell>
            </TableRow>
          </TableHead>
          
          <TableBody>
            {CATEGORIAS.map((cat) => {
              const rowsInCat = permisosFiltrados.filter((p) => p.category === cat);
              if (rowsInCat.length === 0) return null;

              return (
                <React.Fragment key={cat}>
                  <TableRow sx={{ bgcolor: "rgba(255, 255, 255, 0.01)" }}>
                    <TableCell colSpan={5} sx={{ fontSize: "11px", fontWeight: 700, color: "#64748b", py: 1, letterSpacing: "0.5px", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                      {cat}
                    </TableCell>
                  </TableRow>

                  {rowsInCat.map((row) => (
                    <TableRow key={row.id} sx={{ "&:hover": { bgcolor: "rgba(255, 255, 255, 0.02)" } }}>
                      <TableCell sx={{ ...tableCellBaseSx, pl: row.isFilter ? 4 : 2 }}>
                        <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                          <Box sx={{ color: row.isFilter ? "#64748b" : "#94a3b8", display: "flex" }}>{row.icon}</Box>
                          <Typography sx={{ fontSize: "13px", color: row.isFilter ? "#94a3b8" : "#f0f4ff", fontWeight: row.isFilter ? 400 : 500 }}>
                            {row.name}
                          </Typography>
                        </Stack>
                      </TableCell>

                      <TableCell align="center" sx={tableCellBaseSx}>
                        {renderSimpleCheckbox(row.hasView, `${row.id}-view`)}
                      </TableCell>

                      <TableCell align="center" sx={tableCellBaseSx}>
                        {renderSimpleCheckbox(row.hasEdit, `${row.id}-edit`)}
                      </TableCell>

                      <TableCell align="left" sx={tableCellBaseSx}>
                        {renderComplexCheckboxes(row.hasImport, row.specialImport, `${row.id}-imp`)}
                      </TableCell>

                      <TableCell align="left" sx={tableCellBaseSx}>
                        {renderComplexCheckboxes(row.hasExport, row.specialExport, `${row.id}-exp`)}
                      </TableCell>
                    </TableRow>
                  ))}
                </React.Fragment>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}