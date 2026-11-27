"use client";

import React, { useState } from "react";
import {
  Box,
  Typography,
  Card,
  TextField,
  MenuItem,
  Button,
  Stack,
  Snackbar,
  Alert,
  TextFieldProps,
} from "@mui/material";
import Grid from "@mui/material/Grid";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import SendIcon from "@mui/icons-material/Send";
import AttachFileIcon from "@mui/icons-material/AttachFile";

// ── CONSTANTES Y ESTILOS GLOBALES DEL COMPONENTE ──
// Mover esto fuera evita que se re-evalúe en cada render
const initialFormState = {
  asunto: "",
  categoria: "",
  prioridad: "media",
  descripcion: "",
};

// Asumiendo que estos arreglos vienen de algún lado, los definimos aquí para el ejemplo
const CATEGORIAS = [
  { value: "hardware", label: "Hardware" },
  { value: "software", label: "Software" },
  { value: "red", label: "Red / Internet" },
];

const PRIORIDADES = [
  { value: "baja", label: "Baja" },
  { value: "media", label: "Media" },
  { value: "alta", label: "Alta" },
];

const textFieldSx = {
  "& .MuiOutlinedInput-root": {
    color: "#f0f4ff",
    bgcolor: "rgba(255, 255, 255, 0.02)",
    "& fieldset": { borderColor: "rgba(255, 255, 255, 0.12)" },
    "&:hover fieldset": { borderColor: "rgba(255, 255, 255, 0.2)" },
    "&.Mui-focused fieldset": { borderColor: "#3b82f6" },
  },
  "& .MuiInputLabel-root": { color: "#94a3b8" },
  "& .MuiInputLabel-root.Mui-focused": { color: "#3b82f6" },
  "& .MuiSvgIcon-root": { color: "#94a3b8" },
};

// ── COMPONENTE AUXILIAR PARA DRY (Don't Repeat Yourself) ──
// Agrupa el Grid y las props repetitivas del TextField
type CustomFieldProps = { gridSize: any } & TextFieldProps;

const CustomGridField = ({ gridSize, ...props }: CustomFieldProps) => (
  <Grid size={gridSize}>
    <TextField fullWidth variant="outlined" sx={textFieldSx} {...props} />
  </Grid>
);

export default function SolicitudTicket() {
  // ── ESTADOS DEL FORMULARIO ──
  const [formData, setFormData] = useState(initialFormState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // ── HANDLERS ──
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulación de envío al backend
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
      setFormData(initialFormState); // Limpieza usando la constante
    }, 1500);
  };

  return (
    <Box sx={{ width: "100%", maxWidth: "800px", margin: "0 auto" }}>
      
      {/* ── HEADER DE LA PÁGINA ── */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h1" sx={{ color: "#f0f4ff", display: "flex", alignItems: "center", gap: 1.5, mb: 1, fontSize: "24px", fontWeight: 700 }}>
          <SupportAgentIcon sx={{ color: "#60a5fa", fontSize: "32px" }} /> Centro de Soporte TI
        </Typography>
        <Typography sx={{ color: "#94a3b8", fontSize: "15px" }}>
          ¿Tienes algún problema con tu equipo o necesitas ayuda técnica? Crea un ticket y nuestro equipo te atenderá a la brevedad.
        </Typography>
      </Box>

      {/* ── CARD DEL FORMULARIO ── */}
      <Card
        component="form"
        onSubmit={handleSubmit}
        sx={{ p: { xs: 3, md: 4 }, bgcolor: "#162236", border: "1px solid rgba(255, 255, 255, 0.07)", borderRadius: "16px", backgroundImage: "none" }}
      >
        <Grid container spacing={3}>
          
          {/* Fila 1: Asunto */}
          <CustomGridField
            gridSize={{ xs: 12 }}
            required
            label="Asunto / Resumen del problema"
            name="asunto"
            value={formData.asunto}
            onChange={handleChange}
            placeholder="Ej. Mi monitor no enciende / Necesito acceso a la VPN"
          />

          {/* Fila 2: Categoría y Prioridad */}
          <CustomGridField
            select
            gridSize={{ xs: 12, sm: 6 }}
            required
            label="Categoría"
            name="categoria"
            value={formData.categoria}
            onChange={handleChange}
          >
            {CATEGORIAS.map((option) => (
              <MenuItem key={option.value} value={option.value}>{option.label}</MenuItem>
            ))}
          </CustomGridField>

          <CustomGridField
            select
            gridSize={{ xs: 12, sm: 6 }}
            required
            label="Nivel de impacto (Prioridad)"
            name="prioridad"
            value={formData.prioridad}
            onChange={handleChange}
          >
            {PRIORIDADES.map((option) => (
              <MenuItem key={option.value} value={option.value}>{option.label}</MenuItem>
            ))}
          </CustomGridField>

          {/* Fila 3: Descripción detallada */}
          <CustomGridField
            gridSize={{ xs: 12 }}
            required
            multiline
            rows={5}
            label="Descripción detallada"
            name="descripcion"
            value={formData.descripcion}
            onChange={handleChange}
            placeholder="Describe el problema con el mayor detalle posible. ¿Qué estabas haciendo cuando ocurrió? ¿Apareció algún mensaje de error?"
          />

          {/* Fila 4: Banner Informativo */}
          <Grid size={{ xs: 12 }}>
            <Box sx={{ display: "flex", gap: 1.5, p: 2, bgcolor: "rgba(59, 130, 246, 0.05)", borderRadius: "8px", border: "1px solid rgba(59, 130, 246, 0.2)" }}>
              <InfoOutlinedIcon sx={{ color: "#60a5fa", fontSize: "20px" }} />
              <Typography sx={{ color: "#94a3b8", fontSize: "13px", lineHeight: 1.5 }}>
                Al enviar este ticket, se registrará la información de tu equipo y usuario automáticamente. Podrás dar seguimiento a tu solicitud en la sección de <strong>Historial de tickets</strong>.
              </Typography>
            </Box>
          </Grid>
        </Grid>

        {/* ── ACCIONES ── */}
        <Stack direction="row" spacing={2} sx={{ justifyContent: "flex-end", mt: 4, pt: 3, borderTop: "1px solid rgba(255, 255, 255, 0.07)" }}>
          <Button
            variant="outlined"
            onClick={() => setFormData(initialFormState)}
            sx={{
              color: "#94a3b8",
              borderColor: "rgba(255, 255, 255, 0.12)",
              textTransform: "none",
              "&:hover": { borderColor: "rgba(255, 255, 255, 0.3)", bgcolor: "rgba(255, 255, 255, 0.04)" },
            }}
          >
            Descartar
          </Button>
          <Button
            type="submit"
            variant="contained"
            disabled={isSubmitting || !formData.asunto || !formData.categoria || !formData.descripcion}
            endIcon={<SendIcon />}
            sx={{ bgcolor: "#3b82f6", textTransform: "none", fontWeight: 600, "&:hover": { bgcolor: "#2563eb" } }}
          >
            {isSubmitting ? "Enviando..." : "Enviar Solicitud"}
          </Button>
        </Stack>
      </Card>

      {/* ── FEEDBACK VISUAL ── */}
      <Snackbar open={showSuccess} autoHideDuration={4000} onClose={() => setShowSuccess(false)} anchorOrigin={{ vertical: "bottom", horizontal: "right" }}>
        <Alert onClose={() => setShowSuccess(false)} severity="success" variant="filled" sx={{ width: "100%", bgcolor: "#10b981", color: "#fff", fontWeight: 500 }}>
          ¡Ticket enviado exitosamente! TI te contactará pronto.
        </Alert>
      </Snackbar>
    </Box>
  );
}