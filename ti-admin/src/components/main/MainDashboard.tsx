"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Box,
  Typography,
  Card,
  Grid,
  TextField,
  MenuItem,
  CardActionArea,
} from "@mui/material";

// Íconos
import DashboardIcon from "@mui/icons-material/Dashboard";
import LaptopIcon from "@mui/icons-material/Laptop";
import AddBoxIcon from "@mui/icons-material/AddBox";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import InboxIcon from "@mui/icons-material/Inbox";
import BadgeIcon from "@mui/icons-material/Badge";
import AssignmentIcon from "@mui/icons-material/Assignment";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import PersonIcon from "@mui/icons-material/Person";

// ── ESTRUCTURA DE ACCESOS POR ROL ──
const ACCESOS_POR_ROL = {
  ti_admin: [
    { title: "Tickets/Solicitudes Pendientes", desc: "Revisar y asignar técnicos a los incidentes recibidos", icon: <InboxIcon />, href: "/ti-admin/solicitudes", color: "#f59e0b" },
    { title: "Vista de Inventario", desc: "Catálogo rápido de hardware de la empresa", icon: <LaptopIcon />, href: "/ti-admin/inventario", color: "#10b981" },
    { title: "Asignación de Equipo", desc: "Vincular dispositivos del stock a colaboradores", icon: <AssignmentIcon />, href: "/ti-admin/asignacion", color: "#8b5cf6" },
    { title: "Registro de Equipo", desc: "Dar de alta nuevos dispositivos físicos en almacén", icon: <AddBoxIcon />, href: "/ti-admin/registro", color: "#3b82f6" },
  ],
  administrativo: [
    { title: "Gestión de Usuarios", desc: "Altas, bajas y consulta del directorio corporativo", icon: <PeopleAltIcon />, href: "/administrativo/usuarios", color: "#8b5cf6" },
    { title: "Gestión de Roles", desc: "Configurar permisos de accesos y operaciones por rol", icon: <AdminPanelSettingsIcon />, href: "/administrativo/roles", color: "#ec4899" },
    { title: "Configuración de Cuenta", desc: "Administrar tus datos generales y credenciales de acceso", icon: <PersonIcon />, href: "/administrativo/configuracion", color: "#3b82f6" },
  ],
  general: [
    { title: "Equipo para Nuevo Ingreso", desc: "Registrar datos y solicitar el kit técnico de un onboarding", icon: <BadgeIcon />, href: "/people/nuevo-ingreso", color: "#10b981" },
    { title: "Solicitud de Ticket General", desc: "Reportar un fallo de hardware, software o accesos a TI", icon: <SupportAgentIcon />, href: "/people/ticket-general", color: "#f59e0b" },
    { title: "Tickets Pendientes e Historial", desc: "Dar seguimiento a solicitudes activas y reportes cerrados", icon: <AssignmentIcon />, href: "/people/tickets-pendientes-historial", color: "#3b82f6" },
  ]
};

export default function MainDashboard() {
  const router = useRouter();
  
  // Estado temporal para simular el rol logueado (A futuro esto vendrá de tu Auth Context)
  const [currentRole, setCurrentRole] = useState<"ti_admin" | "administrativo" | "general">("ti_admin");

  // Obtenemos los accesos correspondientes al rol actual
  const accesosActivos = ACCESOS_POR_ROL[currentRole];

  return (
    <Box sx={{ width: "90%", mx: "auto", display: "flex", flexDirection: "column", gap: 4, pt: 2, pb: 6 }}>
      
      {/* ── CONTROL TEMPORAL PARA PRUEBAS DE ROL (Puedes borrar esto cuando conectes tu backend) ── */}
      <Box sx={{ display: "flex", justifyContent: "flex-end", mb: -2 }}>
        <TextField
          select
          size="small"
          value={currentRole}
          onChange={(e) => setCurrentRole(e.target.value as any)}
          sx={{
            minWidth: "200px",
            "& .MuiOutlinedInput-root": {
              color: "#60a5fa",
              bgcolor: "rgba(59, 130, 246, 0.1)",
              "& fieldset": { borderColor: "rgba(59, 130, 246, 0.3)" },
              "&:hover fieldset": { borderColor: "rgba(59, 130, 246, 0.5)" },
            },
            "& .MuiSvgIcon-root": { color: "#60a5fa" }
          }}
        >
          <MenuItem value="ti_admin">Ver como: TI Admin</MenuItem>
          <MenuItem value="administrativo">Ver como: Administrativo</MenuItem>
          <MenuItem value="general">Ver como: General</MenuItem>
        </TextField>
      </Box>

      {/* ── PAGE HEADER ── */}
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 2 }}>
        <Box>
          <Typography variant="h1" sx={{ color: "#f0f4ff", display: "flex", alignItems: "center", gap: 1.5, mb: 0.5, fontSize: "28px", fontWeight: 700 }}>
            <DashboardIcon sx={{ color: "#3b82f6", fontSize: "32px" }} /> Hola, bienvenido.
          </Typography>
          <Typography sx={{ color: "#94a3b8", fontSize: "16px" }}>
            ¿Qué deseas hacer hoy? Selecciona una acción rápida para comenzar.
          </Typography>
        </Box>
      </Box>

      {/* ── GRID DE ACCESOS RÁPIDOS ── */}
      <Grid container spacing={3}>
        {accesosActivos.map((acceso, idx) => (
          <Grid key={idx} size={{ xs: 12, sm: 6, md: 4 }}>
            <Card 
              sx={{ 
                bgcolor: "#162236", 
                border: "1px solid rgba(255, 255, 255, 0.07)", 
                borderRadius: "16px",
                transition: "transform 0.2s, box-shadow 0.2s",
                "&:hover": {
                  transform: "translateY(-4px)",
                  boxShadow: `0 8px 24px ${acceso.color}15`,
                  borderColor: `${acceso.color}50`
                }
              }}
            >
              <CardActionArea 
                onClick={() => router.push(acceso.href)}
                sx={{ p: 3, height: "100%", display: "flex", flexDirection: "column", alignItems: "flex-start", justifyContent: "flex-start" }}
              >
                {/* Ícono superior */}
                <Box 
                  sx={{ 
                    p: 1.5, 
                    borderRadius: "12px", 
                    bgcolor: `${acceso.color}15`, 
                    color: acceso.color, 
                    display: "flex",
                    mb: 2.5
                  }}
                >
                  {React.cloneElement(acceso.icon, { sx: { fontSize: "32px" } })}
                </Box>
                
                {/* Textos */}
                <Typography sx={{ fontSize: "16px", fontWeight: 600, color: "#f0f4ff", mb: 1 }}>
                  {acceso.title}
                </Typography>
                <Typography sx={{ fontSize: "13px", color: "#94a3b8", lineHeight: 1.5 }}>
                  {acceso.desc}
                </Typography>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>

    </Box>
  );
}