"use client";

import React, { useState } from "react";
import {
  Box,
  Typography,
  Card,
  Grid,
  TextField,
  Button,
  Avatar,
  Divider,
  InputAdornment,
  Stack
} from "@mui/material";

// Íconos
import SettingsIcon from "@mui/icons-material/Settings";
import PersonIcon from "@mui/icons-material/Person";
import SecurityIcon from "@mui/icons-material/Security";
import LockIcon from "@mui/icons-material/Lock";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import SaveIcon from "@mui/icons-material/Save";

export default function ConfiguracionCuenta() {
  // ── ESTADOS DEL PERFIL ──
  const [nombre, setNombre] = useState("Alejandro Gómez");
  const [correo] = useState("a.gomez@peopleandtech.com"); // Fijo/No editable
  const [telefono, setTelefono] = useState("+52 33 1234 5678");
  
  // Estados de seguridad
  const [passActual, setPassActual] = useState("");
  const [passNueva, setPassNueva] = useState("");
  const [passConfirmar, setPassConfirmar] = useState("");

  const handleGuardarPerfil = () => {
    alert("Información de perfil actualizada ✓");
  };

  const handleCambiarPassword = () => {
    if (!passActual || !passNueva || !passConfirmar) {
      alert("Por favor completa todos los campos.");
      return;
    }
    if (passNueva !== passConfirmar) {
      alert("La nueva contraseña no coincide con la confirmación.");
      return;
    }
    alert("Contraseña modificada con éxito.");
    setPassActual(""); setPassNueva(""); setPassConfirmar("");
  };

  // Estilos base reutilizables para textfields oscuros
  const inputSx = {
    "& .MuiOutlinedInput-root": {
      color: "#f0f4ff",
      bgcolor: "rgba(255, 255, 255, 0.01)",
      fontSize: "14px",
      "& fieldset": { borderColor: "rgba(255, 255, 255, 0.1)" },
      "&:hover fieldset": { borderColor: "rgba(255, 255, 255, 0.2)" },
      "&.Mui-focused fieldset": { borderColor: "#3b82f6" },
    },
    "& .MuiInputLabel-root": { color: "#64748b", fontSize: "14px" },
  };

  return (
    <Box sx={{ width: "94%", maxWidth: "1100px", mx: "auto", display: "flex", flexDirection: "column", gap: 3, pt: 2, pb: 6 }}>
      
      {/* ── PAGE HEADER ── */}
      <Box>
        <Typography variant="h1" sx={{ color: "#f0f4ff", display: "flex", alignItems: "center", gap: 1.5, mb: 0.5, fontSize: "24px", fontWeight: 700 }}>
          <SettingsIcon sx={{ color: "#3b82f6", fontSize: "28px" }} /> Mi Cuenta
        </Typography>
        <Typography sx={{ color: "#94a3b8", fontSize: "14px" }}>
          Administra tus datos personales y las credenciales de seguridad de tu cuenta.
        </Typography>
      </Box>

      {/* ── DISTRIBUCIÓN PRINCIPAL ── */}
      <Grid container spacing={3}>
        
        {/* PANEL IZQUIERDO: Resumen Perfil */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Card sx={{ p: 4, textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", bgcolor: "#162236", border: "1px solid rgba(255, 255, 255, 0.07)", borderRadius: "16px" }}>
            <Avatar
              sx={{
                width: 80,
                height: 80,
                bgcolor: "#3b82f6",
                fontSize: "28px",
                fontWeight: 600,
                color: "#fff",
                mb: 2,
                boxShadow: "0 0 20px rgba(59, 130, 246, 0.2)"
              }}
            >
              AG
            </Avatar>
            <Typography sx={{ fontSize: "16px", fontWeight: 600, color: "#f0f4ff" }}>
              {nombre}
            </Typography>
            <Typography sx={{ fontSize: "12px", color: "#60a5fa", bgcolor: "rgba(59, 130, 246, 0.1)", px: 1.5, py: 0.25, borderRadius: "20px", mt: 1, fontWeight: 600 }}>
              TI Admin
            </Typography>

            <Divider sx={{ width: "100%", my: 3, borderColor: "rgba(255,255,255,0.06)" }} />
            
            <Typography sx={{ fontSize: "12px", color: "#64748b", alignSelf: "flex-start", width: "100%", display: "flex", justifyContent: "space-between" }}>
              <span>Sesión activa en:</span>
              <strong style={{ color: "#94a3b8", fontFamily: "monospace" }}>Console Web</strong>
            </Typography>
          </Card>
        </Grid>

        {/* PANEL DERECHO: Datos y Contraseña */}
        <Grid size={{ xs: 12, md: 8 }}>
          <Stack spacing={3}>
            
            {/* Formulario 1: Información Personal */}
            <Card sx={{ p: 3, bgcolor: "#162236", border: "1px solid rgba(255, 255, 255, 0.07)", borderRadius: "16px" }}>
              <Typography variant="h2" sx={{ color: "#94a3b8", display: "flex", alignItems: "center", gap: 1, mb: 3, fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.8px", fontWeight: 600 }}>
                <PersonIcon sx={{ fontSize: "18px", color: "#3b82f6" }} /> Información de Usuario
              </Typography>
              
              <Grid container spacing={2.5}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                    <Typography component="label" sx={{ fontSize: "12px", color: "#94a3b8" }}>Nombre Completo</Typography>
                    <TextField fullWidth value={nombre} onChange={(e) => setNombre(e.target.value)} sx={inputSx} />
                  </Box>
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                    <Typography component="label" sx={{ fontSize: "12px", color: "#94a3b8" }}>Teléfono</Typography>
                    <TextField 
                      fullWidth 
                      value={telefono} 
                      onChange={(e) => setTelefono(e.target.value)}
                      sx={inputSx}
                      slotProps={{ input: { startAdornment: <InputAdornment position="start"><PhoneIcon sx={{ color: "#64748b", fontSize: "16px" }} /></InputAdornment> } }}
                    />
                  </Box>
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                    <Typography component="label" sx={{ fontSize: "12px", color: "#64748b" }}>Correo Electrónico Corporativo</Typography>
                    <TextField 
                      fullWidth 
                      disabled 
                      value={correo}
                      sx={{
                        ...inputSx,
                        "& .MuiOutlinedInput-root.Mui-disabled": {
                          color: "#64748b",
                          bgcolor: "rgba(255, 255, 255, 0.005)",
                          "& fieldset": { borderColor: "rgba(255, 255, 255, 0.05)" }
                        }
                      }}
                      slotProps={{ input: { startAdornment: <InputAdornment position="start"><EmailIcon sx={{ color: "rgba(255,255,255,0.1)", fontSize: "16px" }} /></InputAdornment> } }}
                    />
                  </Box>
                </Grid>
              </Grid>

              <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 3 }}>
                <Button variant="contained" startIcon={<SaveIcon />} onClick={handleGuardarPerfil} sx={{ bgcolor: "#3b82f6", textTransform: "none", fontWeight: 600, "&:hover": { bgcolor: "#2563eb" } }}>
                  Guardar Cambios
                </Button>
              </Box>
            </Card>

            {/* Formulario 2: Cambiar Contraseña */}
            <Card sx={{ p: 3, bgcolor: "#162236", border: "1px solid rgba(255, 255, 255, 0.07)", borderRadius: "16px" }}>
              <Typography variant="h2" sx={{ color: "#94a3b8", display: "flex", alignItems: "center", gap: 1, mb: 3, fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.8px", fontWeight: 600 }}>
                <SecurityIcon sx={{ fontSize: "18px", color: "#3b82f6" }} /> Seguridad y Acceso
              </Typography>
              
              <Grid container spacing={2.5}>
                <Grid size={{ xs: 12 }}>
                  <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                    <Typography component="label" sx={{ fontSize: "12px", color: "#94a3b8" }}>Contraseña Actual</Typography>
                    <TextField 
                      fullWidth 
                      type="password" 
                      placeholder="••••••••" 
                      value={passActual} 
                      onChange={(e) => setPassActual(e.target.value)} 
                      sx={inputSx}
                      slotProps={{ input: { startAdornment: <InputAdornment position="start"><LockIcon sx={{ color: "#64748b", fontSize: "16px" }} /></InputAdornment> } }}
                    />
                  </Box>
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                    <Typography component="label" sx={{ fontSize: "12px", color: "#94a3b8" }}>Nueva Contraseña</Typography>
                    <TextField 
                      fullWidth 
                      type="password" 
                      placeholder="Mínimo 8 caracteres" 
                      value={passNueva} 
                      onChange={(e) => setPassNueva(e.target.value)} 
                      sx={inputSx}
                    />
                  </Box>
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                    <Typography component="label" sx={{ fontSize: "12px", color: "#94a3b8" }}>Confirmar Nueva Contraseña</Typography>
                    <TextField 
                      fullWidth 
                      type="password" 
                      placeholder="Repite la nueva contraseña" 
                      value={passConfirmar} 
                      onChange={(e) => setPassConfirmar(e.target.value)} 
                      sx={inputSx}
                    />
                  </Box>
                </Grid>
              </Grid>

              <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 3 }}>
                <Button variant="contained" onClick={handleCambiarPassword} sx={{ bgcolor: "#111c2e", border: "1px solid rgba(255,255,255,0.12)", color: "#f0f4ff", textTransform: "none", fontWeight: 600, "&:hover": { bgcolor: "rgba(255,255,255,0.02)" } }}>
                  Actualizar Contraseña
                </Button>
              </Box>
            </Card>

          </Stack>
        </Grid>

      </Grid>
    </Box>
  );
}