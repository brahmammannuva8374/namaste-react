import { Link } from "react-router-dom";
import { LOGO_URL } from "../utils/constant";
import { useState } from "react";
export const Header = () => {
    const [btnName, setBtnNmae] = useState("Login")
    return (
        <div className="flex flex-row border-2 height-16 gap-4 justify-between bg-gray-200 shadow-lg">
            <div className="h-32 w-32">
                <img className='m-2' src={LOGO_URL}/>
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
                    <li>Cart</li>
                    <button className="login" onClick={()=>{
                        btnName === "Login" ? setBtnNmae("Logout") : setBtnNmae("Login")
                    }} >{btnName}</button>
                </ul>
            </div>
        </div>
    )
}

export default Header;