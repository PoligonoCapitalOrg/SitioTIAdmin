"use client";

import React, { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { 
  Box, 
  Button, 
  Typography, 
  IconButton, 
  Stack, 
  Menu, 
  MenuItem, 
  ListItemIcon, 
  ListItemText 
} from "@mui/material";

// Íconos principales
import { 
  AccountCircle, 
  Logout, 
  Settings,
  ExpandMore,
  Computer,
  PeopleAlt,
  AdminPanelSettings
} from "@mui/icons-material";

// 1. Configuración de navegación con soporte para hijos (dropdowns)
const navConfig = [
  {
    label: "TI Admin",
    icon: Computer,
    children: [
      { label: "Tickets/Solicitudes Pendientes", href: "/ti-admin/solicitudes" },
      { label: "Vista de inventario", href: "/ti-admin/inventario" },
      { label: "Asignación de Equipo", href: "/ti-admin/asignacion" },
      { label: "Registro de Equipo", href: "/ti-admin/registro" },
    ]
  },
  {
    label: "People y General",
    icon: PeopleAlt,
    children: [
      { label: "Equipo para nuevo ingreso", href: "/people/nuevo-ingreso" },
      { label: "Solicitud de ticket general", href: "/people/ticket-general" },
      { label: "Tickets pendientes e historial", href: "/people/tickets-pendientes-historial" },
    ]
  },
  {
    label: "Administrativo",
    icon: AdminPanelSettings,
    children: [
      { label: "Gestión de usuarios", href: "/administrativo/usuarios" },
      { label: "Gestión de roles", href: "/administrativo/roles" },
      { label: "Datos generales de la cuenta/usuario", href: "/administrativo/configuracion" },
    ]
  },
];

// Helper para manejar estilos dinámicos de las pestañas
const getTabStyles = (isActive: boolean) => ({
  padding: "6px 16px",
  borderRadius: "8px",
  fontSize: "13px",
  fontWeight: 500,
  textTransform: "none",
  minWidth: "auto",
  transition: "all 0.2s",
  color: isActive ? "#60a5fa" : "#94a3b8",
  backgroundColor: isActive ? "rgba(59, 130, 246, 0.15)" : "transparent",
  border: isActive
    ? "1px solid rgba(59, 130, 246, 0.3)"
    : "1px solid transparent",
  "&:hover": {
    backgroundColor: isActive
      ? "rgba(59, 130, 246, 0.2)"
      : "rgba(255, 255, 255, 0.04)",
    color: isActive ? "#60a5fa" : "#f0f4ff",
  },
});

// 2. Subcomponente para renderizar cada botón con su dropdown
const NavGroup = ({ item, pathname, router }: { item: any, pathname: string, router: any }) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleNavigate = (href: string) => {
    handleClose();
    router.push(href);
  };

  // Comprueba si alguna de las sub-rutas está activa para iluminar el botón principal
  const isActive = item.children.some((child: any) => pathname.startsWith(child.href));

  return (
    <>
      <Button
        onClick={handleOpen}
        startIcon={<item.icon sx={{ fontSize: "16px !important" }} />}
        endIcon={
          <ExpandMore 
            sx={{ 
              fontSize: "16px !important",
              transform: open ? "rotate(180deg)" : "rotate(0deg)",
              transition: "transform 0.2s"
            }} 
          />
        }
        sx={getTabStyles(isActive)}
      >
        {item.label}
      </Button>
      
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        transformOrigin={{ horizontal: "left", vertical: "top" }}
        anchorOrigin={{ horizontal: "left", vertical: "bottom" }}
        slotProps={{
          paper: {
            sx: {
              elevation: 0,
              overflow: "visible",
              mt: 1,
              bgcolor: "#162236",
              border: "1px solid rgba(255, 255, 255, 0.07)",
              borderRadius: "10px",
              minWidth: "200px",
              "& .MuiMenuItem-root": {
                fontSize: "13px",
                color: "#f0f4ff",
                py: 1.2,
                px: 2,
                "&:hover": {
                  bgcolor: "rgba(255, 255, 255, 0.04)",
                },
                "&.Mui-selected": {
                  bgcolor: "rgba(59, 130, 246, 0.15)",
                  color: "#60a5fa",
                }
              },
            },
          },
        }}
      >
        {item.children.map((child: any) => (
          <MenuItem 
            key={child.label} 
            onClick={() => handleNavigate(child.href)}
            selected={pathname === child.href}
          >
            {child.label}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
};

export default function TopNav() {
  const router = useRouter();
  const pathname = usePathname();

  // ── ESTADO PARA EL ANCLAJE DEL MENÚ FLOTANTE DEL PERFIL ──
  const [profileAnchorEl, setProfileAnchorEl] = useState<null | HTMLElement>(null);
  const profileOpen = Boolean(profileAnchorEl);

  const handleOpenProfileMenu = (event: React.MouseEvent<HTMLElement>) => {
    setProfileAnchorEl(event.currentTarget);
  };

  const handleCerrarProfileMenu = () => {
    setProfileAnchorEl(null);
  };

  const handleGoSettings = () => {
    handleCerrarProfileMenu();
    router.push("/administrativo/configuracion");
  };

  const handleLogoutAction = () => {
    handleCerrarProfileMenu();
    router.push("/login");
  };

  return (
    <Box
      component="nav"
      sx={{
        backgroundColor: "#162236", // --navy-mid
        borderBottom: "1px solid rgba(255, 255, 255, 0.07)", // --border
        padding: "0 32px",
        height: "60px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      {/* ── TOPNAV BRAND ── */}
      <Box
        component={Link}
        href="/"
        sx={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          cursor: "pointer",
          textDecoration: "none",
          "&:hover": {
            opacity: 0.85,
          },
        }}
      >
        <Box
          sx={{
            width: 28,
            height: 28,
            background: "linear-gradient(135deg, #3b82f6, #0d9488)", // --accent to --teal
            borderRadius: "8px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "12px",
            fontWeight: 700,
            color: "#fff",
          }}
        >
          PC
        </Box>
        <Typography
          sx={{
            fontSize: "16px",
            fontWeight: 600,
            color: "#f0f4ff", // --text-primary
            letterSpacing: "-0.3px",
          }}
        >
          People & Tech
        </Typography>
      </Box>

      {/* ── NAV TABS ── */}
      <Box sx={{ display: "flex", gap: "4px" }}>
        
        {/* Renderizado dinámico usando el subcomponente */}
        {navConfig.map((item) => (
          <NavGroup 
            key={item.label} 
            item={item} 
            pathname={pathname} 
            router={router} 
          />
        ))}

        <Stack direction="row" spacing={1} sx={{ alignItems: "center", ml: 1 }}>
          {/* Botón único del Avatar */}
          <IconButton
            aria-label="Profile"
            aria-controls={profileOpen ? "profile-menu" : undefined}
            aria-haspopup="true"
            aria-expanded={profileOpen ? "true" : undefined}
            onClick={handleOpenProfileMenu}
            sx={{
              color: "#60a5fa",
              padding: 0.5,
              "&:hover": {
                backgroundColor: "rgba(26, 51, 90, 0.04)",
              },
            }}
          >
            <AccountCircle fontSize="large" />
          </IconButton>

          {/* Menú Flotante Desplegable (Dropdown de Perfil) */}
          <Menu
            id="profile-menu"
            anchorEl={profileAnchorEl}
            open={profileOpen}
            onClose={handleCerrarProfileMenu}
            onClick={handleCerrarProfileMenu}
            transformOrigin={{ horizontal: "right", vertical: "top" }}
            anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
            slotProps={{
              paper: {
                sx: {
                  elevation: 0,
                  overflow: "visible",
                  mt: 1.5,
                  bgcolor: "#162236",
                  border: "1px solid rgba(255, 255, 255, 0.07)",
                  borderRadius: "10px",
                  "& .MuiMenuItem-root": {
                    fontSize: "13px",
                    color: "#f0f4ff",
                    py: 1,
                    px: 2,
                    "&:hover": {
                      bgcolor: "rgba(255, 255, 255, 0.04)",
                    },
                  },
                },
              },
            }}
          >
            <MenuItem onClick={handleGoSettings}>
              <ListItemIcon sx={{ color: "#60a5fa", minWidth: "30px !important" }}>
                <Settings fontSize="small" />
              </ListItemIcon>
              <ListItemText primary="Configuración" />
            </MenuItem>

            <MenuItem onClick={handleLogoutAction} sx={{ color: "#f87171 !important" }}>
              <ListItemIcon sx={{ color: "#60a5fa", minWidth: "30px !important" }}>
                <Logout fontSize="small" />
              </ListItemIcon>
              <ListItemText primary="Cerrar sesión" />
            </MenuItem>
          </Menu>
        </Stack>
      </Box>
    </Box>
  );
}
