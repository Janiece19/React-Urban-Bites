import { createContext, useContext, useEffect, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";

type CartContextType = {
    cartItem: Record<number, number>;
    setCartItem:Dispatch<SetStateAction<Record<number, number>>>;
    addToCart: (id: number) => void;
    removeFromCart: (id: number) => void;
    clearCart: () => void;

}

export const CartContext = createContext<CartContextType | null>(null);

const CART_STORAGE_KEY = "urban-bites-cart";

function loadCartFromStorage(): Record<number, number> {
    try {
        const stored = localStorage.getItem(CART_STORAGE_KEY);
        return stored ? (JSON.parse(stored) as Record<number, number>) : {};
    } catch {
        return {};
    }
}


export function CartContextProvider({ children }: { children: ReactNode }) {
    const [cartItem, setCartItem] = useState<Record<number, number>>(loadCartFromStorage);

    // Persist cart to localStorage whenever it changes
    useEffect(() => {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItem));
    }, [cartItem]);

    const addToCart = (id: number) => {
        if (!cartItem[id]) {
            setCartItem((prev) => ({ ...prev, [id]: 1 }))
        } else {
            setCartItem((prev) => ({ ...prev, [id]: prev[id] + 1 }))
        }

    }


    const removeFromCart = (id: number) => {
        setCartItem((prev) => {
            const nextQty = (prev[id] ?? 0) - 1;
            const next = { ...prev };
            if (nextQty <= 0) {
                // Drop the key entirely instead of leaving a 0-quantity entry
                delete next[id];
            } else {
                next[id] = nextQty;
            }
            return next;
        })
    }


    const clearCart = () => setCartItem({});


    return (
        <CartContext.Provider value={{ cartItem, setCartItem ,addToCart, removeFromCart, clearCart }}>
            {children}
        </CartContext.Provider>
    )


}


export const useCart = () =>{
    const context = useContext(CartContext);
    if(!context)
        throw new Error('useCart must be used inside CartContext')
    else
        return context;
}