import RestaurantCard, {withPromotedLabel} from "./RestaurantCard";
import { useContext, useEffect, useState } from "react";
import resList from "../utils/mockData";
import Shimmer from "./Shimmer";
import { Link } from "react-router-dom";
import UserContext from "../utils/UserContext";

const Body = () => {
    let [restaurantList, setRestaurantList] = useState([])
    let [searchText, setSearchText] = useState("")
    let [filteredRestaurant, setFilteredRestaurant] = useState([])
    const {loggedInUser, setUserName} = useContext(UserContext)
    const PromotedLabelRestaurant = withPromotedLabel(RestaurantCard)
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
    if(filteredRestaurant.length === 0){
        return <Shimmer />
    }
    return (
        <div className="body">
            <div className="filter">
                <div className="flex flex-row gap-4 m-2">
                    <input type="text" className="border-2 h-8" value={searchText} onChange={(e)=>{
                        setSearchText(e.target.value)
                    }} />
                    <button className="border-2 w-16 h-8" onClick={()=>{
                        // setSearchText(searchText)
                        const filteredRestaurantsList = restaurantList.filter((res)=> res.info.name.includes(searchText))
                        setFilteredRestaurant(filteredRestaurantsList)
                        // console.log(searchText)
                    }}>Search</button>
                    <input className="border border-black px-2" onChange={(e)=> setUserName(e.target.value) } />
                </div>
                <button className="bg-grey-400 m-2 p-2 border-2 hover:cursor-pointer" 
                onClick={()=> {
                    const filteredList = restaurantList.filter(res => res.info.avgRating > 4)
                    setRestaurantList(filteredList)
                }}>Top Rated Restaurants</button>
            </div>
            <div className='border-2 flex flex-wrap'>
                {filteredRestaurant.map(restaurant => <Link key={restaurant?.info?.id} to={"/restaurants/"+restaurant?.info?.id}>
                {(true) ? <PromotedLabelRestaurant resData={restaurant}/> : <RestaurantCard resData={restaurant}/>
                }</Link>)}
            </div>
        </div>
    )
}

export default Body;