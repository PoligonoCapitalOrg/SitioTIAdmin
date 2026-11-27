"use client";

import React, { useState, useMemo } from "react";
import {
  Box, Typography, TextField, MenuItem, Button, Table, TableBody,
  TableCell, TableContainer, TableHead, TableRow, Dialog, DialogTitle,
  DialogContent, DialogActions, IconButton, InputAdornment, Pagination, Grid as Grid // Ajustado para Grid v2
} from "@mui/material";

// Íconos Oficiales MUI
import GroupIcon from "@mui/icons-material/Group";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import SearchIcon from "@mui/icons-material/Search";
import EditIcon from "@mui/icons-material/Edit";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VpnKeyIcon from "@mui/icons-material/VpnKey";
import DeleteIcon from "@mui/icons-material/Delete";
import CloseIcon from "@mui/icons-material/Close";
import PersonIcon from "@mui/icons-material/Person";
import BusinessIcon from "@mui/icons-material/Business";
import AccountTreeIcon from "@mui/icons-material/AccountTree";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";

// ── INTERFACES Y DATOS BASE ──
interface Usuario {
  id: number;
  nombre: string;
  apellidoPaterno: string;
  apellidoMaterno: string;
  correo: string;
  roles: string[];
  area: string;
  departamento: string;
  liderDirecto: string;
  nivelAutorizacion: string;
  usuarioSustituto: string;
  ausente: string;
}

const USUARIO_VACIO: Usuario = {
  id: 0, nombre: "", apellidoPaterno: "", apellidoMaterno: "", correo: "",
  roles: ["BASICO"], area: "", departamento: "", liderDirecto: "",
  nivelAutorizacion: "Sin nivel", usuarioSustituto: "Sin sustituto", ausente: "No",
};

const ROLES_DISPONIBLES = ["TI Admin", "Administrativo", "General"];

const USUARIOS_INICIALES: Usuario[] = [
  { id: 34, nombre: "Adriana", apellidoPaterno: "Arias", apellidoMaterno: "Rojas", correo: "arojas@poligonocapital.com", roles: ["AUDITOR", "BASICO"], area: "TRANSFORMACIÓN & TI", departamento: "TRANSFORMACIÓN & TI", liderDirecto: "Joel Vazquez Elizalde", nivelAutorizacion: "Sin nivel", usuarioSustituto: "Sin sustituto", ausente: "No" },
  { id: 29, nombre: "Alessandra", apellidoPaterno: "De la Torre", apellidoMaterno: "Gonzalez", correo: "aletorre@poligonocapital.com", roles: ["BASICO"], area: "PARDELA", departamento: "PARDELA", liderDirecto: "Armando De la Torre Cabrera", nivelAutorizacion: "Sin nivel", usuarioSustituto: "Sin sustituto", ausente: "No" },
  { id: 8, nombre: "Alonso", apellidoPaterno: "Hernandez", apellidoMaterno: "Maciel", correo: "ahernandez@poligonocapital.com", roles: ["BASICO"], area: "No especificada", departamento: "No especificado", liderDirecto: "Daniel Mayorga Rodriguez", nivelAutorizacion: "Sin nivel", usuarioSustituto: "Sin sustituto", ausente: "No" },
];

// ── ESTILOS REUTILIZABLES DE LA TABLA ──
const tableCellSx = { fontSize: "12px", borderBottom: "1px solid rgba(255, 255, 255, 0.04)" };
const tableHeaderSx = { fontSize: "11px", fontWeight: 700, color: "#64748b", py: 1.5, borderBottom: "1px solid rgba(255, 255, 255, 0.07)" };

// ── COMPONENTE AUXILIAR PARA CAMPOS DEL FORMULARIO ──
const CustomField = ({ label, required, fieldKey, user, onChange, ...props }: any) => (
  <Grid size={{ xs: 12, sm: 6 }}>
    <Box sx={{ display: "flex", flexDirection: "column", gap: 0.75 }}>
      <Typography component="label" sx={{ fontSize: "12px", fontWeight: 600, color: "#94a3b8" }}>
        {label} {required && <Box component="span" sx={{ color: "#ef4444" }}>*</Box>}
      </Typography>
      <TextField
        fullWidth
        size="small"
        value={fieldKey ? (user?.[fieldKey] || "") : props.value}
        onChange={fieldKey ? ((e) => onChange(fieldKey, e.target.value)) : props.onChange}
        sx={{ "& .MuiFormHelperText-root": { mx: 0, color: "#64748b" } }}
        {...props}
      />
    </Box>
  </Grid>
);

export default function GestionUsuarios() {
  const [usuarios, setUsuarios] = useState<Usuario[]>(USUARIOS_INICIALES);
  const [searchQuery, setSearchQuery] = useState("");
  const [perPage, setPerPage] = useState(25);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<Usuario | null>(null);

  const usuariosFiltrados = useMemo(() => {
    return usuarios.filter((u) => {
      const query = searchQuery.toLowerCase();
      return `${u.nombre} ${u.apellidoPaterno} ${u.apellidoMaterno}`.toLowerCase().includes(query) || 
             u.correo.toLowerCase().includes(query);
    });
  }, [usuarios, searchQuery]);

  const handleAbrirCreacion = () => {
    setSelectedUser({ ...USUARIO_VACIO });
    setModalOpen(true);
  };

  const handleAbrirEdicion = (usuario: Usuario) => {
    setSelectedUser({ ...usuario });
    setModalOpen(true);
  };

  const handleCerrarModal = () => {
    setModalOpen(false);
    setSelectedUser(null);
  };

  const handleInputChange = (field: keyof Usuario, value: any) => {
    if (selectedUser) setSelectedUser({ ...selectedUser, [field]: value });
  };

  const handleGuardarCambios = () => {
    if (!selectedUser) return;
    if (!selectedUser.nombre || !selectedUser.apellidoPaterno || !selectedUser.liderDirecto) {
      return alert("Por favor, completa los campos obligatorios (*)");
    }

    if (selectedUser.id === 0) {
      const nuevoId = usuarios.length > 0 ? Math.max(...usuarios.map((u) => u.id)) + 1 : 1;
      setUsuarios((prev) => [...prev, { ...selectedUser, id: nuevoId }]);
      alert("Usuario creado exitosamente.");
    } else {
      setUsuarios((prev) => prev.map((u) => (u.id === selectedUser.id ? selectedUser : u)));
      alert("Cambios aplicados de manera inmediata.");
    }
    handleCerrarModal();
  };

  return (
    <Box sx={{ width: "100%", display: "flex", flexDirection: "column", gap: 2.5, p: 1 }}>
      
      {/* ── HEADER ── */}
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 2 }}>
        <Typography variant="h5" sx={{ color: "#f0f4ff", fontWeight: 600, display: "flex", alignItems: "center", gap: 1.5, fontSize: "1.15rem" }}>
          <GroupIcon sx={{ color: "#3b82f6" }} /> Gestión de Usuarios
        </Typography>
        <Button variant="contained" startIcon={<PersonAddIcon />} onClick={handleAbrirCreacion} sx={{ bgcolor: "#3b82f6", textTransform: "none", fontWeight: 600, fontSize: "13px", "&:hover": { bgcolor: "#2563eb" } }}>
          Nuevo Usuario
        </Button>
      </Box>

      {/* ── BARRA DE BÚSQUEDA Y PAGINACIÓN ── */}
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 2, flexWrap: "wrap", bgcolor: "#162236", p: 1.5, borderRadius: "8px", border: "1px solid rgba(255, 255, 255, 0.07)" }}>
        <TextField placeholder="Buscar registros..." size="small" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} sx={{ width: { xs: "100%", sm: "300px" } }} slotProps={{ input: { startAdornment: <InputAdornment position="start"><SearchIcon fontSize="small" sx={{ color: "#64748b" }} /></InputAdornment> } }} />
        <Box sx={{ display: "flex", alignItems: "center", gap: 3, flexWrap: "wrap" }}>
          <TextField select size="small" value={perPage} onChange={(e) => setPerPage(Number(e.target.value))} sx={{ width: "150px" }}>
            <MenuItem value={10}>10 por página</MenuItem>
            <MenuItem value={25}>25 por página</MenuItem>
          </TextField>
          <Typography sx={{ fontSize: "13px", color: "#94a3b8" }}>1-{usuariosFiltrados.length} de {usuarios.length} registros</Typography>
          <Pagination count={2} variant="outlined" shape="rounded" size="small" sx={{ "& .MuiPaginationItem-root": { color: "#94a3b8", borderColor: "rgba(255,255,255,0.12)" }, "& .Mui-selected": { bgcolor: "rgba(59, 130, 246, 0.15) !important", color: "#60a5fa" } }} />
        </Box>
      </Box>

      {/* ── TABLA GENERAL ── */}
      <TableContainer sx={{ border: "1px solid rgba(255, 255, 255, 0.07)", borderRadius: "10px", bgcolor: "#111c2e" }}>
        <Table size="small" sx={{ minWidth: 1100 }}>
          <TableHead sx={{ bgcolor: "rgba(255, 255, 255, 0.03)" }}>
            <TableRow>
              {["ID", "NOMBRE COMPLETO", "CORREO ELECTRÓNICO", "ROL(ES)", "ÁREA", "DEPARTAMENTO", "LÍDER DIRECTO", "ACCIONES"].map((head) => (
                <TableCell key={head} sx={tableHeaderSx}>{head}</TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {usuariosFiltrados.map((u) => (
              <TableRow key={u.id} sx={{ "&:hover": { bgcolor: "rgba(255, 255, 255, 0.01)" } }}>
                <TableCell sx={{ ...tableCellSx, fontFamily: "monospace", color: "#64748b" }}>{u.id}</TableCell>
                <TableCell sx={{ ...tableCellSx, color: "#f0f4ff" }}>
                  <strong>{u.nombre} {u.apellidoPaterno}</strong> <Box component="span" sx={{ color: "#94a3b8", fontWeight: 400 }}>{u.apellidoMaterno}</Box>
                </TableCell>
                <TableCell sx={{ ...tableCellSx, color: "#60a5fa" }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}><EmailOutlinedIcon sx={{ fontSize: "14px", color: "#64748b" }} /> {u.correo}</Box>
                </TableCell>
                <TableCell sx={tableCellSx}>
                  <Box sx={{ display: "flex", gap: 0.5, flexWrap: "wrap" }}>
                    {u.roles.map((rol) => (
                      <Box key={rol} sx={{ px: 1, py: 0.25, bgcolor: "rgba(59, 130, 246, 0.15)", color: "#60a5fa", borderRadius: "12px", fontSize: "10px", fontWeight: 700 }}>{rol}</Box>
                    ))}
                  </Box>
                </TableCell>
                <TableCell sx={{ ...tableCellSx, color: u.area.includes("No") ? "#64748b" : "#94a3b8", fontStyle: u.area.includes("No") ? "italic" : "normal" }}>{u.area}</TableCell>
                <TableCell sx={{ ...tableCellSx, color: u.departamento.includes("No") ? "#64748b" : "#94a3b8", fontStyle: u.departamento.includes("No") ? "italic" : "normal" }}>{u.departamento}</TableCell>
                <TableCell sx={{ ...tableCellSx, color: "#94a3b8" }}>{u.liderDirecto}</TableCell>
                <TableCell sx={tableCellSx}>
                  <Box sx={{ display: "flex", gap: 0.25 }}>
                    <IconButton size="small" onClick={() => handleAbrirEdicion(u)} sx={{ color: "#f59e0b", p: 0.5 }}><EditIcon sx={{ fontSize: "16px" }} /></IconButton>
                    <IconButton size="small" sx={{ color: "#60a5fa", p: 0.5 }}><VisibilityIcon sx={{ fontSize: "16px" }} /></IconButton>
                    <IconButton size="small" sx={{ color: "#94a3b8", p: 0.5 }}><VpnKeyIcon sx={{ fontSize: "16px" }} /></IconButton>
                    <IconButton size="small" sx={{ color: "#ef4444", p: 0.5 }}><DeleteIcon sx={{ fontSize: "16px" }} /></IconButton>
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* ── MODAL (DIALOG): CREACIÓN Y EDICIÓN DINÁMICA ── */}
      <Dialog open={modalOpen} onClose={handleCerrarModal} maxWidth="md" fullWidth slotProps={{ paper: { sx: { bgcolor: "#162236", borderRadius: "12px", backgroundImage: "none", border: "1px solid rgba(255, 255, 255, 0.12)", p: 1 } } }}>
        <DialogTitle sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid rgba(255, 255, 255, 0.08)", pb: 1.5 }}>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700, color: "#f0f4ff", fontSize: "16px" }}>{selectedUser?.id === 0 ? "Nuevo Usuario" : "Editar Usuario"}</Typography>
            <Typography sx={{ fontSize: "12px", color: "#94a3b8", mt: 0.25 }}>Modifique los datos del usuario. Campos con <Box component="span" sx={{ color: "#ef4444" }}>*</Box> son obligatorios.</Typography>
          </Box>
          <IconButton onClick={handleCerrarModal} size="small" sx={{ color: "#64748b" }}><CloseIcon /></IconButton>
        </DialogTitle>

        <DialogContent sx={{ pt: 3, display: "flex", flexDirection: "column", gap: 2.5 }}>
          <Grid container spacing={2}>
            {/* Llenado del formulario usando CustomField para ahorrar líneas */}
            <CustomField label="ID" disabled value={selectedUser?.id === 0 ? "Autogenerado" : selectedUser?.id || ""} />
            <CustomField label="Nombre" required fieldKey="nombre" user={selectedUser} onChange={handleInputChange} slotProps={{ input: { startAdornment: <InputAdornment position="start"><PersonIcon sx={{ color: "#64748b", fontSize: "18px" }} /></InputAdornment> } }} />
            <CustomField label="Apellido Paterno" required fieldKey="apellidoPaterno" user={selectedUser} onChange={handleInputChange} />
            <CustomField label="Apellido Materno" fieldKey="apellidoMaterno" user={selectedUser} onChange={handleInputChange} />
            
            <CustomField 
              label="Correo" 
              fieldKey="correo" 
              user={selectedUser} 
              onChange={handleInputChange} 
              disabled={selectedUser?.id !== 0} 
              helperText={selectedUser?.id !== 0 ? "No se puede cambiar el correo." : "Ingrese la dirección de correo corporativo única."}
              slotProps={{ input: { startAdornment: <InputAdornment position="start"><EmailOutlinedIcon sx={{ color: "rgba(255,255,255,0.2)", fontSize: "18px" }} /></InputAdornment> } }} 
            />
            
            {/* Rol requiere manejo especial por ser un Select Multiple */}
            <CustomField 
              select 
              label="Rol(es)" 
              required 
              value={selectedUser?.roles.map(r => r.charAt(0) + r.slice(1).toLowerCase()) || []}
              onChange={(e: any) => {
                const vals = typeof e.target.value === "string" ? e.target.value.split(",") : e.target.value;
                handleInputChange("roles", vals.map((v: string) => v.toUpperCase()));
              }}
              slotProps={{ select: { multiple: true } }}
              helperText="Ctrl/Cmd + clic para seleccionar múltiples."
            >
              {ROLES_DISPONIBLES.map(role => <MenuItem key={role} value={role}>{role}</MenuItem>)}
            </CustomField>

            <CustomField label="Área" fieldKey="area" user={selectedUser} onChange={handleInputChange} slotProps={{ input: { startAdornment: <InputAdornment position="start"><BusinessIcon sx={{ color: "#64748b", fontSize: "18px" }} /></InputAdornment> } }} />
            <CustomField label="Departamento" fieldKey="departamento" user={selectedUser} onChange={handleInputChange} slotProps={{ input: { startAdornment: <InputAdornment position="start"><AccountTreeIcon sx={{ color: "#64748b", fontSize: "18px" }} /></InputAdornment> } }} />
            <CustomField label="Líder Directo" required fieldKey="liderDirecto" user={selectedUser} onChange={handleInputChange} />
            <CustomField label="Usuario Sustituto" required fieldKey="usuarioSustituto" user={selectedUser} onChange={handleInputChange} />
          </Grid>
        </DialogContent>

        <DialogActions sx={{ p: 2.5, pt: 1, borderTop: "1px solid rgba(255, 255, 255, 0.08)", gap: 1 }}>
          <Button variant="outlined" color="inherit" onClick={handleCerrarModal} sx={{ borderColor: "rgba(255, 255, 255, 0.12)", color: "#94a3b8", textTransform: "none", fontWeight: 600 }}>Cancelar</Button>
          <Button variant="contained" onClick={handleGuardarCambios} sx={{ bgcolor: "#3b82f6", textTransform: "none", fontWeight: 600, "&:hover": { bgcolor: "#2563eb" } }}>Guardar Cambios</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
