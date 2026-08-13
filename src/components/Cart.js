import { useSelector, useDispatch } from "react-redux";
import ItemsList from "./ItemsList";
import { clearCart } from "../utils/cartSlice";

const Cart = () => {
    const cartItems = useSelector((store)=>store.cart.items)
    const dispatch = useDispatch()
    const handleClearCart = () => {
        dispatch(clearCart())
    }
    // console.log(cartItems)
    return (
        <div className="text-center">
            <h1 className="text-2xl font-bold">Cart</h1>
            <button className="bg-black text-white p-2 rounded-2xl m-2"
            onClick={handleClearCart}
            >Clear Cart</button>
            <div className="flex justify-center items-center">
                <ul className="w-8/12 my-4">
                    {(cartItems.length == 0) ? <h1>Cart is empty. Please add items into cart</h1> 
                    : cartItems.map(item => <li key={item?.card?.info?.id} className="h-36 border-2 m-2 hover:shadow-2xl rounded-2xl">
                        <ItemsList card={item}/>
                    </li>)}
                </ul>
            </div>
        </div>
    )
}

export default Cart;