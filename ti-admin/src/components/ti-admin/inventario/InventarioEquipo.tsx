"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Box,
  Typography,
  Card,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";

// Íconos
import ListAltIcon from "@mui/icons-material/ListAlt";
import AddIcon from "@mui/icons-material/Add";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import PersonIcon from "@mui/icons-material/Person";
import EditIcon from "@mui/icons-material/Edit";

// Datos simulados (Ajusta la ruta)
import { INVENTARIO_INICIAL } from "@/dbservice/mockData";
import { Equipo } from "@/uitools/interfaces";

export default function ListaInventario() {
  const router = useRouter();
  
  // Estado independiente del inventario (A futuro se llenará mediante un fetch al backend)
  const [inventario, setInventario] = useState<Equipo[]>(INVENTARIO_INICIAL);

  const handleEditarEquipo = (ns: string) => {
    router.push(`/ficha-equipo?edit=${ns}`);
  };

  return (
    <Box sx={{ width: "100%", display: "flex", flexDirection: "column", gap: 3 }}>
      <Card sx={{ p: 3, bgcolor: "#162236", border: "1px solid rgba(255, 255, 255, 0.07)", borderRadius: "16px" }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
          <Typography
            variant="h2"
            sx={{
              color: "#94a3b8",
              display: "flex",
              alignItems: "center",
              gap: 1,
              fontSize: "14px",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.8px",
            }}
          >
            <ListAltIcon sx={{ color: "#60a5fa", fontSize: "20px" }} />{" "}
            Inventario General
          </Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => router.push("/ti-admin/registro")}
            sx={{ 
              fontSize: "12px", 
              py: 0.5, 
              px: 1.5,
              bgcolor: "#3b82f6",
              textTransform: "none",
              fontWeight: 600,
              "&:hover": { bgcolor: "#2563eb" }
            }}
          >
            Nuevo Equipo
          </Button>
        </Box>

        <TableContainer sx={{ border: "1px solid rgba(255, 255, 255, 0.07)", borderRadius: "10px" }}>
          <Table size="medium">
            <TableHead sx={{ bgcolor: "rgba(255, 255, 255, 0.02)" }}>
              <TableRow>
                <TableCell sx={{ fontSize: "12px", fontWeight: 600, color: "#64748b" }}>N/S</TableCell>
                <TableCell sx={{ fontSize: "12px", fontWeight: 600, color: "#64748b" }}>Marca</TableCell>
                <TableCell sx={{ fontSize: "12px", fontWeight: 600, color: "#64748b" }}>Modelo</TableCell>
                <TableCell sx={{ fontSize: "12px", fontWeight: 600, color: "#64748b" }}>Empresa</TableCell>
                <TableCell sx={{ fontSize: "12px", fontWeight: 600, color: "#64748b" }}>Asignado a</TableCell>
                <TableCell sx={{ fontSize: "12px", fontWeight: 600, color: "#64748b" }}>Estado</TableCell>
                <TableCell sx={{ fontSize: "12px", fontWeight: 600, color: "#64748b", textAlign: "right" }}>Acción</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {inventario.map((eq) => (
                <TableRow key={eq.ns} sx={{ "&:hover": { bgcolor: "rgba(255, 255, 255, 0.02)" } }}>
                  
                  {/* Número de Serie */}
                  <TableCell sx={{ fontFamily: "monospace", color: "#64748b", fontSize: "12px" }}>
                    {eq.ns}
                  </TableCell>

                  {/* Marca */}
                  <TableCell sx={{ fontSize: "13px", fontWeight: 600, color: "#f0f4ff" }}>
                    {eq.marca}
                  </TableCell>

                  {/* Modelo */}
                  <TableCell sx={{ fontSize: "13px", color: "#94a3b8" }}>
                    {eq.modelo}
                  </TableCell>

                  {/* Empresa (Asume campo empresa en mockData) */}
                  <TableCell sx={{ color: "#94a3b8", fontSize: "13px" }}>
                    {(eq as any).empresa || "PC Corporativo"}
                  </TableCell>

                  {/* Asignado a */}
                  <TableCell sx={{ fontSize: "13px", color: eq.asignado ? "#f0f4ff" : "#64748b" }}>
                    {eq.asignado || "—"}
                  </TableCell>

                  {/* Estado */}
                  <TableCell>
                    {eq.estado === "disponible" ? (
                      <Box sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, px: 1.5, py: 0.5, borderRadius: "20px", fontSize: "11px", fontWeight: 600, bgcolor: "rgba(34, 197, 94, 0.1)", color: "#4ade80" }}>
                        <CheckCircleIcon sx={{ fontSize: "12px" }} /> Disponible
                      </Box>
                    ) : (
                      <Box sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, px: 1.5, py: 0.5, borderRadius: "20px", fontSize: "11px", fontWeight: 600, bgcolor: "rgba(245, 158, 11, 0.1)", color: "#f59e0b" }}>
                        <PersonIcon sx={{ fontSize: "12px" }} /> Asignado
                      </Box>
                    )}
                  </TableCell>

                  {/* Acción */}
                  <TableCell sx={{ textAlign: "right" }}>
                    <Button
                      variant="outlined"
                      size="small"
                      onClick={() => handleEditarEquipo(eq.ns)}
                      sx={{ 
                        borderColor: "rgba(255, 255, 255, 0.12)", 
                        color: "#94a3b8", 
                        minWidth: "auto", 
                        p: "6px",
                        "&:hover": { bgcolor: "rgba(255, 255, 255, 0.04)", borderColor: "rgba(255, 255, 255, 0.3)", color: "#f0f4ff" }
                      }}
                    >
                      <EditIcon sx={{ fontSize: "16px" }} />
                    </Button>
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