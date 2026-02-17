import Categories from "../../Category";
import { useFoodContext } from "../../context/FoodContext";
import styles from "./CategoryFilter.module.css";

function CategoryFilter() {
     const {selectedCategory, setSelectedCategory} = useFoodContext();
  
    return (
        <section>
            <h1 className={styles.CategoryTitle}>Find Your Bite</h1>
            <div className={styles.CategoryFilterContainer}>
            {Categories.map((category) => 
            <div key={category.id} className={`${styles.Category} ${selectedCategory === category.name ? styles.active:""}`} onClick={()=>setSelectedCategory(prev=> prev===category.name ? "All": category.name)}>
                {category.name}
                {category.icon}
            </div>
            )}
            </div>
        </section>
    )
}

export default CategoryFilter;