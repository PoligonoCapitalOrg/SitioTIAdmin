"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Typography, Box, Card, CardContent } from "@mui/material";
import MainDashboard from "@/components/main/MainDashboard";

export default function UserPage() {
  const router = useRouter();
  const user = undefined;

  if (user === undefined) {
    return (
      <Box> 
        {/* Fixed: Moved style props to sx */}
        <MainDashboard />
      </Box>
    );
  }

  return (
    <Box
      sx={{
        position: "relative",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        background: "radial-gradient(#d2f1df, #d3d7fa, #bad8f4)",
        backgroundSize: "400% 400%",
        animation: "gradient 15s ease infinite",
      }}
    >
      <Card
        elevation={9} 
        sx={{
          p: 4,
          zIndex: 1,
          width: "100%",
          maxWidth: "500px",
          textAlign: "center",
        }}
      >
        <CardContent>
          {/* Fixed: Moved style props to sx */}
          <Typography variant="h2" sx={{ fontWeight: 700, mb: 1 }}>
            Bienvenido a
          </Typography>
          
          {/* Fixed: Moved textAlign and mb to sx */}
          <Typography
            variant="h2"
            color="textSecondary"
            sx={{ textAlign: "center", mb: 3 }}
          >
            Seasons Administrativo
          </Typography>
          
          <Typography variant="body1"  color="textSecondary">
            Acceda su cuenta para continuar.
          </Typography>
          
          <Button
            variant="contained"
            color="primary"
            fullWidth
            sx={{ mt: 2, width: "80%" }}
            onClick={() => router.push("/authentication")}
          >
            Ir a la página de inicio de sesión
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}
