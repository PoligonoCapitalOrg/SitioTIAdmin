"use client";
import { CssBaseline, ThemeProvider } from "@mui/material";
import theme from "@/app/themes/MainTheme";
import TopNav from "@/components/Header";
import { useState, useEffect } from "react";
import { Box } from "@mui/material";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isMobile, setIsMobile] = useState(false);
  const [activeTab, setActiveTab] = useState("screen-rh");

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  console.log("isMobile:", isMobile);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <TopNav />
        <Box
          component="main"
          sx={{
            paddingTop: 5,
            paddingX: 4,
            paddingBottom: 4,
            flexGrow: 1, 
          }}
        >
          {children}
        </Box>
      </Box>
    </ThemeProvider>
  );
}
