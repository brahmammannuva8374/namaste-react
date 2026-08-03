import { Link } from "react-router-dom";
import { LOGO_URL } from "../utils/constant";
import { useState } from "react";
export const Header = () => {
    const [btnName, setBtnNmae] = useState("Login")
    return (
        <div className="header">
            <div className="logo-container">
                <img className='logo' src={LOGO_URL}/>
            </div>
            <div className="nav-items">
                <ul>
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