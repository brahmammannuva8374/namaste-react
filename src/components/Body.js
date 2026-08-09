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
                <div className="flex flex-row gap-4">
                    <input type="text" className="border-2 m-2 h-8" value={searchText} onChange={(e)=>{
                        setSearchText(e.target.value)
                    }} />
                    <button className="border-2 w-16 h-8 m-2" onClick={()=>{
                        // setSearchText(searchText)
                        const filteredRestaurantsList = restaurantList.filter((res)=> res.info.name.includes(searchText))
                        setFilteredRestaurant(filteredRestaurantsList)
                        // console.log(searchText)
                    }}>Search</button>
                </div>
                <button className="bg-grey-400 m-2 p-2 border-2 hover:cursor-pointer" 
                onClick={()=> {
                    const filteredList = restaurantList.filter(res => res.info.avgRating > 4)
                    setRestaurantList(filteredList)
                }}>Top Rated Restaurants</button>
            </div>
            <div className='border-2 flex flex-wrap'>
                {filteredRestaurant.map(restaurant => <Link key={restaurant?.info?.id} to={"/restaurants/"+restaurant?.info?.id}><RestaurantCard resData={restaurant}/>
                </Link>)}
            </div>
        </div>
    )
}

export default Body;