"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Box,
  Typography,
  Card,
  Grid,
  TextField,
  Button,
  TextareaAutosize,
  MenuItem
} from "@mui/material";

// Íconos
import HowToRegIcon from "@mui/icons-material/HowToReg";
import AssignmentIndIcon from "@mui/icons-material/AssignmentInd";
import SaveIcon from "@mui/icons-material/Save";
import LaptopMacIcon from "@mui/icons-material/LaptopMac";

export default function AsignarEquipo() {
  const router = useRouter();

  // ── ESTADOS DE ASIGNACIÓN ──
  const [equipoSeleccionado, setEquipoSeleccionado] = useState("");
  const [colaboradorId, setColaboradorId] = useState("");
  const [fechaAsignacion, setFechaAsignacion] = useState("");
  const [notas, setNotas] = useState("");

  const handleAsignar = () => {
    if (!equipoSeleccionado || !colaboradorId || !fechaAsignacion) {
      alert("Por favor completa el equipo, colaborador y fecha de asignación.");
      return;
    }
    alert("Equipo asignado exitosamente y registrado en historial ✓");
    router.push("/inventario"); // Ruta donde quieres llevar al usuario después
  };

  return (
    <Box sx={{ width: "80%", mx: "auto", display: "flex", flexDirection: "column", gap: 3 }}>
      
      {/* ── PAGE HEADER ── */}
      <Box>
        <Typography variant="h1" sx={{ color: "#f0f4ff", display: "flex", alignItems: "center", gap: 1.5, mb: 0.5 }}>
          <AssignmentIndIcon sx={{ color: "#60a5fa" }} /> Asignación de Equipo
        </Typography>
        <Typography sx={{ color: "#94a3b8", fontSize: "14px" }}>
          Vincula un dispositivo del inventario a un colaborador de la empresa.
        </Typography>
      </Box>

      {/* ── SECCIÓN: DETALLES DE ASIGNACIÓN ── */}
      <Card sx={{ p: 3 }}>
        <Typography variant="h2" sx={{ color: "#94a3b8", display: "flex", alignItems: "center", gap: 1, mb: 3, fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.8px" }}>
          <HowToRegIcon sx={{ color: "#60a5fa", fontSize: "18px" }} /> Formulario de Responsiva
        </Typography>
        
        <Grid container spacing={3}>
          {/* Selección de Equipo Físico */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              <Typography component="label" sx={{ fontSize: "12px", color: "#94a3b8" }}>
                Seleccionar Equipo <Box component="span" sx={{ color: "#60a5fa" }}>*</Box>
              </Typography>
              <TextField 
                select 
                fullWidth 
                value={equipoSeleccionado} 
                onChange={(e) => setEquipoSeleccionado(e.target.value)}
                slotProps={{ select: { displayEmpty: true } }}
              >
                <MenuItem value="">Seleccionar un equipo disponible del stock</MenuItem>
                <MenuItem value="SN-123456">Dell Latitude 5530 (SN-123456)</MenuItem>
                <MenuItem value="SN-987654">MacBook Pro 14" (SN-987654)</MenuItem>
                <MenuItem value="SN-555555">Lenovo ThinkPad T14 (SN-555555)</MenuItem>
              </TextField>
              <Typography sx={{ color: "#64748b", fontSize: "11px", display: "inline-flex", alignItems: "center", gap: 0.5 }}>
                <LaptopMacIcon sx={{ fontSize: "12px" }} /> Solo se muestran equipos con estado 'Disponible'.
              </Typography>
            </Box>
          </Grid>

          {/* Selección de Colaborador */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              <Typography component="label" sx={{ fontSize: "12px", color: "#94a3b8" }}>
                Asignar a (Colaborador) <Box component="span" sx={{ color: "#60a5fa" }}>*</Box>
              </Typography>
              {/* En el futuro esto podría ser un Autocomplete conectando a tu DB de usuarios */}
              <TextField 
                fullWidth 
                placeholder="Busca por nombre o correo electrónico..." 
                value={colaboradorId} 
                onChange={(e) => setColaboradorId(e.target.value)} 
              />
            </Box>
          </Grid>

          {/* Fecha de Asignación */}
          <Grid size={{ xs: 12, sm: 6 }}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              <Typography component="label" sx={{ fontSize: "12px", color: "#94a3b8" }}>
                Fecha de Asignación Física <Box component="span" sx={{ color: "#60a5fa" }}>*</Box>
              </Typography>
              <TextField 
                fullWidth 
                type="date" 
                value={fechaAsignacion} 
                onChange={(e) => setFechaAsignacion(e.target.value)} 
              />
            </Box>
          </Grid>

          {/* Notas Generales */}
          <Grid size={{ xs: 12 }}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              <Typography component="label" sx={{ fontSize: "12px", color: "#94a3b8" }}>
                Notas de entrega y accesorios
              </Typography>
              <TextareaAutosize
                minRows={4}
                placeholder="Describe accesorios extra (ej. Ratón Logitech, Cargador USB-C, Funda) u observaciones físicas al momento de entregar."
                value={notas}
                onChange={(e) => setNotas(e.target.value)}
                style={{
                  width: "100%",
                  backgroundColor: "rgba(255, 255, 255, 0.02)",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                  borderRadius: "8px",
                  padding: "12px",
                  color: "#f0f4ff",
                  fontSize: "14px",
                  fontFamily: "inherit",
                  outline: "none",
                  resize: "vertical",
                }}
              />
            </Box>
          </Grid>
        </Grid>
      </Card>

      {/* ── BOTONES DE ACCIÓN ── */}
      <Box sx={{ display: "flex", gap: "12px", justifyContent: "flex-end", mt: 1, mb: 4 }}>
        <Button 
          variant="outlined" 
          color="inherit" 
          onClick={() => router.back()} 
          sx={{ borderColor: "rgba(255, 255, 255, 0.12)", color: "#94a3b8" }}
        >
          Cancelar
        </Button>
        <Button 
          variant="contained" 
          color="primary" 
          startIcon={<SaveIcon />} 
          onClick={handleAsignar}
        >
          Confirmar Asignación
        </Button>
      </Box>

    </Box>
  );
}