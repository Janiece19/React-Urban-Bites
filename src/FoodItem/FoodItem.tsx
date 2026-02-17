import { MdStar } from "react-icons/md";
import type { Recipe } from "../types";
import styles from "./FoodItem.module.css";
import { IoMdAdd } from "react-icons/io";
import { CiCircleMinus, CiCirclePlus } from "react-icons/ci";
import { useCart } from "../context/CartContext";

const FoodItem = ({ recipe }: { recipe: Recipe }) => {
    const {cartItem, addToCart, removeFromCart} = useCart();
    return (
        <div className={styles.FoodItemWrapper}>
            <div className={styles.FoodItemImageContainer}>
                <img className={styles.FoodItemImage} src={recipe.image} alt={recipe.name} />
                {!cartItem[recipe.id] ? <IoMdAdd className={styles.AddFoodIcon} onClick={()=>addToCart(recipe.id)} /> : <div className={styles.FoodItemCounter}>
                    <CiCircleMinus onClick={()=>removeFromCart(recipe.id)} fontSize={24} color="red" />
                    <p>{cartItem[recipe.id]}</p>
                    <CiCirclePlus onClick={()=>addToCart(recipe.id)} fontSize={24} color="green"/>
                </div>
                }
            </div>
            <div className={styles.FoodItemInfo}>
                <div className={styles.FoodItemTitleRating}>
                    <p className={styles.FoodTitle}>{recipe.name}</p>
                    <p className={styles.FoodItemRating}>
                        <span><MdStar color="#4CAF3B" /></span>
                        {recipe.rating}</p>
                </div>

                <div className={styles.FoodItemDescription}>
                    <p>{recipe.instructions.at?.(-1)}</p>
                </div>

                <p className={styles.pricing}><span>AED </span>{recipe.price}</p>

            </div>
        </div>
    )
}

export default FoodItem