import { Box, Stack, Typography } from "@mui/material";
import RuleOutlined from "@mui/icons-material/RuleOutlined";
import FactCheckOutlined from "@mui/icons-material/FactCheckOutlined";
import HistoryOutlined from "@mui/icons-material/HistoryOutlined";
import type { ElementType } from "react";

const ITEMS: { icon: ElementType; text: string; tag: string }[] = [
  {
    icon: RuleOutlined,
    text: "CPA acima de R$ 50,00 por 3 dias",
    tag: "Regra",
  },
  { icon: FactCheckOutlined, text: "Aprovado por Ana Souza", tag: "Aprovação" },
  {
    icon: HistoryOutlined,
    text: "Orçamento R$ 200,00 → R$ 150,00",
    tag: "Registro",
  },
];

// Painel decorativo: fixo em escuro nos dois temas, como no design.
export default function ShowcasePanel() {
  return (
    <Stack
      sx={{
        display: { xs: "none", md: "flex" },
        justifyContent: "space-between",
        p: 8,
        bgcolor: "#28185A",
        color: "#fff",
      }}
    >
      <Typography
        variant="h1"
        component="h2"
        sx={{
          pt: 4,
          fontSize: "clamp(2.5rem, 4.2vw, 4.25rem)",
          fontWeight: 300,
          lineHeight: 1.08,
          letterSpacing: "-0.03em",
          color: "rgba(255,255,255,.62)",
        }}
      >
        <Box
          component="strong"
          sx={{
            fontWeight: 700,
            // Destaque em degradê violeta → branco, só no trecho em negrito.
            background: "linear-gradient(100deg, #B9A4FF 0%, #FFFFFF 70%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Meta e Google Ads,
        </Box>
        <br />
        em um só lugar, com cada mudança sob controle.
      </Typography>

      <Box>
        <Stack spacing={1.5} sx={{ mb: 5 }}>
          {ITEMS.map(({ icon: Icon, text, tag }) => (
            <Stack
              key={tag}
              direction="row"
              spacing={1.5}
              sx={{
                alignItems: "center",
                px: 2,
                py: 1.25,
                borderRadius: 2,
                bgcolor: "rgba(255,255,255,.08)",
              }}
            >
              <Icon fontSize="small" sx={{ opacity: 0.8 }} />
              <Typography variant="body2" sx={{ flex: 1 }}>
                {text}
              </Typography>
              <Box
                component="span"
                sx={{ typography: "caption", opacity: 0.7 }}
              >
                {tag}
              </Box>
            </Stack>
          ))}
        </Stack>
        <Typography variant="h3" component="p" sx={{ mb: 1.5, maxWidth: 420 }}>
          Automação em que você pode confiar.
        </Typography>
        <Typography variant="body2" sx={{ opacity: 0.75, maxWidth: 420 }}>
          Nada muda em uma conta de anúncio sem uma regra, um motivo, uma
          aprovação e um registro.
        </Typography>
      </Box>
    </Stack>
  );
}
