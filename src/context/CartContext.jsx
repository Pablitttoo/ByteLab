import { createContext, useContext, useEffect, useMemo, useReducer } from "react";
import { getCart, setCart } from "../services/cartStorage.js";

export const CartContext = createContext(null);

const initialState = { items: [] };

function reducer(state, action) {
    switch (action.type) {
        case "INIT": return { items: action.payload || [] };
        case "ADD": {
            const { product, qty = 1 } = action.payload;
            const i = state.items.findIndex(x => x.id === product.id);
            const items = i >= 0
                ? state.items.map((x, idx) => idx === i ? { ...x, qty: x.qty + qty } : x)
                : [...state.items, { id: product.id, title: product.title, price: product.price, img: product.img, qty }];
            return { items };
        }
        case "UPDATE_QTY": {
            const { id, qty } = action.payload;
            const q = Math.max(1, Math.min(99, Number(qty) || 1));
            return { items: state.items.map(x => x.id === id ? { ...x, qty: q } : x) };
        }
        case "REMOVE": return { items: state.items.filter(x => x.id !== action.payload) };
        case "CLEAR": return { items: [] };
        default: return state;
    }
}

export function CartProvider({ children }) {
    const [state, dispatch] = useReducer(reducer, initialState);

    useEffect(() => { dispatch({ type: "INIT", payload: getCart() }); }, []);
    useEffect(() => { setCart(state.items); }, [state.items]);

    const addItem = (product, qty = 1) => dispatch({ type: "ADD", payload: { product, qty } });
    const updateQty = (id, qty) => dispatch({ type: "UPDATE_QTY", payload: { id, qty } });
    const removeItem = (id) => dispatch({ type: "REMOVE", payload: id });
    const clear = () => dispatch({ type: "CLEAR" });

    const itemCount = useMemo(() => state.items.reduce((s, i) => s + i.qty, 0), [state.items]);
    const total = useMemo(() => state.items.reduce((s, i) => s + i.qty * i.price, 0), [state.items]);

    const value = { items: state.items, addItem, updateQty, removeItem, clear, itemCount, total };
    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCartContext() {
    const ctx = useContext(CartContext);
    if (!ctx) throw new Error("useCartContext must be used within CartProvider");
    return ctx;
}
