// src/app/(portal)/layout.tsx
'use client';
import { ThemeProvider, CssBaseline, Box } from '@mui/material';
import MainTheme from '@/app/themes/MainTheme';

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider theme={MainTheme}>
      <CssBaseline />
      <Box
        component="main"
        sx={{
          minHeight: '100vh',
          backgroundColor: '#ffffff', // Fondo blanco limpio para el huésped 
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        {children}
      </Box>
    </ThemeProvider>
  );
}