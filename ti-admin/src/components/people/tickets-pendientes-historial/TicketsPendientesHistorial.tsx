"use client";

import React, { useState } from "react";
import {
  Box,
  Typography,
  Card,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";

// Íconos
import AssignmentIcon from "@mui/icons-material/Assignment";
import HourglassEmptyIcon from "@mui/icons-material/HourglassEmpty";
import HistoryIcon from "@mui/icons-material/History";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";

// ── DATOS SIMULADOS PARA LA VISTA DEL EMPLEADO ──
const TICKETS_PENDIENTES = [
  {
    id: "TK-1042",
    fecha: "17 Jun 2026",
    asunto: "Mi monitor principal no enciende",
    tecnico: "Juan Pablo Chávez",
    ultimaActualizacion: "Hace 2 horas",
  },
  {
    id: "TK-1045",
    fecha: "16 Jun 2026",
    asunto: "Actualización de licencias de Adobe",
    tecnico: "Pendiente de asignar",
    ultimaActualizacion: "Ayer",
  },
];

const HISTORIAL_TICKETS = [
  {
    id: "TK-0988",
    fecha: "10 Jun 2026",
    asunto: "Acceso denegado a la VPN",
    fechaCierre: "11 Jun 2026",
    resolucion: "Se restableció la contraseña y se sincronizó el token.",
  },
  {
    id: "TK-0912",
    fecha: "25 May 2026",
    asunto: "Cambio de teclado defectuoso",
    fechaCierre: "26 May 2026",
    resolucion: "Se entregó equipo nuevo (Logitech MX).",
  },
  {
    id: "TK-0850",
    fecha: "02 May 2026",
    asunto: "Solicitud de monitor extra",
    fechaCierre: "03 May 2026",
    resolucion: "Rechazada por falta de stock disponible.",
  },
];

export default function MisTickets() {
  const [pendientes] = useState(TICKETS_PENDIENTES);
  const [historial] = useState(HISTORIAL_TICKETS);

  return (
    <Box sx={{ width: "100%", display: "flex", flexDirection: "column", gap: 4, pt: 2, pb: 6 }}>
      
      {/* ── HEADER DE LA PÁGINA ── */}
      <Box>
        <Typography variant="h1" sx={{ color: "#f0f4ff", display: "flex", alignItems: "center", gap: 1.5, mb: 1, fontSize: "24px", fontWeight: 700 }}>
          <AssignmentIcon sx={{ color: "#60a5fa", fontSize: "32px" }} /> Mis Solicitudes
        </Typography>
        <Typography sx={{ color: "#94a3b8", fontSize: "15px" }}>
          Da seguimiento a tus tickets activos y consulta el historial de tus reportes anteriores.
        </Typography>
      </Box>

      {/* ── TABLA 1: TICKETS PENDIENTES ── */}
      <Card sx={{ p: { xs: 2, md: 3 }, bgcolor: "#162236", border: "1px solid rgba(255, 255, 255, 0.07)", borderRadius: "16px", backgroundImage: "none" }}>
        <Typography variant="h2" sx={{ color: "#f0f4ff", display: "flex", alignItems: "center", gap: 1, mb: 2.5, fontSize: "15px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px" }}>
          <HourglassEmptyIcon sx={{ color: "#f59e0b", fontSize: "20px" }} /> Solicitudes en curso
        </Typography>
        
        <TableContainer sx={{ border: "1px solid rgba(255, 255, 255, 0.07)", borderRadius: "10px" }}>
          <Table size="medium">
            <TableHead sx={{ bgcolor: "rgba(255, 255, 255, 0.03)" }}>
              <TableRow>
                <TableCell sx={{ fontSize: "12px", fontWeight: 600, color: "#64748b" }}>ID</TableCell>
                <TableCell sx={{ fontSize: "12px", fontWeight: 600, color: "#64748b" }}>Fecha</TableCell>
                <TableCell sx={{ fontSize: "12px", fontWeight: 600, color: "#64748b" }}>Asunto</TableCell>
                <TableCell sx={{ fontSize: "12px", fontWeight: 600, color: "#64748b" }}>Técnico Asignado</TableCell>
                <TableCell sx={{ fontSize: "12px", fontWeight: 600, color: "#64748b" }}>Última Actualización</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {pendientes.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} sx={{ textAlign: "center", py: 4, color: "#94a3b8" }}>
                    No tienes solicitudes en curso en este momento.
                  </TableCell>
                </TableRow>
              ) : (
                pendientes.map((ticket) => (
                  <TableRow key={ticket.id} sx={{ "&:hover": { bgcolor: "rgba(255, 255, 255, 0.02)" } }}>
                    {/* ID */}
                    <TableCell sx={{ fontFamily: "monospace", color: "#64748b", fontWeight: 600 }}>
                      {ticket.id}
                    </TableCell>
                    
                    {/* Fecha */}
                    <TableCell sx={{ color: "#94a3b8", fontSize: "13px" }}>
                      {ticket.fecha}
                    </TableCell>
                    
                    {/* Asunto */}
                    <TableCell sx={{ fontWeight: 500, color: "#f0f4ff", fontSize: "13px" }}>
                      {ticket.asunto}
                    </TableCell>
                    
                    {/* Técnico Asignado */}
                    <TableCell>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1, color: ticket.tecnico.includes("Pendiente") ? "#94a3b8" : "#f0f4ff", fontSize: "13px" }}>
                        <SupportAgentIcon sx={{ fontSize: "16px", color: ticket.tecnico.includes("Pendiente") ? "#64748b" : "#60a5fa" }} />
                        {ticket.tecnico}
                      </Box>
                    </TableCell>
                    
                    {/* Última Actualización */}
                    <TableCell sx={{ color: "#94a3b8", fontSize: "13px", fontStyle: "italic" }}>
                      {ticket.ultimaActualizacion}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>

      {/* ── TABLA 2: HISTORIAL DE TICKETS (CERRADOS/RESUELTOS) ── */}
      <Card sx={{ p: { xs: 2, md: 3 }, bgcolor: "#162236", border: "1px solid rgba(255, 255, 255, 0.07)", borderRadius: "16px", backgroundImage: "none" }}>
        <Typography variant="h2" sx={{ color: "#94a3b8", display: "flex", alignItems: "center", gap: 1, mb: 2.5, fontSize: "15px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px" }}>
          <HistoryIcon sx={{ color: "#64748b", fontSize: "20px" }} /> Historial de Tickets
        </Typography>
        
        <TableContainer sx={{ border: "1px solid rgba(255, 255, 255, 0.04)", borderRadius: "10px" }}>
          <Table size="medium">
            <TableHead sx={{ bgcolor: "rgba(255, 255, 255, 0.02)" }}>
              <TableRow>
                <TableCell sx={{ fontSize: "12px", fontWeight: 600, color: "#64748b" }}>ID</TableCell>
                <TableCell sx={{ fontSize: "12px", fontWeight: 600, color: "#64748b" }}>Fecha de reporte</TableCell>
                <TableCell sx={{ fontSize: "12px", fontWeight: 600, color: "#64748b" }}>Asunto</TableCell>
                <TableCell sx={{ fontSize: "12px", fontWeight: 600, color: "#64748b" }}>Fecha de Cierre</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {historial.map((ticket) => (
                <TableRow key={ticket.id} sx={{ "&:hover": { bgcolor: "rgba(255, 255, 255, 0.01)" } }}>
                  {/* ID */}
                  <TableCell sx={{ fontFamily: "monospace", color: "#64748b" }}>
                    {ticket.id}
                  </TableCell>
                  
                  {/* Fecha Reporte */}
                  <TableCell sx={{ color: "#64748b", fontSize: "13px" }}>
                    {ticket.fecha}
                  </TableCell>
                  
                  {/* Asunto */}
                  <TableCell sx={{ color: "#94a3b8", fontWeight: 500, fontSize: "13px" }}>
                    {ticket.asunto}
                  </TableCell>
                  
                  {/* Fecha Cierre */}
                  <TableCell sx={{ color: "#64748b", fontSize: "13px" }}>
                    {ticket.fechaCierre}
                  </TableCell>
                  
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>

    </Box>
  );
}