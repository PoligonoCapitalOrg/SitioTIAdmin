import React, { useState } from "react";
import {
  Box,
  Typography,
  Card,
  TextField,
  MenuItem,
  TextareaAutosize,
  Button,
} from "@mui/material";
import Grid from "@mui/material/Grid"; // Asumiendo que usas Grid v2 por la sintaxis size={{ xs: 12 }}
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import AssignmentIndIcon from "@mui/icons-material/AssignmentInd";
import HandymanIcon from "@mui/icons-material/Handyman";
import StickyNote2Icon from "@mui/icons-material/StickyNote2";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import SendIcon from "@mui/icons-material/Send";

// ── COMPONENTE AUXILIAR PARA EVITAR REPETICIÓN DE CÓDIGO UI ──
const FormField = ({ label, required = false, children }: { label: string; required?: boolean; children: React.ReactNode }) => (
  <Grid size={{ xs: 12, sm: 6 }}>
    <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
      <Typography component="label" sx={{ fontSize: "12px", color: "#94a3b8" }}>
        {label}{" "}
        {required && (
          <Box component="span" sx={{ color: "#60a5fa" }}>*</Box>
        )}
      </Typography>
      {children}
    </Box>
  </Grid>
);

export default function NuevoIngreso() {
  // ── ESTADO DEL FORMULARIO UNIFICADO ──
  const initialForm = {
    vacante: "",
    empresa: "",
    puesto: "",
    fecha: "",
    nombre: "",
    correo: "",
    observaciones: "",
    otroSoftware: "",
  };
  const [form, setForm] = useState(initialForm);

  // ── ESTADOS DE SELECCIÓN COMPUESTA ──
  const [selectedTools, setSelectedTools] = useState<string[]>([]);
  const [selectedSoftware, setSelectedSoftware] = useState<string[]>([]);

  // ── MANEJADORES DE ESTADO ──
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handlePuestoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleChange(e);
    setSelectedTools([]); // Reseteamos herramientas al cambiar puesto
  };

  const handleToggleTool = (toolName: string) => {
    setSelectedTools((prev) =>
      prev.includes(toolName) ? prev.filter((t) => t !== toolName) : [...prev, toolName]
    );
  };

  const handleToggleSoftware = (id: string) => {
    setSelectedSoftware((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  // ── ACCIONES Y MANIPULACIÓN DE ENVÍO ──
  const handleLimpiarForm = () => {
    setForm(initialForm);
    setSelectedTools([]);
    setSelectedSoftware([]);
  };

  const handleGuardarSolicitud = () => {
    if (!form.vacante || !form.empresa || !form.puesto) {
      alert("Completa los campos requeridos (*)");
      return;
    }
    alert("Solicitud guardada exitosamente");
  };

  const handleEnviarATI = () => {
    if (!form.puesto) {
      alert("Selecciona el puesto antes de enviar");
      return;
    }
    alert("Solicitud enviada al área de TI ✓");
  };

  return (
    <Box sx={{ width: "80%", mx: "auto", display: "flex", flexDirection: "column", gap: 3 }}>
      
      {/* ── PAGE HEADER ── */}
      <Box>
        <Typography variant="h1" sx={{ color: "#f0f4ff", display: "flex", alignItems: "center", gap: 1.5, mb: 0.5 }}>
          <PersonAddIcon sx={{ color: "#60a5fa" }} /> Gestión de Ingreso de Personal
        </Typography>
        <Typography sx={{ color: "#94a3b8", fontSize: "14px" }}>
          Registro y control de nuevas altas — Área de Talento Humano
        </Typography>
      </Box>

      {/* ── DATOS GENERALES DE LA VACANTE ── */}
      <Card sx={{ p: 3 }}>
        <Typography variant="h2" sx={{ color: "#94a3b8", display: "flex", alignItems: "center", gap: 1, mb: 3, fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.8px" }}>
          <AssignmentIndIcon sx={{ color: "#60a5fa", fontSize: "18px" }} /> Datos Generales de la Vacante
        </Typography>

        <Grid container spacing={2}>
          <FormField label="Nombre Completo del Colaborador" required>
            <TextField fullWidth name="vacante" placeholder="Nombre del nuevo ingreso" value={form.vacante} onChange={handleChange} />
          </FormField>

          <FormField label="Empresa" required>
            <TextField select fullWidth name="empresa" value={form.empresa} onChange={handleChange} slotProps={{ select: { displayEmpty: true } }}>
              <MenuItem value="">Seleccionar empresa</MenuItem>
              <MenuItem value="hotels">PC Hotels</MenuItem>
              <MenuItem value="corporativo">PC Corporativo</MenuItem>
              <MenuItem value="servicios">PC Servicios</MenuItem>
              <MenuItem value="operaciones">PC Operaciones</MenuItem>
            </TextField>
          </FormField>

          <FormField label="Puesto / Área" required>
            <TextField select fullWidth name="puesto" value={form.puesto} onChange={handlePuestoChange} slotProps={{ select: { displayEmpty: true } }}>
              <MenuItem value="">Seleccionar puesto</MenuItem>
              <MenuItem value="recepcion">Recepcionista / Front Desk</MenuItem>
              <MenuItem value="contabilidad">Contador / Finanzas</MenuItem>
              <MenuItem value="rh">Analista de RRHH</MenuItem>
              <MenuItem value="ti">Soporte TI</MenuItem>
              <MenuItem value="operaciones">Coordinador de Operaciones</MenuItem>
              <MenuItem value="ventas">Ejecutivo de Ventas</MenuItem>
              <MenuItem value="gerencia">Gerente / Dirección</MenuItem>
              <MenuItem value="administrativo">Administrativo General</MenuItem>
            </TextField>
          </FormField>

          <FormField label="Fecha de Ingreso" required>
            <TextField fullWidth type="date" name="fecha" value={form.fecha} onChange={handleChange} />
          </FormField>

          <FormField label="Sugerencia de Correo Corporativo">
            <TextField fullWidth name="correo" placeholder="usuario@empresa.com" value={form.correo} onChange={handleChange} />
          </FormField>
        </Grid>
      </Card>

      {/* ── SECCIÓN DE HERRAMIENTAS REQUERIDAS (CONDICIONAL) ── */}
      {form.puesto && (
        <Card sx={{ p: 3, backgroundColor: "rgba(255, 255, 255, 0.04)" }}>
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2.5, flexWrap: "wrap", gap: 1.5 }}>
            <Typography variant="h2" sx={{ color: "#94a3b8", display: "flex", alignItems: "center", gap: 1, fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.8px" }}>
              <HandymanIcon sx={{ color: "#f59e0b", fontSize: "18px" }} /> Herramientas Requeridas por Puesto
            </Typography>

            {/* LEYENDA */}
            <Box sx={{ display: "flex", gap: 2, fontSize: "11px", color: "#64748b" }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}><Box sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: "#22c55e" }} />Disponible</Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}><Box sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: "#f59e0b" }} />Stock bajo</Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}><Box sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: "#ef4444" }} />Sin disponibilidad</Box>
            </Box>
          </Box>
          {/* Aquí va tu lógica de renderizado de herramientas... */}
        </Card>
      )}

      {/* ── OBSERVACIONES ── */}
      <Card sx={{ p: 3 }}>
        <Typography variant="h2" sx={{ color: "#94a3b8", display: "flex", alignItems: "center", gap: 1, mb: 1.5, fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.8px" }}>
          <StickyNote2Icon sx={{ color: "#60a5fa", fontSize: "18px" }} /> Software Adicional Requerido / Observaciones
        </Typography>
        <TextareaAutosize
          minRows={4}
          name="observaciones"
          placeholder="Indicaciones especiales para TI u observaciones del área de Talento…"
          value={form.observaciones}
          onChange={(e) => handleChange(e as any)}
          style={{
            width: "100%",
            backgroundColor: "rgba(255, 255, 255, 0.06)",
            border: "1px solid rgba(255, 255, 255, 0.12)",
            borderRadius: "10px",
            padding: "9px 12px",
            color: "#f0f4ff",
            fontSize: "13px",
            fontFamily: "inherit",
            outline: "none",
            resize: "vertical",
          }}
        />
      </Card>

      {/* ── BOTONES DE ACCIÓN (ROW) ── */}
      <Box sx={{ display: "flex", gap: "12px", justifyContent: "flex-end", flexWrap: "wrap", mt: 1 }}>
        <Button variant="outlined" color="inherit" startIcon={<RestartAltIcon />} onClick={handleLimpiarForm} sx={{ borderColor: "rgba(255, 255, 255, 0.12)", color: "#94a3b8" }}>
          Limpiar
        </Button>
        <Button variant="contained" color="secondary" startIcon={<SendIcon />} onClick={handleEnviarATI}>
          Enviar a TI
        </Button>
      </Box>
    </Box>
  );
}