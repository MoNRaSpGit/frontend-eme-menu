// Registro de uso (09/12/2026, pedido explicito: "ver si lo usan, si se mueve"): avisa
// solo al backend cuando alguien entra, mira una categoria, agrega algo, abre su pedido
// o lo manda por WhatsApp. Se ve en la app de Movimientos (tarjeta "Menú").
//
// NUNCA se manda nombre, direccion ni aclaraciones del cliente: solo categorias,
// productos y cuanto sumaba el pedido.
//
// "Quien" es un id que se genera solo la primera vez y queda en el navegador. Para
// que NUESTRAS pruebas no se confundan con las del cliente: entrar una vez con ?yo=1
// marca ese navegador como nuestro (el id pasa a empezar con "yo-" y en Movimientos
// sale como "[Nosotros]" y no suma en los numeros).
const API_BASE_URL = "https://saasproback.onrender.com/api/v1";
const VISITOR_KEY = "eme-menu-visitor-id";

export type MenuEvent = "entrada" | "categoria" | "agregar" | "carrito" | "whatsapp";

function randomId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") return crypto.randomUUID();
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
}

function resolveVisitorId() {
  try {
    // ?demo=1 (link de muestra) tampoco cuenta como uso de la clienta.
    const params = new URLSearchParams(window.location.search);
    const markAsOwn = params.get("yo") === "1" || params.get("demo") === "1";
    let visitorId = window.localStorage.getItem(VISITOR_KEY);
    if (!visitorId || (markAsOwn && !visitorId.startsWith("yo-"))) {
      visitorId = `${markAsOwn ? "yo-" : ""}${randomId()}`.slice(0, 40);
      window.localStorage.setItem(VISITOR_KEY, visitorId);
    }
    return visitorId;
  } catch {
    // Storage bloqueado: igual se registra, pero cada recarga cuenta como visitante nuevo.
    return randomId().slice(0, 40);
  }
}

// En localhost no se registra nada: las pruebas locales no ensucian los numeros reales.
const isLocal = ["localhost", "127.0.0.1"].includes(window.location.hostname) || /^(10|192\.168)\./.test(window.location.hostname);
const visitorId = resolveVisitorId();

// Nunca rompe ni demora la pagina: si el aviso falla, se pierde y listo.
export function track(event: MenuEvent, detail?: string) {
  if (isLocal) return;
  fetch(`${API_BASE_URL}/menu/events`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ visitorId, event, detail: detail?.slice(0, 200) }),
    keepalive: true
  }).catch(() => {});
}
