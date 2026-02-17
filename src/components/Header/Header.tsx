import styles from "./Header.module.css";


const Header = () => {
    return (

    <header className={styles.HeaderContent}>
        <div className={`${styles.HeaderContents} fade-in`}>
        <h2>We provide the best food for you</h2>
        <p>Eat well, feel good, and explore a world of flavors at Urban Bites.
            From street-food favorites to chef-inspired bowls, we’ve got something for everyone.
            Fresh ingredients, happy vibes, and a menu that’s always ready to delight.</p>
        </div>

    </header>
    )
}

export default Header