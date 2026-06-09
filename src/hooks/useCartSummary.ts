import { useMemo } from "react";
import { useCart } from "../context/CartContext";
import { useFoodContext } from "../context/FoodContext"

export const useCartSummary = () => {
    const { recipes } = useFoodContext();
    const { cartItem } = useCart();

    const summary = useMemo(() => {
        let totalAmount = 0;
        let totalItems = 0;

        const items = Object.entries(cartItem).map(([id, qty]) => {
            const food = recipes.find(recipe => recipe.id === Number(id))
            if (!food) return null;

            totalItems += qty;
            totalAmount += qty * food.price;

            return {
                ...food,
                qty,
                subtotal: food.price * qty
            }

        }).filter(Boolean);

        return {
            items,
            totalItems,
            totalAmount
        };
    }, [cartItem, recipes]);

    return summary;
}