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
  TextField,
  MenuItem,
} from "@mui/material";

// Íconos
import InboxIcon from "@mui/icons-material/Inbox";
import PersonIcon from "@mui/icons-material/Person";

// Datos simulados (Ajusta la ruta según tu proyecto)
import { SOLICITUDES_INICIALES } from "@/dbservice/mockData";

// Mock de técnicos de TI disponibles para asignar
const TECNICOS_TI = [
  "Daniel Guevara",
  "Juan Pablo Chávez",
];

export default function SolicitudesTickets() {
  // Inicializamos el estado asegurándonos de tener los campos de asunto y urgencia
  const [solicitudes, setSolicitudes] = useState(() =>
    SOLICITUDES_INICIALES.map((sol: any) => ({
      ...sol,
      fechaRegistro: sol.ingreso, // Reutilizamos el dato simulado
      tecnicoAsignado: "", // Por defecto sin asignar
      asunto: sol.asunto || "Revisión de equipo / Soporte general", // Mock por si falta el dato
      urgencia: sol.urgencia || (Math.random() > 0.7 ? "Alta" : "Media"), // Mock aleatorio temporal
    }))
  );

  // Manejador para actualizar el técnico asignado a un ticket específico
  const handleAsignarTecnico = (ticketId: number | string, tecnico: string) => {
    setSolicitudes((prev) =>
      prev.map((sol) =>
        sol.id === ticketId ? { ...sol, tecnicoAsignado: tecnico } : sol
      )
    );
  };

  // Helper visual para el nivel de urgencia
  const renderUrgencia = (nivel: string) => {
    let color = "#3b82f6"; // Baja - Azul
    let bg = "rgba(59, 130, 246, 0.1)";
    
    if (nivel.toLowerCase() === "alta") {
      color = "#ef4444"; // Roja
      bg = "rgba(239, 68, 68, 0.1)";
    } else if (nivel.toLowerCase() === "media") {
      color = "#f59e0b"; // Amarilla
      bg = "rgba(245, 158, 11, 0.1)";
    }

    return (
      <Box
        sx={{
          display: "inline-block",
          px: 1.5,
          py: 0.5,
          borderRadius: "20px",
          fontSize: "11px",
          fontWeight: 600,
          bgcolor: bg,
          color: color,
        }}
      >
        {nivel}
      </Box>
    );
  };

  return (
    <Box sx={{ width: "100%", display: "flex", flexDirection: "column", gap: 3 }}>
      <Card
        sx={{
          p: 3,
          bgcolor: "#162236",
          border: "1px solid rgba(255, 255, 255, 0.07)",
          borderRadius: "16px",
        }}
      >
        <Typography
          variant="h2"
          sx={{
            color: "#94a3b8",
            display: "flex",
            alignItems: "center",
            gap: 1,
            mb: 2.5,
            fontSize: "14px",
            textTransform: "uppercase",
            letterSpacing: "0.8px",
            fontWeight: 600,
          }}
        >
          <InboxIcon sx={{ color: "#60a5fa", fontSize: "20px" }} /> Bandeja de
          Solicitudes y Tickets
        </Typography>

        <TableContainer
          sx={{
            border: "1px solid rgba(255, 255, 255, 0.07)",
            borderRadius: "10px",
          }}
        >
          <Table size="medium">
            <TableHead sx={{ bgcolor: "rgba(255, 255, 255, 0.02)" }}>
              <TableRow>
                <TableCell sx={{ fontSize: "12px", fontWeight: 600, color: "#64748b" }}>
                  #
                </TableCell>
                <TableCell sx={{ fontSize: "12px", fontWeight: 600, color: "#64748b" }}>
                  Colaborador
                </TableCell>
                <TableCell sx={{ fontSize: "12px", fontWeight: 600, color: "#64748b" }}>
                  Asunto del Ticket
                </TableCell>
                <TableCell sx={{ fontSize: "12px", fontWeight: 600, color: "#64748b" }}>
                  Urgencia
                </TableCell>
                <TableCell sx={{ fontSize: "12px", fontWeight: 600, color: "#64748b" }}>
                  Fecha de Registro
                </TableCell>
                <TableCell sx={{ fontSize: "12px", fontWeight: 600, color: "#64748b" }}>
                  Asignado a (TI)
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {solicitudes.map((sol) => (
                <TableRow
                  key={sol.id}
                  sx={{ "&:hover": { bgcolor: "rgba(255, 255, 255, 0.02)" } }}
                >
                  {/* ID */}
                  <TableCell sx={{ fontFamily: "monospace", color: "#64748b" }}>
                    {sol.id}
                  </TableCell>

                  {/* Colaborador */}
                  <TableCell sx={{ fontWeight: 600, color: "#f0f4ff" }}>
                    {sol.colaborador}
                  </TableCell>

                  {/* Asunto del Ticket */}
                  <TableCell sx={{ color: "#f0f4ff", fontSize: "13px" }}>
                    {sol.asunto}
                  </TableCell>

                  {/* Urgencia */}
                  <TableCell>
                    {renderUrgencia(sol.urgencia)}
                  </TableCell>

                  {/* Fecha de Registro */}
                  <TableCell sx={{ color: "#94a3b8", fontSize: "13px" }}>
                    {sol.fechaRegistro}
                  </TableCell>

                  {/* Asignado a (TI) - Select Interactivo */}
                  <TableCell>
                    <TextField
                      select
                      size="small"
                      value={sol.tecnicoAsignado}
                      onChange={(e) =>
                        handleAsignarTecnico(sol.id, e.target.value)
                      }
                      slotProps={{
                        select: {
                          displayEmpty: true,
                        },
                      }}
                      sx={{
                        minWidth: "160px",
                        "& .MuiOutlinedInput-root": {
                          color: sol.tecnicoAsignado ? "#f0f4ff" : "#64748b",
                          bgcolor: "rgba(255, 255, 255, 0.02)",
                          fontSize: "13px",
                          "& fieldset": {
                            borderColor: "rgba(255, 255, 255, 0.12)",
                          },
                          "&:hover fieldset": {
                            borderColor: "rgba(255, 255, 255, 0.2)",
                          },
                          "&.Mui-focused fieldset": { borderColor: "#3b82f6" },
                        },
                        "& .MuiSvgIcon-root": { color: "#94a3b8" },
                      }}
                    >
                      <MenuItem
                        value=""
                        disabled
                        sx={{ fontSize: "13px", color: "#94a3b8" }}
                      >
                        Seleccionar técnico...
                      </MenuItem>
                      {TECNICOS_TI.map((tecnico) => (
                        <MenuItem
                          key={tecnico}
                          value={tecnico}
                          sx={{ fontSize: "13px" }}
                        >
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 1,
                            }}
                          >
                            <PersonIcon sx={{ fontSize: "16px", color: "#60a5fa" }} />
                            {tecnico}
                          </Box>
                        </MenuItem>
                      ))}
                    </TextField>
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


