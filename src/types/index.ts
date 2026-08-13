export interface PartColors {
  primary: string;
  secondary: string;
  accent: string;
}

export interface MechaPart {
  id: string;
  name: string;
  description: string;
  defaultColors: PartColors;
}

export interface MechaCategory {
  id: string;
  label: string;
  icon: string;
  parts: MechaPart[];
}

export interface MechaData {
  categories: MechaCategory[];
}
