import { MenuItem, TextField } from "@mui/material";
import { useColorScheme } from "@mui/material/styles";
import LightModeOutlined from "@mui/icons-material/LightModeOutlined";
import DarkModeOutlined from "@mui/icons-material/DarkModeOutlined";
import SettingsBrightnessOutlined from "@mui/icons-material/SettingsBrightnessOutlined";

type Mode = "light" | "dark" | "system";

const OPTIONS: {
  value: Mode;
  label: string;
  icon: typeof LightModeOutlined;
}[] = [
  { value: "light", label: "Claro", icon: LightModeOutlined },
  { value: "dark", label: "Escuro", icon: DarkModeOutlined },
  { value: "system", label: "Sistema", icon: SettingsBrightnessOutlined },
];

export default function ThemeSelect() {
  const { mode, setMode } = useColorScheme();
  if (!mode) return null; // evita flash antes de ler a preferência salva

  return (
    <TextField
      select
      label="Tema"
      value={mode}
      onChange={(e) => setMode(e.target.value as Mode)}
      sx={{ width: 140 }}
      slotProps={{ select: { MenuProps: { disableScrollLock: true } } }}
    >
      {OPTIONS.map(({ value, label, icon: Icon }) => (
        <MenuItem key={value} value={value} sx={{ gap: 1 }}>
          <Icon fontSize="small" /> {label}
        </MenuItem>
      ))}
    </TextField>
  );
}
