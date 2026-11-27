"use client";

import React from "react";
import { useRouter } from "next/navigation";
import {
  Box,
  Typography,
  TextField,
  Button,
  Grid,
  Stack,
  Divider,
  InputAdornment,
  Container,
} from "@mui/material";
import EmailOutlined from "@mui/icons-material/EmailOutlined";
import LockOutlined from "@mui/icons-material/LockOutlined";
import Google from "@mui/icons-material/Google";
import { montserrat } from "@/app/themes/MainTheme"; // Asegúrate de que apunte a tu ruta real

export default function LoginPage() {
  const router = useRouter();

  const handleLogin = () => {
    router.push("/");
  };

  return (
    <Grid 
      container 
      sx={{ 
        minHeight: "100vh", 
        width: "100vw", // Fuerza el ancho completo de la pantalla
        margin: 0, 
        padding: 0,
        backgroundColor: "#0f1b2d" // --navy preventivo de fondo
      }}
    >
      
      {/* ── SECCIÓN IZQUIERDA: Branding e Impacto (People & Tech) ── */}
      <Grid
        size={{ xs: 12, md: 6 }}
        sx={{
          backgroundColor: "#0f1b2d", // --navy original del archivo CSS
          backgroundImage: `
            linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
          display: { xs: "none", md: "flex" },
          flexDirection: "column",
          justifyContent: "center",
          color: "white",
          p: 10,
          borderRight: "1px solid rgba(255, 255, 255, 0.07)" // Sutil división central
        }}
      >
        <Box sx={{ mb: 4 }}>
          {/* LOGO CORPORATIVO "PEOPLE & TECH" */}
          <Box sx={{ display: "flex", flexDirection: "row", alignItems: "center", gap: 2, mb: 4 }}>
            <Box
              sx={{
                width: 36,
                height: 36,
                background: "linear-gradient(135deg, #3b82f6, #0d9488)", // --accent a --teal
                borderRadius: "8px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "14px",
                fontWeight: 700,
                color: "#fff",
              }}
            >
              PC
            </Box>
            <Typography
              variant="h6"
              sx={{
                fontFamily: montserrat?.style?.fontFamily || "inherit",
                fontWeight: 700,
                color: "#F8FAFC",
                lineHeight: 1,
                fontSize: "1.1rem",
                textTransform: "uppercase",
                letterSpacing: "0.2rem",
              }}
            >
              People & Tech
            </Typography>
          </Box>

          {/* TEXTO DE CONTROL OPERATIVO */}
          <Typography
            variant="h2"
            sx={{
              fontWeight: 700,
              mb: 2,
              letterSpacing: "-0.02em",
              color: "#f0f4ff", // --text-primary
              lineHeight: 1.1,
              fontSize: "2.5rem"
            }}
          >
            Plataforma de Control de Operaciones TI
          </Typography>
          
          <Typography
            variant="h6"
            sx={{ fontWeight: 400, mb: 4, color: "#94A3B8", fontSize: "1rem" }}
          >
            Validación, preselección y asignación inteligente de hardware corporativo.
          </Typography>

          <Typography
            variant="body1"
            sx={{ maxWidth: 480, opacity: 0.6, lineHeight: 1.8, fontSize: "0.85rem" }}
          >
            Centraliza las solicitudes de activos tecnológicos del área de Talento Humano, 
            monitorea el ciclo de vida de los equipos informáticos de la empresa y gestiona 
            las credenciales del parque tecnológico bajo una infraestructura ágil y segura.
          </Typography>
        </Box>
      </Grid>

      {/* ── SECCIÓN DERECHA: Formulario (Modo Oscuro Cohesivo) ── */}
      <Grid
        size={{ xs: 12, md: 6 }}
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          backgroundColor: "#162236", // --navy-mid para el contenedor del formulario
        }}
      >
        <Container maxWidth="sm">
          <Box sx={{ textAlign: "center", mb: 4 }}>
            <Typography
              variant="h4"
              sx={{ fontWeight: 700, mb: 1, color: "#f0f4ff" }}
            >
              Iniciar Sesión
            </Typography>
            <Typography variant="body2" sx={{ color: "#94a3b8" }}>
              Ingresa al panel administrativo corporativo
            </Typography>
          </Box>

          <Stack spacing={3}>
            
            {/* Campo 1: Correo Electrónico */}
            <TextField
              fullWidth
              label="Correo Electrónico"
              placeholder="usuario@empresa.com"
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailOutlined fontSize="small" sx={{ color: "#64748b" }} />
                    </InputAdornment>
                  ),
                }
              }}
            />

            {/* Campo 2: Contraseña */}
            <TextField
              fullWidth
              type="password"
              label="Contraseña"
              placeholder="••••••••"
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockOutlined fontSize="small" sx={{ color: "#64748b" }} />
                    </InputAdornment>
                  ),
                }
              }}
            />

            {/* Botón Iniciar Sesión Primario */}
            <Button
              fullWidth
              variant="contained"
              size="large"
              onClick={handleLogin}
              sx={{
                backgroundColor: "#3b82f6", // --accent azul interactivo
                py: 1.5,
                fontWeight: 600,
                textTransform: "none",
                borderRadius: "10px", // --radius
                "&:hover": {
                  backgroundColor: "#2563eb"
                }
              }}
            >
              Acceder al Panel
            </Button>

            <Divider sx={{ borderColor: "rgba(255, 255, 255, 0.07)" }}>
              <Typography
                variant="caption"
                sx={{ fontWeight: 600, color: "#64748b", letterSpacing: "0.5px" }}
              >
                O CONTINÚA CON
              </Typography>
            </Divider>

            {/* Botón de Autenticación de Google */}
            <Button
              fullWidth
              variant="outlined"
              startIcon={<Google />}
              onClick={handleLogin}
              sx={{
                py: 1.5,
                textTransform: "none",
                fontWeight: 600,
                color: "#f0f4ff",
                borderColor: "rgba(255, 255, 255, 0.12)",
                borderRadius: "10px",
                "&:hover": {
                  borderColor: "rgba(255, 255, 255, 0.25)",
                  backgroundColor: "rgba(255, 255, 255, 0.02)"
                }
              }}
            >
              Iniciar sesión con Google
            </Button>

          </Stack>
        </Container>
      </Grid>
    </Grid>
  );
}