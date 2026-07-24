import RestaurantCard from "./RestaurantCard";
import { useState } from "react";
import resList from "../utils/mockData";

const Body = () => {
    let [restaurantList, setRestaurantList] = useState(resList)
    return (
        <div className="body">
            <div className="filter">
                <button className="filter-btn" 
                onClick={()=> {
                    const filteredList = restaurantList.filter(res => res.data.avgRating > 4)
                    setRestaurantList(filteredList)
                }}>Top Rated Restaurants</button>
            </div>
            <div className='res-container'>
                {restaurantList.map(restaurant => <RestaurantCard key={restaurant?.data?.id} resData={restaurant.data}/>)}
            </div>
        </div>
    )
}

export default Body;