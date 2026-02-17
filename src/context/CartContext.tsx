import { createContext, useContext, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";

type CartContextType = {
    cartItem: Record<number, number>;
    setCartItem:Dispatch<SetStateAction<Record<number, number>>>;
    addToCart: (id: number) => void;
    removeFromCart: (id: number) => void;

}

export const CartContext = createContext<CartContextType | null>(null);


export function CartContextProvider({ children }: { children: ReactNode }) {
    const [cartItem, setCartItem] = useState<Record<number, number>>({});

    const addToCart = (id: number) => {
        if (!cartItem[id]) {
            setCartItem((prev) => ({ ...prev, [id]: 1 }))
        } else {
            setCartItem((prev) => ({ ...prev, [id]: prev[id] + 1 }))
        }

    }


    const removeFromCart = (id: number) => {
        setCartItem((prev) => ({ ...prev, [id]: prev[id] - 1 }))
    }


    
    return (
        <CartContext.Provider value={{ cartItem, setCartItem ,addToCart, removeFromCart }}>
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