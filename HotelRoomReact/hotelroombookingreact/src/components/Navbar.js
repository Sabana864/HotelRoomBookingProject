// src/components/Navbar.js
import React, { useState, useEffect } from "react";
import {
  AppBar,
  Toolbar,
  Button,
  Typography,
  Box,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { Link } from "react-router-dom";

const navItems = ["Home", "Rooms", "Login", "Register"];

function Navbar() {
  const [elevate, setElevate] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setElevate(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);

  const drawer = (
    <Box
      onClick={handleDrawerToggle}
      sx={{
        textAlign: "center",
        bgcolor: "#111",
        height: "100%",
        p: 2,
      }}
    >
      <Typography
        variant="h5"
        sx={{
          my: 2,
          fontWeight: "bold",
          color: "#C0C0C0",
          fontFamily: "'Playfair Display', serif",
          letterSpacing: 2,
        }}
        component={Link}
        to="/"
      >
        LuxuryStay
      </Typography>
      <List>
        {navItems.map((item) => (
          <ListItem key={item} disablePadding>
            <ListItemButton
              component={Link}
              to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
              sx={{
                textAlign: "center",
                color: "#C0C0C0",
                fontFamily: "'Georgia', serif",
                "&:hover": {
                  backgroundColor: "rgba(192,192,192,0.08)",
                  color: "#fff",
                },
              }}
            >
              <ListItemText primary={item} />
            </ListItemButton>
          </ListItem>
        ))}
        <ListItem disablePadding>
          <ListItemButton
            component={Link}
            to="/rooms"
            sx={{
              textAlign: "center",
              fontFamily: "'Georgia', serif",
              backgroundColor: "#C0C0C0",
              color: "#111",
              mt: 2,
              borderRadius: 1,
              "&:hover": {
                backgroundColor: "transparent",
                border: "2px solid #C0C0C0",
                color: "#C0C0C0",
              },
            }}
          >
            <ListItemText primary="Book Now" />
          </ListItemButton>
        </ListItem>
      </List>
    </Box>
  );

  return (
    <>
      <AppBar
        position="fixed"
        elevation={elevate ? 6 : 0}
        sx={{
          backgroundColor: elevate ? "rgba(0,0,0,0.95)" : "transparent",
          transition: "0.4s",
          backdropFilter: elevate ? "blur(6px)" : "none",
          borderBottom: "1px solid rgba(192,192,192,0.2)",
        }}
      >
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          {/* Brand Logo */}
          <Typography
            variant="h4"
            component={Link}
            to="/"
            sx={{
              fontWeight: "bold",
              fontFamily: "'Playfair Display', serif",
              textDecoration: "none",
              color: "#C0C0C0",
              letterSpacing: 2,
              "&:hover": { color: "#fff" },
            }}
          >
            LuxuryStay
          </Typography>

          {/* Desktop Menu */}
          <Box sx={{ display: { xs: "none", md: "flex" }, gap: 4 }}>
            {navItems.map((text) => (
              <Button
                key={text}
                component={Link}
                to={text === "Home" ? "/" : `/${text.toLowerCase()}`}
                sx={{
                  color: "#C0C0C0",
                  fontWeight: "bold",
                  fontFamily: "'Georgia', serif",
                  position: "relative",
                  "&:after": {
                    content: '""',
                    position: "absolute",
                    width: 0,
                    height: "2px",
                    bottom: -2,
                    left: 0,
                    backgroundColor: "#C0C0C0",
                    transition: "width 0.3s",
                  },
                  "&:hover:after": {
                    width: "100%",
                  },
                  "&:hover": {
                    color: "#fff",
                  },
                }}
              >
                {text}
              </Button>
            ))}
          </Box>

          {/* Mobile Menu Button */}
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="end"
            onClick={handleDrawerToggle}
            sx={{ display: { md: "none" }, color: "#C0C0C0" }}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        sx={{ "& .MuiDrawer-paper": { width: 260, bgcolor: "#111" } }}
      >
        {drawer}
      </Drawer>
    </>
  );
}

export default Navbar;
