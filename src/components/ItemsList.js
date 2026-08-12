import { CDN_URL } from "../utils/constant";

const ItemsList = (props) => {
    const {name, description, imageId} = props.card.card.info
    return (
        <div className="flex justify-between items-center">
            <div className="m-4">
                <h1>{name}</h1>
                <p>{description}</p>
            </div>
            <div>
                <img className="h-16 w-16 m-4 rounded-2xl" src={CDN_URL+imageId} />
            </div>
        </div>
    )
}

export default ItemsList;