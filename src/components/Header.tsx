import { AppBar, Toolbar, Typography, Switch } from "@mui/material";
import React from "react";

interface HeaderProps {
  darkMode: boolean;
  onToggleTheme: () => void;
}

export default function Header({ darkMode, onToggleTheme }: HeaderProps) {
  return (
    <AppBar position="static" color="primary">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Notes Board
        </Typography>
        <Switch checked={darkMode} onChange={onToggleTheme} />
      </Toolbar>
    </AppBar>
  );
}
