import { useState } from "react";
import ItemsList from "../components/ItemsList";

const ItemsCategory = ({category, show, setShowIndex}) => {
    const { title, itemCards } = category
    const handleClick = () => {
        setShowIndex()
    }
    
    return (
        <div className="p-4">
            <div className="flex justify-between m-2 hover:cursor-pointer" onClick={handleClick}>
                <h1 className="text-2xl font-bold">{title}</h1>
                <span>🔽</span>
            </div>
            <div>
                <ul>
                    {show && itemCards.map(item => <li key={item?.card?.info?.id} className="h-36 border-2 m-2 hover:shadow-2xl rounded-2xl">
                        <ItemsList card={item}/>
                    </li>)}
                </ul>
            </div>
        </div>
    )
}

export default ItemsCategory;