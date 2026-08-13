import { Link } from "react-router-dom";
import { LOGO_URL } from "../utils/constant";
import { useContext, useState } from "react";
import UserContext from "../utils/UserContext";
import { useSelector } from "react-redux";
export const Header = () => {
    const [btnName, setBtnNmae] = useState("Login")
    const {loggedInUser} = useContext(UserContext)
    // subscribing to the store using a selector
    const cartItems = useSelector((store)=> store.cart.items)
    console.log(cartItems)
    return (
        <div className="flex flex-row border-2 height-16 gap-4 items-center justify-between bg-green-200 shadow-lg">
            <div className="h-32 w-32">
                <img className='m-2 rounded-xl' src={LOGO_URL}/>
            </div>
            <div className="flex items-center">
                <ul className="flex p-4 gap-4">
                    <li>
                        <Link to="/">Home</Link>
                    </li>
                    <li>
                        <a href="/about"> About Us </a>
                    </li>
                    <li>
                       <Link to="/contact">Contact Us</Link>
                    </li>
                    <li className="font-bold"><Link to = "/cart">Cart ({cartItems.length} items)</Link></li>
                    <button className="login" onClick={()=>{
                        btnName === "Login" ? setBtnNmae("Logout") : setBtnNmae("Login")
                    }} >{btnName}</button>
                    <li>{loggedInUser}</li>
                </ul>
            </div>
        </div>
    )
}

export default Header;