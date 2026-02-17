import FoodItem from "../../FoodItem/FoodItem";
import styles from "./FoodDisplay.module.css";
import { useFoodContext } from "../../context/FoodContext";

const FoodDisplay = () => {
    const {error,loading, filteredFoods} = useFoodContext();
   

    if (error)
        return <p>{error}</p>

    if (loading)
        return <p>Loading....</p>

    return (
        <div className={styles.FoodDisplayContainer}>
        <h2>Top Dishes Near You</h2>
        <div className={styles.FoodDisplayList}>

            {filteredFoods?.map((recipe)=> 
                    <FoodItem recipe={recipe} key={recipe.id}/>
                
               )}
            
        </div>
        </div>



        
    )

}


export default FoodDisplay;

