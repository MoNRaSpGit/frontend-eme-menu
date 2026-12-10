// Link de muestra (10/12/2026): con ?demo=1 los pedidos llegan a Logic Lab (092 945 696),
// para mostrarle el menu a un posible cliente. El link de siempre sigue yendo a la clienta.
export const IS_DEMO = typeof window !== "undefined" && new URLSearchParams(window.location.search).get("demo") === "1";

// Datos del local. Para cambiar el numero o el nombre se toca SOLO este archivo.
export const SHOP = {
  name: "Nueva Pizzería Tacuarembó",
  // Formato internacional sin "+" ni espacios (Uruguay = 598, sin el 0 inicial).
  // WhatsApp de la clienta (098 913 081): ahi le llegan los pedidos.
  whatsapp: IS_DEMO ? "59892945696" : "59898913081",
  currency: "$",
};
