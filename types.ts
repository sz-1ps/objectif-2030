export interface Problem {
  id: string;
  age: number;
  regionId: string;
  regionName: string;
  description: string;
  likes: number;
  createdAt: string;
}

export interface RegionInfo {
  id: string;
  name: string;
  capital: string;
  color: string; // Vibrant color for the "Couleurs Vivantes" theme
  hoverColor: string;
  path: string; // SVG path for the region
  center: { x: number; y: number }; // Center for placing labels
}

export const REGIONS: { [key: string]: { name: string; capital: string; color: string; hoverColor: string; center: { x: number; y: number }; path: string } } = {
  "tanger-tetouan-al-hoceima": {
    name: "Tanger-Tétouan-Al Hoceïma",
    capital: "Tanger",
    color: "bg-emerald-500",
    hoverColor: "hover:bg-emerald-600",
    center: { x: 230, y: 55 },
    path: "M 210,40 Q 215,25 225,25 Q 235,28 245,35 Q 252,48 250,55 Q 240,65 230,73 Q 220,78 208,70 Q 200,60 210,40 Z"
  },
  "oriental": {
    name: "L'Oriental",
    capital: "Oujda",
    color: "bg-amber-500",
    hoverColor: "hover:bg-amber-600",
    center: { x: 285, y: 110 },
    path: "M 250,55 Q 265,60 280,70 Q 295,75 305,85 Q 315,100 310,135 Q 305,155 295,175 Q 285,185 270,165 Q 260,150 255,140 Q 252,125 250,110 Q 242,88 235,70 Q 242,65 250,55 Z"
  },
  "fes-meknes": {
    name: "Fès-Meknès",
    capital: "Fès",
    color: "bg-teal-500",
    hoverColor: "hover:bg-teal-600",
    center: { x: 225, y: 110 },
    path: "M 208,70 Q 220,72 235,70 Q 242,88 250,110 Q 252,125 255,140 Q 260,150 270,165 Q 245,160 220,155 Q 210,140 198,125 Q 200,100 208,70 Z"
  },
  "rabat-sale-kenitra": {
    name: "Rabat-Salé-Kénitra",
    capital: "Rabat",
    color: "bg-cyan-500",
    hoverColor: "hover:bg-cyan-600",
    center: { x: 175, y: 90 },
    path: "M 210,40 Q 195,52 185,65 Q 175,80 165,95 Q 168,102 172,108 Q 184,118 198,125 Q 200,100 208,70 Q 200,60 210,40 Z"
  },
  "casablanca-settat": {
    name: "Casablanca-Settat",
    capital: "Casablanca",
    color: "bg-indigo-500",
    hoverColor: "hover:bg-indigo-600",
    center: { x: 145, y: 135 },
    path: "M 165,95 Q 152,105 140,118 Q 132,128 125,135 Q 135,145 145,155 Q 152,148 160,145 Q 168,142 172,108 Q 168,102 165,95 Z"
  },
  "beni-mellal-khenifra": {
    name: "Béni Mellal-Khénifra",
    capital: "Béni Mellal",
    color: "bg-sky-500",
    hoverColor: "hover:bg-sky-600",
    center: { x: 195, y: 170 },
    path: "M 172,108 Q 184,118 198,125 Q 210,140 220,155 Q 230,170 240,185 Q 245,195 Q 225,192 205,190 Q 185,185 175,170 Q 168,158 160,145 Q 168,142 172,108 Z"
  },
  "marrakech-safi": {
    name: "Marrakech-Safi",
    capital: "Marrakech",
    color: "bg-orange-500",
    hoverColor: "hover:bg-orange-600",
    center: { x: 120, y: 200 },
    path: "M 125,135 Q 112,150 102,175 Q 92,190 85,200 Q 98,208 112,215 Q 125,205 135,195 Q 145,185 145,155 Q 135,145 125,135 Z"
  },
  "draa-tafilalet": {
    name: "Drâa-Tafilalet",
    capital: "Errachidia",
    color: "bg-rose-500",
    hoverColor: "hover:bg-rose-600",
    center: { x: 210, y: 240 },
    path: "M 270,165 Q 285,185 295,205 Q 285,245 275,260 Q 255,270 230,275 Q 215,260 198,245 Q 185,225 185,185 Q 205,190 225,192 Q 245,195 Q 255,185 265,175 Q 270,165 270,165 Z"
  },
  "souss-massa": {
    name: "Souss-Massa",
    capital: "Agadir",
    color: "bg-pink-500",
    hoverColor: "hover:bg-pink-600",
    center: { x: 110, y: 280 },
    path: "M 85,200 Q 75,220 70,240 Q 65,255 78,255 Q 92,260 110,268 Q 128,272 142,282 Q 155,292 168,305 Q 175,295 180,285 Q 185,275 Q 198,245 185,225 Q 168,220 152,218 Q 135,215 Q 125,205 112,215 Q 98,208 85,200 Z"
  },
  "guelmim-oued-noun": {
    name: "Guelmim-Oued Noun",
    capital: "Guelmim",
    color: "bg-purple-500",
    hoverColor: "hover:bg-purple-600",
    center: { x: 95, y: 295 },
    path: "M 78,255 Q 68,275 58,295 Q 48,315 45,330 L 115,330 L 168,305 Q 155,292 142,282 Q 128,272 110,268 Q 92,260 78,255 Z"
  },
  "laayoune-sakia-el-hamra": {
    name: "Laâyoune-Sakia El Hamra",
    capital: "Laâyoune",
    color: "bg-violet-500",
    hoverColor: "hover:bg-violet-600",
    center: { x: 65, y: 380 },
    path: "M 45,330 L 115,330 L 115,430 L 15,430 Q 28,380 45,330 Z"
  },
  "dakhla-oued-ed-dahab": {
    name: "Dakhla-Oued Ed-Dahab",
    capital: "Dakhla",
    color: "bg-fuchsia-500",
    hoverColor: "hover:bg-fuchsia-600",
    center: { x: 65, y: 510 },
    path: "M 15,430 L 115,430 L 115,585 L 15,585 Q 5,510 15,430 Z"
  }
};
