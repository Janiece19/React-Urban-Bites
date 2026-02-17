
import { MdDelete } from 'react-icons/md';
import { useCart } from '../../context/CartContext';
import { useFoodContext } from '../../context/FoodContext';
import styles from './Cart.module.css';
import { useCartSummary } from '../../hooks/useCartSummary';

const Cart = () => {
    const { cartItem, removeFromCart } = useCart();
    const { recipes } = useFoodContext();
    const  {totalAmount} = useCartSummary();
    return (
        <div className={styles.Cart}>
            <div className={styles.CartItems}>
                <div className={styles.CartHeader}>
                    <p>Items</p>
                    <p>Title</p>
                    <p>Price</p>
                    <p>Quantity</p>
                    <p>Total</p>
                    <p>Remove</p>
                </div>
                <br />
                <hr />
                {recipes.map(recipe => {
                    if (cartItem[recipe.id]) {
                        return (
                            <div key={recipe.id}>
                                <div className={`${styles.CartRow}  ${styles.CartItemsItem}`}>
                                    <img src={recipe.image} alt="" />
                                    <p>{recipe.name}</p>
                                    <p>AED {recipe.price}</p>
                                    <p>{cartItem[recipe.id]}</p>
                                    <p>AED {recipe.price * cartItem[recipe.id]}</p>
                                    <MdDelete onClick={() => removeFromCart(recipe.id)} className={styles.RemoveIcon} />
                                </div>
                                <hr />
                            </div>
                        )
                    }
                })}
            </div>
            <div className={styles.CartBottom}>
                <div className={styles.OrderSummary}>
                    <h2>Order Summary</h2>
                    <div className={styles.SummaryDetails}>
                        <p>Subtotal</p>
                        <p>AED {totalAmount}</p>
                    </div>
                    <div className={styles.SummaryDetails}>
                        <p>Delivery Fee</p>
                        <p>AED {totalAmount > 0 ? 7 : 0}</p>
                    </div>
                    <hr/>
                    <div className={styles.SummaryDetails}>
                        <b>Total</b>
                        <b>AED {totalAmount> 0 ?  totalAmount + 7 : 0} </b>
                    </div>
                    <hr/>

                    <button disabled={totalAmount === 0} >Proceed To Checkout</button>
                </div>

            </div>
        </div>
    )
}

export default Cart