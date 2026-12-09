import raw from "./menu.json";
import type { FoodKind } from "./Food";

export type Variant = { label: string; price: number };
export type Dish = { id: string; name: string; ingredients: string[]; variants: Variant[]; kind: FoodKind };
export type Category = { id: string; name: string; kind: FoodKind; dishes: Dish[] };

type RawProduct = { name: string; price: number; emoji: string; ingredients: string[] };
type RawCategory = { name: string; products: RawProduct[] };

function slug(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

// Que dibujo le toca a cada plato (no hay fotos: ilustraciones hechas por nosotros).
function kindOf(name: string, category: string): FoodKind {
  const n = name.toLowerCase();
  if (n.includes("pizza burguer")) return "burger";
  if (n.includes("pizza")) return "pizza";
  if (n.includes("hambur")) return "burger";
  if (n.includes("fritas") || n.includes("salchipapa")) return "fries";
  if (n.includes("pancho")) return "hotdog";
  if (n.includes("chivito al pan") || n.includes("mila al pan") || n.includes("completa en 2 panes") || n.includes("bauru")) return "sandwich";
  if (n.includes("refresco") || n.includes("pomelo")) return "cola";
  if (category.toLowerCase().startsWith("bebida")) return "bottle";
  if (category.toLowerCase().startsWith("postre")) return "dessert";
  if (n.includes("milanesa") || n.includes("mila") || n.includes("chivito") || n.includes("churrasco")) return "plate";
  return "plate";
}

function build(): Category[] {
  return (raw as RawCategory[]).map((cat) => {
    const dishes: Dish[] = [];
    for (const product of cat.products) {
      const [base, variant] = product.name.split(" · ");
      const label = variant ?? "-";
      let dish = dishes.find((d) => d.name === base);
      if (!dish) {
        dish = { id: slug(cat.name + "-" + base), name: base, ingredients: product.ingredients, variants: [], kind: kindOf(base, cat.name) };
        dishes.push(dish);
      }
      // Variantes repetidas (mismo nombre y precio en la base) se muestran una sola vez.
      if (!dish.variants.some((v) => v.label === label && v.price === product.price)) dish.variants.push({ label, price: product.price });
    }
    const lower = cat.name.toLowerCase();
    const kind: FoodKind = lower.startsWith("hambur") ? "burger" : lower.startsWith("pizza") ? "pizza" : lower.startsWith("milanesa") ? "sandwich" : lower.startsWith("pancho") ? "hotdog" : lower.startsWith("bebida") ? "cola" : lower.startsWith("postre") ? "dessert" : "plate";
    return { id: slug(cat.name), name: cat.name, kind, dishes };
  });
}

export const MENU: Category[] = build();
