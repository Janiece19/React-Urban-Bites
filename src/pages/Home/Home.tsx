import CategoryFilter from "../../components/CategoryFilter/CategoryFilter";
import FoodDisplay from "../../components/FoodDisplay/FoodDisplay";
import Header from "../../components/Header/Header";

const Home = () => {
    return (
        <>
            <Header />
            <CategoryFilter />
            <FoodDisplay/>
        </>
    )

}


export default Home;