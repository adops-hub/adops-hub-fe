import { useState } from "react";
import {
  AppBar,
  Avatar,
  Badge,
  Box,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  ListSubheader,
  Toolbar,
  Tooltip,
  Typography,
} from "@mui/material";
import ChevronLeft from "@mui/icons-material/ChevronLeft";
import ChevronRight from "@mui/icons-material/ChevronRight";
import NotificationsNone from "@mui/icons-material/NotificationsNone";
import { NavLink, Outlet } from "react-router";
import { NAV_GROUPS } from "./nav";
import ThemeSelect from "../ThemeSelect";
import GlobalSearch from "../GlobalSearch";

const WIDTH = 240;
const WIDTH_COLLAPSED = 72;
const APPBAR_HEIGHT = 64;
const STORAGE_KEY = "adops:drawer-collapsed";

export default function AppShell() {
  const [collapsed, setCollapsed] = useState(
    () => localStorage.getItem(STORAGE_KEY) === "1",
  );
  const width = collapsed ? WIDTH_COLLAPSED : WIDTH;

  const toggle = () =>
    setCollapsed((c) => {
      localStorage.setItem(STORAGE_KEY, c ? "0" : "1");
      return !c;
    });

  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      <AppBar position="fixed" sx={{ zIndex: (t) => t.zIndex.drawer + 1 }}>
        <Toolbar disableGutters sx={{ minHeight: APPBAR_HEIGHT, gap: 3, pr: 3 }}>
          {/* Célula do logo: mesma largura do drawer, para alinhar o resto com o conteúdo */}
          <Box
            sx={{
              width,
              flexShrink: 0,
              alignSelf: "stretch",
              display: "flex",
              alignItems: "center",
              px: 2,
              borderRight: 1,
              borderColor: "divider",
              transition: (t) => t.transitions.create("width"),
            }}
          >
            <Box
              component={NavLink}
              to="/dashboard"
              aria-label="AdOps Hub"
              sx={{ display: "flex" }}
            >
              <Box
                component="img"
                src="/assets/images/logo.png"
                alt="AdOps Hub"
                sx={{ width: 40, height: 40, borderRadius: 1.5 }}
              />
            </Box>
          </Box>

          {/* TODO: nome vem de GET /api/v1/agency */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, flexShrink: 0 }}>
            <Avatar
              variant="rounded"
              sx={{ width: 32, height: 32, fontSize: 14, bgcolor: "grey.900", color: "common.white" }}
            >
              Ó
            </Avatar>
            <Typography variant="subtitle2" noWrap>
              Agência Órbita
            </Typography>
          </Box>

          <GlobalSearch />

          <Box
            sx={{ ml: "auto", display: "flex", alignItems: "center", gap: 2 }}
          >
            <ThemeSelect />
            <Tooltip title="Alertas">
              <IconButton aria-label="Alertas">
                <Badge badgeContent={3} color="error">
                  <NotificationsNone />
                </Badge>
              </IconButton>
            </Tooltip>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Avatar
                variant="rounded"
                sx={{
                  width: 32,
                  height: 32,
                  fontSize: 13,
                  bgcolor: "primary.light",
                  color: "primary.contrastText",
                }}
              >
                AS
              </Avatar>
              <Box
                sx={{ display: { xs: "none", md: "block" }, lineHeight: 1.2 }}
              >
                <Typography variant="body2" sx={{ fontWeight: 500 }}>
                  Ana Souza
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Administradora
                </Typography>
              </Box>
            </Box>
          </Box>
        </Toolbar>
      </AppBar>

      <Drawer
        variant="permanent"
        sx={{
          width,
          flexShrink: 0,
          transition: (t) => t.transitions.create("width"),
          "& .MuiDrawer-paper": {
            width,
            boxSizing: "border-box",
            overflowX: "hidden",
            transition: (t) => t.transitions.create("width"),
          },
        }}
      >
        <Toolbar sx={{ minHeight: APPBAR_HEIGHT }} />
        <List sx={{ flex: 1, py: 1 }}>
          {NAV_GROUPS.map((group, gi) => (
            <Box key={gi} component="li" sx={{ listStyle: "none" }}>
              {group.title &&
                (collapsed ? (
                  <Divider sx={{ my: 1.5, mx: 2 }} />
                ) : (
                  <ListSubheader
                    disableSticky
                    sx={{
                      typography: "overline",
                      color: "text.secondary",
                      bgcolor: "transparent",
                      mt: 1,
                    }}
                  >
                    {group.title}
                  </ListSubheader>
                ))}
              <List disablePadding>
                {group.items.map(({ label, to, icon: Icon }) => {
                  return (
                    <Tooltip
                      key={to}
                      title={collapsed ? label : ""}
                      placement="right"
                    >
                      <ListItemButton
                        component={NavLink}
                        to={to}
                        selected={false}
                        sx={{
                          mb: 0.5,
                          "&.active": {
                            bgcolor: "action.selected",
                            color: "primary.main",
                            fontWeight: 600,
                            "& .MuiListItemIcon-root": {
                              color: "primary.main",
                            },
                          },
                        }}
                      >
                        <ListItemIcon
                          sx={{ minWidth: 40, color: "text.secondary" }}
                        >
                          <Icon />
                        </ListItemIcon>
                        {!collapsed && (
                          <ListItemText
                            primary={label}
                            slotProps={{
                              primary: { sx: { fontWeight: "inherit" } },
                            }}
                          />
                        )}
                      </ListItemButton>
                    </Tooltip>
                  );
                })}
              </List>
            </Box>
          ))}
        </List>
        <Divider />
        <Box
          sx={{
            p: 1,
            display: "flex",
            justifyContent: collapsed ? "center" : "flex-end",
          }}
        >
          <Tooltip
            title={collapsed ? "Expandir menu" : "Recolher menu"}
            placement="right"
          >
            <IconButton
              onClick={toggle}
              aria-label={collapsed ? "Expandir menu" : "Recolher menu"}
            >
              {collapsed ? <ChevronRight /> : <ChevronLeft />}
            </IconButton>
          </Tooltip>
        </Box>
      </Drawer>

      <Box component="main" sx={{ flex: 1, minWidth: 0, p: { xs: 2, md: 3 } }}>
        <Toolbar sx={{ minHeight: APPBAR_HEIGHT }} />
        <Outlet />
      </Box>
    </Box>
  );
}
