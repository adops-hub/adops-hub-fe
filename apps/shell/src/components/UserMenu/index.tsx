import { useState } from "react";
import { Avatar, Box, ButtonBase, ListItemIcon, Menu, MenuItem, Typography } from "@mui/material";
import KeyboardArrowDown from "@mui/icons-material/KeyboardArrowDown";
import LogoutOutlined from "@mui/icons-material/LogoutOutlined";
import { useQuery } from "@tanstack/react-query";
import { api, useAuthStore, type Role } from "@adops/shared";

const ROLE_LABEL: Record<Role, string> = {
  ADMIN: "Administrador(a)",
  MANAGER: "Gerente",
  VIEWER: "Visualizador(a)",
};

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]!.toUpperCase())
    .join("");

export default function UserMenu() {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);

  // O /auth/me não traz o nome; busca o usuário e cai no papel se não houver permissão.
  const { data } = useQuery({
    queryKey: ["user", user?.userId],
    queryFn: () => api.get(`users/${user!.userId}`).json<{ name: string }>(),
    enabled: !!user,
    retry: false,
  });

  if (!user) return null;
  const name = data?.name;

  return (
    <>
      <ButtonBase
        onClick={(e) => setAnchor(e.currentTarget)}
        aria-label="Menu do usuário"
        sx={{ display: "flex", alignItems: "center", gap: 1, borderRadius: 2, p: 0.5 }}
      >
        <Avatar
          variant="rounded"
          sx={{ width: 32, height: 32, fontSize: 13, bgcolor: "primary.light", color: "primary.contrastText" }}
        >
          {name ? initials(name) : "•"}
        </Avatar>
        <Box sx={{ display: { xs: "none", md: "block" }, textAlign: "left", lineHeight: 1.2 }}>
          {name && (
            <Typography variant="body2" sx={{ fontWeight: 500 }}>
              {name}
            </Typography>
          )}
          <Typography variant={name ? "caption" : "body2"} color="text.secondary">
            {ROLE_LABEL[user.role]}
          </Typography>
        </Box>
        <KeyboardArrowDown fontSize="small" sx={{ color: "text.secondary" }} />
      </ButtonBase>
      <Menu anchorEl={anchor} open={!!anchor} onClose={() => setAnchor(null)} disableScrollLock>
        <MenuItem
          onClick={() => {
            setAnchor(null);
            void logout();
          }}
        >
          <ListItemIcon>
            <LogoutOutlined fontSize="small" />
          </ListItemIcon>
          Sair
        </MenuItem>
      </Menu>
    </>
  );
}
