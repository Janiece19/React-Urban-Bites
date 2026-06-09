import { createContext, useContext, useEffect, useMemo, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";
import type { Recipe, ResponseContainer } from "../types";

type FoodContextType = {
    recipes: Recipe[];
    filteredFoods: Recipe[];
    selectedCategory: string;
    setSelectedCategory: Dispatch<SetStateAction<string>>;
    searchValue: string;
    setSearchValue: (v: string) => void;
    loading: boolean;
    error: string;
};

export const FoodContext = createContext<FoodContextType | null>(null);


export const FoodContextProvider = ({ children }: { children: ReactNode }) => {
    const [searchValue, setSearchValue] = useState("");
    const [selectedCategory, setSelectedCategory] = useState<string>("All");
    const [recipes, setRecipes] = useState<Recipe[]>([]);
    const [error, setError] = useState<string>("");
    const [loading, setLoading] = useState(false);
    const BASE_URL = "https://dummyjson.com/recipes";

    useEffect(() => {
        let ignore = false;
        const fetchData = async () => {
            try {
                setLoading(true);
                const result = await fetch(BASE_URL);
                if (!result.ok) {
                    throw new Error(`HTTP error! status: ${result.status}`)
                }
                const data: ResponseContainer = await result.json();
                const foodsWithPrices = addPricesToRecipes(data.recipes);
                if (!ignore) {
                    setRecipes(foodsWithPrices);
                    setLoading(false);
                }
            } catch (err: unknown) {
                if (!ignore) {
                    err instanceof Error ? setError(err.message) : setError(String(err));
                    setLoading(false);
                }

            }
        }

        fetchData();
        return () => { ignore = true; }
    }, [])


    // Add Price property to Recipe
    function addPricesToRecipes(foods: Recipe[]) {
        return foods?.map(food => ({
            ...food, // Spread original properties
            price: getStablePrice(food.id, 30, 150)
        }));
    }

    // Derive a stable price from the recipe id so the same dish always costs
    // the same across reloads (the API does not provide prices).
    function getStablePrice(id: number, min: number, max: number) {
        const range = max - min + 1;
        // Simple deterministic hash of the id, kept positive and within range
        const hashed = Math.abs(Math.sin(id) * 10000);
        return min + Math.floor(hashed % range);
    }

    const filteredFoods = useMemo(() => {
        return recipes?.filter(recipe => {
            const matchesCategory =
                selectedCategory === "All" || recipe.tags.includes(selectedCategory)


            const matchesSearch = recipe.name
                .toLowerCase()
                .includes(searchValue.toLowerCase());


            return matchesCategory && matchesSearch;
        });


    }, [recipes, selectedCategory, searchValue])





    return (
        <FoodContext.Provider value={{
            recipes,
            filteredFoods,
            selectedCategory,
            setSelectedCategory,
            searchValue,
            setSearchValue,
            loading,
            error }}>
            {children}
        </FoodContext.Provider>
    )
}

export const useFoodContext = () => {
         const context = useContext(FoodContext);
         if(!context){
            throw new Error("useFoodContext must be used inside FoodProvider")
         }
         return context;
}