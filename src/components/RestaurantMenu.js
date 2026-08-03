import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

const RestaurantMenu = () => {
    let [menu, setMenu] = useState([]);
    let [name, setName] = useState("");
    const params = useParams();
    console.log(params)

    useEffect(() => {
        getMenu();
    },[]);

    const getMenu = async () => {
        const data = await fetch("https://corsproxy.io/?https://namastedev.com/api/v1/listRestaurantMenu/" + params.resId);
        const json = await data.json();
        console.log(json)
        console.log(json?.data?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards[1]?.card?.card?.itemCards)
        setMenu(json?.data?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards[1]?.card?.card?.itemCards)
        setName(json?.data?.cards[2]?.card?.card?.info?.name)
    }

    return (
        <div>
            <h1>{name}</h1>
            <h2> Menu </h2>
            <ul>
                {menu.map(item => <li key={item?.card?.info?.id}>{item?.card?.info?.name} - Rs. {item?.card?.info?.price/100}</li>)}
                {/* <li>Biryani</li>
                <li>Burgers</li>
                <li>Diet Coke</li> */}
            </ul>
        </div>
    )
}

export default RestaurantMenu;