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
                    <li>Home</li>
                    <li>About Us</li>
                    <li>Contact Us</li>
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