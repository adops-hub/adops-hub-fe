import { useEffect, useRef } from "react";
import { Box, InputAdornment, TextField } from "@mui/material";
import SearchOutlined from "@mui/icons-material/SearchOutlined";

const isMac = /mac/i.test(navigator.platform);

/** Busca global (Ctrl/⌘ K). Ainda sem backend de busca: só captura o texto. */
export default function GlobalSearch() {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <TextField
      inputRef={inputRef}
      placeholder="Buscar clientes, contas, regras"
      slotProps={{
        htmlInput: { "aria-label": "Buscar" },
        input: {
          startAdornment: (
            <InputAdornment position="start">
              <SearchOutlined fontSize="small" />
            </InputAdornment>
          ),
          endAdornment: (
            <InputAdornment position="end">
              <Box
                component="kbd"
                sx={{
                  typography: "mono",
                  px: 0.75,
                  py: 0.25,
                  border: 1,
                  borderColor: "divider",
                  borderRadius: 1,
                  color: "text.secondary",
                  bgcolor: "background.default",
                }}
              >
                {isMac ? "⌘ K" : "Ctrl K"}
              </Box>
            </InputAdornment>
          ),
        },
      }}
      sx={{ flex: 1, maxWidth: 720 }}
    />
  );
}
