import { useDispatch } from "react-redux";
import { CDN_URL } from "../utils/constant";
import { addItem } from "../utils/cartSlice";

const ItemsList = (props) => {
    console.log(props)
    const {name, description, imageId} = props.card.card.info

    const dispatch = useDispatch()
    const handleAdditem = (item)=>{
        dispatch(addItem(item))
    }
    return (
        <div className="flex justify-between items-center">
            <div className="m-4">
                <h1>{name}</h1>
                <p>{description}</p>
            </div>
            <div className="relative flex justify-center items-centers m-4">
                <img className="h-25 w-32 rounded-2xl" src={CDN_URL+imageId} />
                <button className="absolute bottom-[-2] bg-black text-white p-1 rounded-lg"
                onClick={()=>handleAdditem(props.card)}
                >Add +</button>
            </div>
        </div>
    )
}

export default ItemsList;