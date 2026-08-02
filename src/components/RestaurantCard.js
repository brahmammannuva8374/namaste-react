import { CDN_URL } from "../utils/constant";
const RestaurantCard = (props) => {
    console.log(props)
    const {name, cuisines, avgRating, sla, cloudinaryImageId} = props.resData.info
    return (
        <div className="res-card" style={{backgroundColor:"#f0f0f0"}}>
            <img className="res-img" src={CDN_URL+cloudinaryImageId} />
            <h3 className='res-name'>{name}</h3>
            <h4>{cuisines.join(", ")}</h4>
            <h4>{avgRating} stars</h4>
            <h4>{sla.deliveryTime} mins</h4>
        </div>
    )
}

export default RestaurantCard;