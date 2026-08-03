import RestaurantCard from "./RestaurantCard";
import { useEffect, useState } from "react";
import resList from "../utils/mockData";
import Shimmer from "./Shimmer";
import { Link } from "react-router-dom";

const Body = () => {
    let [restaurantList, setRestaurantList] = useState([])
    let [searchText, setSearchText] = useState("")
    let [filteredRestaurant, setFilteredRestaurant] = useState([])

    useEffect(()=>{
        fetchData()
    },[])

    const fetchData = async () => {
        const data = await fetch("https://corsproxy.io/?https://namastedev.com/api/v1/listRestaurants");
        const json = await data.json()
        setRestaurantList(json?.data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants)
        setFilteredRestaurant(json?.data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants)
    }

    console.log("Body rendered");
    if(restaurantList.length === 0){
        return <Shimmer />
    }
    return restaurantList.length === 0 ? (<Shimmer />) : 
    (
        <div className="body">
            <div className="filter">
                <div className="search">
                    <input type="text" className="search-box" value={searchText} onChange={(e)=>{
                        setSearchText(e.target.value)
                    }} />
                    <button onClick={()=>{
                        // setSearchText(searchText)
                        const filteredRestaurantsList = restaurantList.filter((res)=> res.info.name.includes(searchText))
                        setFilteredRestaurant(filteredRestaurantsList)
                        // console.log(searchText)
                    }}>Search</button>
                </div>
                <button className="filter-btn" 
                onClick={()=> {
                    const filteredList = restaurantList.filter(res => res.info.avgRating > 4)
                    setRestaurantList(filteredList)
                }}>Top Rated Restaurants</button>
            </div>
            <div className='res-container'>
                {filteredRestaurant.map(restaurant => <Link key={restaurant?.info?.id} to={"/restaurants/"+restaurant?.info?.id}><RestaurantCard resData={restaurant}/>
                </Link>)}
            </div>
        </div>
    )
}

export default Body;