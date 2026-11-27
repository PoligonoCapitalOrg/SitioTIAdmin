"use client";

import React, { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import {
  Box,
  Typography,
  Card,
  Grid,
  TextField,
  MenuItem,
  Button,
  IconButton,
  InputAdornment
} from "@mui/material";

// Íconos
import DnsIcon from "@mui/icons-material/Dns";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import MemoryIcon from "@mui/icons-material/Memory";
import ShieldIcon from "@mui/icons-material/Shield";
import LockIcon from "@mui/icons-material/Lock";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import SaveIcon from "@mui/icons-material/Save";

export default function RegistroEquipo() {
  const router = useRouter();

  // ── ESTADOS DEL FORMULARIO (Hardware) ──
  const [marca, setMarca] = useState("");
  const [modelo, setModelo] = useState("");
  const [serie, setSerie] = useState("");
  const [fechaCompra, setFechaCompra] = useState("");
  const [empresa, setEmpresa] = useState("");
  const [so, setSo] = useState("");
  const [cpu, setCpu] = useState("");
  const [ram, setRam] = useState("");
  const [rom, setRom] = useState("");
  const [gpu, setGpu] = useState("");
  const [vida, setVida] = useState("");
  const [estado, setEstado] = useState("nuevo");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);

  // ── CÓMPUTO REACTIVO DE LA BARRA DE VIDA ÚTIL ──
  const barraVida = useMemo(() => {
    const val = parseInt(vida) || 0;
    if (val <= 0) return null;

    const pct = Math.min((val / 7) * 100, 100);
    let color = "#ef4444"; 
    if (val > 1 && val <= 2) color = "#f59e0b"; 
    if (val > 2) color = "#22c55e"; 

    return { pct, color, label: `${val} año${val !== 1 ? "s" : ""}` };
  }, [vida]);

  const handleLimpiarForm = () => {
    setMarca(""); setModelo(""); setSerie(""); setFechaCompra("");
    setEmpresa(""); setSo(""); setCpu(""); setRam(""); setRom("");
    setGpu(""); setVida(""); setEstado("nuevo"); setPassword("");
  };

  const handleGuardarEquipo = () => {
    if (!marca || !modelo || !serie || !empresa || !vida) {
      alert("Completa los campos requeridos (*)");
      return;
    }
    alert("Equipo guardado en inventario (Disponible) ✓");
    setTimeout(() => router.push("/inventario"), 1200);
  };

  return (
    <Box sx={{ width: "80%", mx: "auto", display: "flex", flexDirection: "column", gap: 3 }}>
      
      {/* ── PAGE HEADER ── */}
      <Box>
        <Typography variant="h1" sx={{ color: "#f0f4ff", display: "flex", alignItems: "center", gap: 1.5, mb: 0.5 }}>
          <DnsIcon sx={{ color: "#60a5fa" }} /> Registro de Equipo
        </Typography>
        <Typography sx={{ color: "#94a3b8", fontSize: "14px" }}>
          Ingresa un nuevo dispositivo físico al stock de la empresa.
        </Typography>
      </Box>

      {/* ── SECCIÓN 1: IDENTIFICACIÓN DEL EQUIPO ── */}
      <Card sx={{ p: 3 }}>
        <Typography variant="h2" sx={{ color: "#94a3b8", display: "flex", alignItems: "center", gap: 1, mb: 3, fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.8px" }}>
          <LocalOfferIcon sx={{ color: "#60a5fa", fontSize: "18px" }} /> Identificación del Equipo
        </Typography>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              <Typography component="label" sx={{ fontSize: "12px", color: "#94a3b8" }}>Marca <Box component="span" sx={{ color: "#60a5fa" }}>*</Box></Typography>
              <TextField select fullWidth value={marca} onChange={(e) => setMarca(e.target.value)} slotProps={{ select: { displayEmpty: true } }}>
                <MenuItem value="">Seleccionar</MenuItem>
                {["Dell", "HP", "Lenovo", "Apple", "Asus", "Acer", "Microsoft Surface", "Otra"].map((m) => (
                  <MenuItem key={m} value={m.toLowerCase()}>{m}</MenuItem>
                ))}
              </TextField>
            </Box>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              <Typography component="label" sx={{ fontSize: "12px", color: "#94a3b8" }}>Modelo <Box component="span" sx={{ color: "#60a5fa" }}>*</Box></Typography>
              <TextField fullWidth placeholder="Ej. Latitude 5530" value={modelo} onChange={(e) => setModelo(e.target.value)} />
            </Box>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              <Typography component="label" sx={{ fontSize: "12px", color: "#94a3b8" }}>Número de Serie <Box component="span" sx={{ color: "#60a5fa" }}>*</Box></Typography>
              <TextField fullWidth placeholder="SN-XXXXXXXX" value={serie} onChange={(e) => setSerie(e.target.value)} slotProps={{ input: { sx: { fontFamily: "monospace" } } }} />
            </Box>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              <Typography component="label" sx={{ fontSize: "12px", color: "#94a3b8" }}>Fecha de Compra</Typography>
              <TextField fullWidth type="date" value={fechaCompra} onChange={(e) => setFechaCompra(e.target.value)} />
            </Box>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              <Typography component="label" sx={{ fontSize: "12px", color: "#94a3b8" }}>Empresa <Box component="span" sx={{ color: "#60a5fa" }}>*</Box></Typography>
              <TextField select fullWidth value={empresa} onChange={(e) => setEmpresa(e.target.value)} slotProps={{ select: { displayEmpty: true } }}>
                <MenuItem value="">Seleccionar empresa</MenuItem>
                <MenuItem value="hotels">PC Hotels</MenuItem>
                <MenuItem value="corporativo">PC Corporativo</MenuItem>
                <MenuItem value="servicios">PC Servicios</MenuItem>
                <MenuItem value="operaciones">PC Operaciones</MenuItem>
              </TextField>
            </Box>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              <Typography component="label" sx={{ fontSize: "12px", color: "#94a3b8" }}>Sistema Operativo</Typography>
              <TextField select fullWidth value={so} onChange={(e) => setSo(e.target.value)} slotProps={{ select: { displayEmpty: true } }}>
                <MenuItem value="">Seleccionar</MenuItem>
                {["Windows 11 Pro", "Windows 11 Home", "Windows 10 Pro", "macOS Sonoma", "macOS Ventura", "Ubuntu 22.04", "Otro"].map((system) => (
                  <MenuItem key={system} value={system.toLowerCase()}>{system}</MenuItem>
                ))}
              </TextField>
            </Box>
          </Grid>
        </Grid>
      </Card>

      {/* ── SECCIÓN 3: CICLO DE VIDA Y SEGURIDAD ── */}
      <Card sx={{ p: 3 }}>
        <Typography variant="h2" sx={{ color: "#94a3b8", display: "flex", alignItems: "center", gap: 1, mb: 3, fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.8px" }}>
          <ShieldIcon sx={{ color: "#60a5fa", fontSize: "18px" }} /> Ciclo de Vida y Seguridad
        </Typography>
        <Grid container spacing={2}>
          
          <Grid size={{ xs: 12, sm: 6 }}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              <Typography component="label" sx={{ fontSize: "12px", color: "#94a3b8" }}>Estado del Equipo</Typography>
              <TextField select fullWidth value={estado} onChange={(e) => setEstado(e.target.value)}>
                <MenuItem value="nuevo">Nuevo</MenuItem>
                <MenuItem value="bueno">Bueno</MenuItem>
                <MenuItem value="regular">Regular</MenuItem>
                <MenuItem value="mantenimiento">En mantenimiento</MenuItem>
                <MenuItem value="baja">Baja</MenuItem>
              </TextField>
            </Box>
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              <Typography component="label" sx={{ fontSize: "12px", color: "#94a3b8" }}>Contraseña Administrativa del Equipo</Typography>
              <TextField
                fullWidth
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                slotProps={{
                  input: {
                    sx: { fontFamily: "monospace" },
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton onClick={() => setShowPassword(!showPassword)} edge="end" sx={{ color: "#64748b" }}>
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    )
                  }
                }}
              />
              <Typography sx={{ color: "#64748b", fontSize: "12px", display: "inline-flex", alignItems: "center", gap: 0.5, mt: 0.5 }}>
                <LockIcon sx={{ fontSize: "12px" }} /> Información cifrada — solo visible para TI
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Card>

      {/* ── SECCIÓN 2: ESPECIFICACIONES TÉCNICAS ── */}
      <Card sx={{ p: 3 }}>
        <Typography variant="h2" sx={{ color: "#94a3b8", display: "flex", alignItems: "center", gap: 1, mb: 3, fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.8px" }}>
          <MemoryIcon sx={{ color: "#60a5fa", fontSize: "18px" }} /> Especificaciones Técnicas
        </Typography>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              <Typography component="label" sx={{ fontSize: "12px", color: "#94a3b8" }}>Procesador</Typography>
              <TextField fullWidth placeholder="Ej. Intel Core i7-1255U" value={cpu} onChange={(e) => setCpu(e.target.value)} />
            </Box>
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              <Typography component="label" sx={{ fontSize: "12px", color: "#94a3b8" }}>RAM (GB)</Typography>
              <TextField select fullWidth value={ram} onChange={(e) => setRam(e.target.value)} slotProps={{ select: { displayEmpty: true } }}>
                <MenuItem value="">Seleccionar</MenuItem>
                {["4 GB", "8 GB", "16 GB", "32 GB", "64 GB"].map((r) => (
                  <MenuItem key={r} value={r.toLowerCase().replace(" ", "")}>{r}</MenuItem>
                ))}
              </TextField>
            </Box>
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              <Typography component="label" sx={{ fontSize: "12px", color: "#94a3b8" }}>Almacenamiento / ROM</Typography>
              <TextField select fullWidth value={rom} onChange={(e) => setRom(e.target.value)} slotProps={{ select: { displayEmpty: true } }}>
                <MenuItem value="">Seleccionar</MenuItem>
                {["128 GB SSD", "256 GB SSD", "512 GB SSD", "1 TB SSD", "1 TB HDD", "2 TB HDD"].map((storage) => (
                  <MenuItem key={storage} value={storage.toLowerCase().replace(/ /g, "")}>{storage}</MenuItem>
                ))}
              </TextField>
            </Box>
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              <Typography component="label" sx={{ fontSize: "12px", color: "#94a3b8" }}>Tarjeta Gráfica</Typography>
              <TextField fullWidth placeholder="Ej. Intel Iris Xe / Integrada" value={gpu} onChange={(e) => setGpu(e.target.value)} />
            </Box>
          </Grid>
        </Grid>
      </Card>

      {/* ── BOTONES DE ACCIÓN ── */}
      <Box sx={{ display: "flex", gap: "12px", justifyContent: "flex-end", mt: 1, mb: 4 }}>
        <Button variant="outlined" color="inherit" startIcon={<RestartAltIcon />} onClick={handleLimpiarForm} sx={{ borderColor: "rgba(255, 255, 255, 0.12)", color: "#94a3b8" }}>
          Limpiar
        </Button>
        <Button variant="contained" color="primary" startIcon={<SaveIcon />} onClick={handleGuardarEquipo}>
          Guardar al Inventario
        </Button>
      </Box>

    </Box>
  );
}