// AdOps Hub — tema MUI (MUI v9 + MUI X Community v9)
// Uso: <ThemeProvider theme={adopsTheme} defaultMode="system"> + <CssBaseline enableColorScheme />
import { alpha, createTheme } from "@mui/material/styles";
import { ptBR as corePtBR } from "@mui/material/locale";
import { ptBR as gridPtBR } from "@mui/x-data-grid/locales";
import { ptBR as pickersPtBR } from "@mui/x-date-pickers/locales";
import "./augmentation";
import { grey, tabular, violet } from "./tokens";

export { grey, violet } from "./tokens";
export * from "../utils/format";

export const adopsTheme = createTheme(
  {
    cssVariables: { colorSchemeSelector: "data" },
    colorSchemes: {
      light: {
        palette: {
          primary: {
            main: violet[600],
            light: violet[400],
            dark: violet[700],
            contrastText: "#FFFFFF",
          },
          secondary: {
            main: "#44506A",
            light: "#6B7690",
            dark: "#2E374B",
            contrastText: "#FFFFFF",
          },
          error: {
            main: "#C4302B",
            light: "#FDECEA",
            dark: "#9A221E",
            contrastText: "#FFFFFF",
          },
          warning: {
            main: "#B25E00",
            light: "#FFF3E0",
            dark: "#8A4800",
            contrastText: "#FFFFFF",
          },
          info: {
            main: "#1F68B3",
            light: "#E7F1FB",
            dark: "#154E89",
            contrastText: "#FFFFFF",
          },
          success: {
            main: "#1E7D4F",
            light: "#E6F4EC",
            dark: "#145C39",
            contrastText: "#FFFFFF",
          },
          neutral: {
            main: grey[600],
            light: grey[100],
            dark: grey[800],
            contrastText: "#FFFFFF",
          },
          grey,
          text: {
            primary: grey[900],
            secondary: grey[600],
            disabled: grey[400],
          },
          divider: grey[200],
          background: { default: grey[50], paper: "#FFFFFF" },
          action: {
            hover: alpha(violet[600], 0.06),
            selected: alpha(violet[600], 0.1),
            focus: alpha(violet[600], 0.16),
          },
          platform: {
            meta: "#3C63D6",
            metaBg: "#ECF0FC",
            google: "#0E7F66",
            googleBg: "#E5F4F0",
          },
          delta: {
            positive: "#1E7D4F",
            negative: "#C4302B",
            neutral: grey[600],
          },
          killSwitch: { main: "#8A4800", bg: "#FFF6E8", border: "#F2C98A" },
        },
      },
      dark: {
        palette: {
          primary: {
            main: violet[300],
            light: violet[200],
            dark: violet[400],
            contrastText: "#1D1240",
          },
          secondary: {
            main: "#B3BDD1",
            light: "#D3DAE7",
            dark: "#8C97AE",
            contrastText: "#161A24",
          },
          error: {
            main: "#FF8A80",
            light: "#3A1A1A",
            dark: "#FFB4AB",
            contrastText: "#2A0E0C",
          },
          warning: {
            main: "#FFB95C",
            light: "#3A2A12",
            dark: "#FFD08F",
            contrastText: "#2A1A00",
          },
          info: {
            main: "#82B8F0",
            light: "#14263A",
            dark: "#A9CFF5",
            contrastText: "#0B1C2E",
          },
          success: {
            main: "#6FD39C",
            light: "#11291D",
            dark: "#9BE3BB",
            contrastText: "#06200F",
          },
          neutral: {
            main: "#ABA6B8",
            light: "#26232F",
            dark: "#D6D3DE",
            contrastText: "#131118",
          },
          text: {
            primary: "#EEECF3",
            secondary: "#ABA6B8",
            disabled: "#6E697C",
          },
          divider: "#2E2B38",
          background: { default: "#131118", paper: "#1C1A23" },
          action: {
            hover: alpha(violet[300], 0.08),
            selected: alpha(violet[300], 0.14),
            focus: alpha(violet[300], 0.2),
          },
          platform: {
            meta: "#93AEFF",
            metaBg: "#1B2340",
            google: "#5FD0B2",
            googleBg: "#0F2A24",
          },
          delta: {
            positive: "#6FD39C",
            negative: "#FF8A80",
            neutral: "#ABA6B8",
          },
          killSwitch: { main: "#FFD08F", bg: "#2E2312", border: "#6B4C1A" },
        },
      },
    },
    shape: { borderRadius: 8 },
    spacing: 8,
    breakpoints: { values: { xs: 0, sm: 600, md: 900, lg: 1200, xl: 1536 } },
    typography: {
      fontFamily: '"Roboto", system-ui, -apple-system, "Segoe UI", sans-serif',
      h1: {
        fontSize: "2.125rem",
        fontWeight: 500,
        lineHeight: 1.18,
        letterSpacing: "-0.01em",
      },
      h2: {
        fontSize: "1.75rem",
        fontWeight: 500,
        lineHeight: 1.22,
        letterSpacing: "-0.01em",
      },
      h3: { fontSize: "1.5rem", fontWeight: 500, lineHeight: 1.25 },
      h4: { fontSize: "1.25rem", fontWeight: 500, lineHeight: 1.3 },
      h5: { fontSize: "1.125rem", fontWeight: 500, lineHeight: 1.35 },
      h6: { fontSize: "1rem", fontWeight: 600, lineHeight: 1.4 },
      subtitle1: { fontSize: "1rem", fontWeight: 500, lineHeight: 1.5 },
      subtitle2: { fontSize: "0.875rem", fontWeight: 500, lineHeight: 1.45 },
      body1: { fontSize: "1rem", lineHeight: 1.5 },
      body2: { fontSize: "0.875rem", lineHeight: 1.45 },
      caption: { fontSize: "0.75rem", lineHeight: 1.4 },
      overline: {
        fontSize: "0.6875rem",
        fontWeight: 600,
        letterSpacing: "0.08em",
        lineHeight: 1.6,
      },
      button: {
        fontSize: "0.875rem",
        fontWeight: 500,
        textTransform: "none",
        letterSpacing: 0,
      },
      kpi: {
        fontSize: "1.75rem",
        fontWeight: 500,
        lineHeight: 1.15,
        letterSpacing: "-0.01em",
        ...tabular,
      },
      mono: {
        fontFamily: '"Roboto Mono", ui-monospace, monospace',
        fontSize: "0.8125rem",
      },
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    shadows: [
      "none",
      "0 1px 2px rgba(28,26,36,.06), 0 0 0 1px rgba(28,26,36,.04)",
      "0 2px 6px rgba(28,26,36,.07), 0 0 0 1px rgba(28,26,36,.04)",
      "0 6px 16px rgba(28,26,36,.09), 0 1px 3px rgba(28,26,36,.06)",
      "0 12px 32px rgba(28,26,36,.14), 0 2px 6px rgba(28,26,36,.06)",
      ...Array(20).fill(
        "0 16px 48px rgba(28,26,36,.18), 0 4px 10px rgba(28,26,36,.08)",
      ),
    ] as any,
    transitions: {
      duration: {
        shortest: 120,
        shorter: 160,
        short: 200,
        standard: 240,
        complex: 300,
      },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: { body: { fontFeatureSettings: '"tnum" 0' } },
      },
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: { borderRadius: 8, minHeight: 36, paddingInline: 16 },
          sizeLarge: {
            minHeight: 44,
            paddingInline: 20,
            fontSize: "0.9375rem",
          },
          sizeSmall: { minHeight: 30, paddingInline: 10 },
          outlined: ({ theme }) => ({
            borderColor: theme.vars.palette.divider,
          }),
        },
      },
      MuiIconButton: { styleOverrides: { root: { borderRadius: 8 } } },
      MuiTextField: { defaultProps: { size: "small", fullWidth: true } },
      MuiOutlinedInput: {
        styleOverrides: {
          root: ({ theme }) => ({
            borderRadius: 8,
            backgroundColor: theme.vars.palette.background.paper,
            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: theme.vars.palette.grey[300],
            },
            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              borderWidth: 2,
            },
          }),
          input: { '&[inputmode="decimal"]': tabular },
        },
      },
      MuiFormHelperText: { styleOverrides: { root: { marginInline: 2 } } },
      MuiChip: {
        styleOverrides: {
          root: { borderRadius: 8, fontWeight: 500, height: 26 },
          sizeSmall: { height: 22, fontSize: "0.75rem" },
          icon: { fontSize: 16, marginLeft: 6 },
        },
      },
      MuiCard: {
        defaultProps: { variant: "outlined" },
        styleOverrides: {
          root: ({ theme }) => ({
            borderRadius: 12,
            borderColor: theme.vars.palette.divider,
          }),
        },
      },
      MuiCardHeader: {
        styleOverrides: { title: { fontSize: "1rem", fontWeight: 600 } },
      },
      MuiPaper: { styleOverrides: { rounded: { borderRadius: 12 } } },
      MuiDialog: {
        styleOverrides: {
          paper: { borderRadius: 16 },
          paperFullScreen: { borderRadius: 0 },
        },
      },
      MuiDialogTitle: {
        styleOverrides: {
          root: { fontSize: "1.125rem", fontWeight: 600, paddingBottom: 8 },
        },
      },
      MuiDialogActions: {
        styleOverrides: { root: { padding: "12px 24px 20px", gap: 8 } },
      },
      MuiTabs: {
        styleOverrides: {
          root: ({ theme }) => ({
            minHeight: 44,
            borderBottom: `1px solid ${theme.vars.palette.divider}`,
          }),
          indicator: { height: 3, borderRadius: "3px 3px 0 0" },
        },
      },
      MuiTab: {
        styleOverrides: {
          root: {
            minHeight: 44,
            textTransform: "none",
            fontWeight: 500,
            paddingInline: 12,
            minWidth: 0,
          },
        },
      },
      MuiAppBar: {
        defaultProps: { elevation: 0, color: "inherit" },
        styleOverrides: {
          root: ({ theme }) => ({
            backgroundColor: theme.vars.palette.background.paper,
            borderBottom: `1px solid ${theme.vars.palette.divider}`,
          }),
        },
      },
      MuiDrawer: {
        styleOverrides: {
          paper: ({ theme }) => ({
            borderRight: `1px solid ${theme.vars.palette.divider}`,
            backgroundColor: theme.vars.palette.background.paper,
          }),
        },
      },
      MuiListItemButton: {
        styleOverrides: {
          root: ({ theme }) => ({
            borderRadius: 8,
            marginInline: 8,
            minHeight: 40,
            "&.Mui-selected": {
              backgroundColor: theme.vars.palette.action.selected,
              color: theme.vars.palette.primary.main,
              fontWeight: 600,
            },
            "&.Mui-selected .MuiListItemIcon-root": {
              color: theme.vars.palette.primary.main,
            },
          }),
        },
      },
      MuiStepper: { styleOverrides: { root: { padding: 0 } } },
      MuiStepIcon: { styleOverrides: { root: { width: 26, height: 26 } } },
      MuiStepLabel: {
        styleOverrides: {
          label: { fontWeight: 500, "&.Mui-active": { fontWeight: 600 } },
        },
      },
      MuiSwitch: {
        defaultProps: { disableRipple: false },
        styleOverrides: {
          root: { width: 46, height: 28, padding: 0, margin: 6 },
          switchBase: {
            padding: 3,
            "&.Mui-checked": { transform: "translateX(18px)" },
          },
          thumb: { width: 22, height: 22, boxShadow: "none" },
          track: ({ theme }) => ({
            borderRadius: 14,
            opacity: 1,
            backgroundColor: theme.vars.palette.grey[400],
          }),
        },
      },
      MuiToggleButton: {
        styleOverrides: {
          root: {
            textTransform: "none",
            fontWeight: 500,
            gap: 6,
            paddingInline: 14,
          },
        },
      },
      MuiTooltip: {
        styleOverrides: { tooltip: { fontSize: "0.75rem", borderRadius: 6 } },
      },
      MuiAlert: {
        styleOverrides: {
          root: { borderRadius: 10, alignItems: "flex-start" },
        },
      },
      MuiSnackbarContent: { styleOverrides: { root: { borderRadius: 10 } } },
      MuiLinearProgress: {
        styleOverrides: { root: { borderRadius: 4, height: 6 } },
      },
      MuiBadge: { styleOverrides: { badge: { fontWeight: 600, ...tabular } } },
      MuiDataGrid: {
        defaultProps: {
          paginationMode: "server",
          sortingMode: "server",
          filterMode: "server",
          disableColumnFilter: true,
          pageSizeOptions: [10, 20, 50, 100],
          rowHeight: 52,
          columnHeaderHeight: 44,
          disableRowSelectionOnClick: true,
        },
        styleOverrides: {
          root: ({ theme }) => ({
            borderRadius: 12,
            borderColor: theme.vars.palette.divider,
            "--DataGrid-containerBackground": theme.vars.palette.grey[50],
            "& .MuiDataGrid-cell--textRight, & .MuiDataGrid-cell[data-num]":
              tabular,
            "& .MuiDataGrid-columnHeaderTitle": {
              fontWeight: 600,
              fontSize: "0.8125rem",
            },
            "& .MuiDataGrid-cell:focus-visible, & .MuiDataGrid-columnHeader:focus-visible":
              {
                outline: `2px solid ${theme.vars.palette.primary.main}`,
                outlineOffset: -2,
              },
          }),
        },
      },
    },
  },
  corePtBR,
  gridPtBR,
  pickersPtBR,
);

/** @deprecated use `adopsTheme` */
export const muiTheme = adopsTheme;
