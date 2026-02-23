import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Divider,
  Box,
  IconButton,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import {
  Dashboard as DashboardIcon,
  People as PeopleIcon,
  Settings as SettingsIcon,
  Logout as LogoutIcon,
  Menu as MenuIcon,
  JoinFull,
  AttachMoney,
} from "@mui/icons-material";

const expandedWidth = 240;
const collapsedWidth = 70;

export default function Sidebar() {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const [mobileOpen, setMobileOpen] = useState(false);
  const [hovered, setHovered] = useState(false);

  const onLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const drawerWidth = isMobile
    ? expandedWidth
    : hovered
    ? expandedWidth
    : collapsedWidth;

  const drawerContent = (
    <>
      <Toolbar />
      <Box sx={{ overflow: "hidden" }}>
        <List>
          <ListItem disablePadding>
            <Link to={'/'}>
            <ListItemButton>
              <ListItemIcon>
                <DashboardIcon />
              </ListItemIcon>
              {(isMobile || hovered) && (
                <ListItemText primary="Dashboard" />
              )}
            </ListItemButton>
              </Link>
          </ListItem>

          <ListItem disablePadding>
            <ListItemButton>
              <ListItemIcon>
                <PeopleIcon />
              </ListItemIcon>
              {(isMobile || hovered) && (
                <ListItemText primary="Candidates" />
              )}
            </ListItemButton>
          </ListItem>

          <ListItem disablePadding>
            <Link to={'/job'}>
            <ListItemButton>
              <ListItemIcon>
                <AttachMoney />
              </ListItemIcon>
              {(isMobile || hovered) && (
                <ListItemText primary="Post Job" />
              )}
            </ListItemButton>
              </Link>
          </ListItem>

          <ListItem disablePadding>
            <ListItemButton>
              <ListItemIcon>
                <SettingsIcon />
              </ListItemIcon>
              {(isMobile || hovered) && (
                <ListItemText primary="Settings" />
              )}
            </ListItemButton>
          </ListItem>
        </List>

        <Divider />

        <List>
          <ListItem disablePadding>
            <ListItemButton onClick={onLogout}>
              <ListItemIcon>
                <LogoutIcon />
              </ListItemIcon>
              {(isMobile || hovered) && (
                <ListItemText primary="Logout" />
              )}
            </ListItemButton>
          </ListItem>
        </List>
      </Box>
    </>
  );

  return (
    <>
      {/* Mobile Menu Button */}
      {isMobile && (
        <IconButton
          onClick={() => setMobileOpen(true)}
          sx={{ position: "fixed", top: 10, left: 10, zIndex: 1300 }}
        >
          <MenuIcon />
        </IconButton>
      )}

      <Drawer
        variant={isMobile ? "temporary" : "permanent"}
        open={isMobile ? mobileOpen : true}
        onClose={() => setMobileOpen(false)}
        onMouseEnter={() => !isMobile && setHovered(true)}
        onMouseLeave={() => !isMobile && setHovered(false)}
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          whiteSpace: "nowrap",
          [`& .MuiDrawer-paper`]: {
            width: drawerWidth,
            transition: "width 0.3s ease",
            overflowX: "hidden",
            boxSizing: "border-box",
          },
        }}
      >
        {drawerContent}
      </Drawer>
    </>
  );
}