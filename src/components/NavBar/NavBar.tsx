import styles from "./NavBar.module.css";
import logo from "../../assets/Urban_Bites_Logo.svg";
import search from "../../assets/search_icon.png";
import basket from "../../assets/basket_icon.png";
import { useFoodContext } from "../../context/FoodContext";
import { Link } from "react-router-dom";
// import { IoSearch } from "react-icons/io5";


const NavBar = () => {
   const {searchValue, setSearchValue} = useFoodContext();
    return (
        <div className={styles.NavBarContainer}>
            <Link to="/" ><img src={logo} alt="logo" className={styles.NavBarLogo} /></Link>

            {/* <nav>
                <ul>
                    <li>Home</li>
                    <li>Menu</li>
                    <li>Mobile App</li>
                    <li>Contact Us</li>
                </ul>
            </nav> */}
            {/* <span><IoSearch className={styles.SearchIcon}/></span> */}
            <input className={styles.SearchInput} value={searchValue} type="text" placeholder="Search dishes" onChange={(e)=>setSearchValue(e.target.value)}/>

            <div className={styles.NavBarRight}>
                <img src={search} alt="search" />
                <Link to='/cart'><img src={basket} alt="basket"/></Link>
            </div>

        </div>
    )
}

export default NavBar

