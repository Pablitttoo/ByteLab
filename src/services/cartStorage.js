export const STORAGE_KEY = "carrito";

export function getCart() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : [];
    } catch {
        return [];
    }
}

export function setCart(items) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items || []));
}

export function clearCart() {
    localStorage.removeItem(STORAGE_KEY);
}
