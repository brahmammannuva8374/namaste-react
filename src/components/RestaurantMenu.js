import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { CDN_URL } from "../utils/constant";
import Shimmer from "./Shimmer";
import ItemsCategory from "./ItemsCategory";

const RestaurantMenu = () => {
    let [name, setName] = useState("");
    let [itemCategory, setItemCategory] = useState("")
    let [showIndex, setShowIndex] = useState(null)
    const params = useParams();

    useEffect(() => {
        getMenu();
    },[]);

    const getMenu = async () => {
        const data = await fetch("https://corsproxy.io/?https://namastedev.com/api/v1/listRestaurantMenu/" + params.resId);
        const json = await data.json();
        setItemCategory(json?.data?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards)
        setName(json?.data?.cards[2]?.card?.card?.info?.name)
    }

    if(itemCategory.length === 0){
        return <Shimmer />
    }

    return (
        <div className="flex justify-center items-center">
            <div className="w-8/12 my-4">
                <h1 className="font-bold text-2xl">{name}</h1>
                <ul className= "bg-gray-100 my-4">
                    {itemCategory?.filter((item, index) => item?.card?.card["@type"].includes("ItemCategory")).map((item, index) => <li key={item?.card?.card?.title} className="border-b-2">
                        <ItemsCategory category={item?.card?.card} show={index === showIndex ? true : false} 
                            setShowIndex={()=>setShowIndex(index)} 
                        />
                    </li>)}
                </ul>
            </div>
        </div>
    )
}

export default RestaurantMenu;