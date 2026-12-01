import type { CSSProperties } from "react";
import "@mui/x-data-grid/themeAugmentation";
import "@mui/x-date-pickers/themeAugmentation";

declare module "@mui/material/styles" {
  interface Palette {
    neutral: Palette["primary"];
    platform: { meta: string; google: string; metaBg: string; googleBg: string };
    delta: { positive: string; negative: string; neutral: string };
    killSwitch: { main: string; bg: string; border: string };
  }
  interface PaletteOptions {
    neutral?: PaletteOptions["primary"];
    platform?: Partial<Palette["platform"]>;
    delta?: Partial<Palette["delta"]>;
    killSwitch?: Partial<Palette["killSwitch"]>;
  }
  interface TypographyVariants {
    kpi: CSSProperties;
    mono: CSSProperties;
  }
  interface TypographyVariantsOptions {
    kpi?: CSSProperties;
    mono?: CSSProperties;
  }
}

declare module "@mui/material/Typography" {
  interface TypographyPropsVariantOverrides {
    kpi: true;
    mono: true;
  }
}

declare module "@mui/material/Chip" {
  interface ChipPropsColorOverrides {
    neutral: true;
  }
}
export {};
