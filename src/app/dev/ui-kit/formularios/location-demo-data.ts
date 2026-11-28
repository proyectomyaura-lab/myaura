
import type {
  AuraLocationOption,
} from "@/components/AuraLocationPicker";

export const locationDemoOptions: Record<
  "country" | "area_1" | "area_2" | "area_3",
  AuraLocationOption[]
> = {
  country: [
    { id: "CL", label: "Chile" },
    { id: "AR", label: "Argentina" },
  ],

  area_1: [
    {
      id: "CL-RM",
      label: "Región Metropolitana",
      parentId: "CL",
    },
    {
      id: "CL-VS",
      label: "Región de Valparaíso",
      parentId: "CL",
    },
    {
      id: "AR-BA",
      label: "Buenos Aires",
      parentId: "AR",
    },
  ],

  area_2: [
    {
      id: "CL-RM-TAL",
      label: "Talagante",
      parentId: "CL-RM",
    },
    {
      id: "CL-RM-STG",
      label: "Santiago",
      parentId: "CL-RM",
    },
    {
      id: "CL-VS-VAL",
      label: "Valparaíso",
      parentId: "CL-VS",
    },
    {
      id: "AR-BA-CABA",
      label: "Ciudad Autónoma de Buenos Aires",
      parentId: "AR-BA",
    },
  ],

  area_3: [
    {
      id: "CL-RM-TAL-TAL",
      label: "Talagante",
      parentId: "CL-RM-TAL",
    },
    {
      id: "CL-RM-TAL-PEN",
      label: "Peñaflor",
      parentId: "CL-RM-TAL",
    },
    {
      id: "CL-RM-TAL-PHU",
      label: "Padre Hurtado",
      parentId: "CL-RM-TAL",
    },
    {
      id: "CL-RM-STG-STG",
      label: "Santiago",
      parentId: "CL-RM-STG",
    },
    {
      id: "CL-RM-STG-PRO",
      label: "Providencia",
      parentId: "CL-RM-STG",
    },
    {
      id: "CL-VS-VAL-VAL",
      label: "Valparaíso",
      parentId: "CL-VS-VAL",
    },
    {
      id: "AR-BA-CABA-PAL",
      label: "Palermo",
      parentId: "AR-BA-CABA",
    },
  ],
};
