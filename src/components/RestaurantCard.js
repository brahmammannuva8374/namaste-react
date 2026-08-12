import { CDN_URL } from "../utils/constant";
import UserContext from "../utils/UserContext";
import { useContext } from "react";
const RestaurantCard = (props) => {
    const {name, cuisines, avgRating, sla, cloudinaryImageId} = props.resData.info
    const {loggedInUser} = useContext(UserContext)
    return (
        <div className="h-70 w-2xs m-2 border-2 p-2 hover:cursor-pointer">
            <img className="h-32 w-2xs" src={CDN_URL+cloudinaryImageId} />
            <h3 className='text-base font-bold'>{name}</h3>
            <h4>{cuisines.join(", ")}</h4>
            <h4>{avgRating} stars</h4>
            <h4>{sla.deliveryTime} mins</h4>
            <h4>{loggedInUser}</h4>
        </div>
    )
}

export const withPromotedLabel = (RestaurantCard) => {
    return (props) => {
        return <div>
            <label className="absolute bg-black text-white">Promoted</label>
            <RestaurantCard {...props}/>
        </div>
    }
}

export default RestaurantCard;