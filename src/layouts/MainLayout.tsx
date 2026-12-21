import React from "react";
import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";

/**
 * Shared layout shell for the main wedding experience.
 * Header, navigation drawer, and footer will be composed here in upcoming UI phases.
 */
export const MainLayout: React.FC = () => {
  return (
    <Box
      sx={{
        // minHeight: '100dvh',
        display: "flex",
        flexDirection: "column",
        bgcolor: "var(--page-background, #F8F5EF)",
        color: "text.primary",
      }}
    >
      <Box component="main" sx={{ flex: 1 }}>
        <Outlet />
      </Box>
    </Box>
  );
};
