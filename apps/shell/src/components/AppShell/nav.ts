import type { ElementType } from "react";
import HomeOutlined from "@mui/icons-material/HomeOutlined";
import StorefrontOutlined from "@mui/icons-material/StorefrontOutlined";
import CampaignOutlined from "@mui/icons-material/CampaignOutlined";
import InsightsOutlined from "@mui/icons-material/InsightsOutlined";
import RuleOutlined from "@mui/icons-material/RuleOutlined";
import ApartmentOutlined from "@mui/icons-material/ApartmentOutlined";
import GroupOutlined from "@mui/icons-material/GroupOutlined";

export type NavItem = {
  label: string;
  to: string;
  icon: ElementType;
  /** Rota ainda sem módulo: renderiza a página "Em breve". */
  soon?: boolean;
};

export type NavGroup = { title?: string; items: NavItem[] };

// Itens espelham os recursos do backend (/api/v1/...).
export const NAV_GROUPS: NavGroup[] = [
  {
    items: [
      { label: "Início", to: "/dashboard", icon: HomeOutlined }, // metrics
      { label: "Clientes", to: "/clientes", icon: StorefrontOutlined, soon: true }, // clients
      { label: "Contas de anúncio", to: "/contas", icon: CampaignOutlined, soon: true }, // ad-accounts
      { label: "Desempenho", to: "/desempenho", icon: InsightsOutlined, soon: true }, // metrics
      { label: "Regras", to: "/regras", icon: RuleOutlined, soon: true }, // rules
    ],
  },
  {
    title: "Configurações",
    items: [
      { label: "Agência", to: "/agencia", icon: ApartmentOutlined, soon: true }, // agency
      { label: "Usuários", to: "/usuarios", icon: GroupOutlined, soon: true }, // users
    ],
  },
];

export const SOON_ROUTES = NAV_GROUPS.flatMap((g) => g.items)
  .filter((i) => i.soon)
  .map((i) => i.to.slice(1));
