import ReactDOM from 'react-dom/client';


/**
 * Header
 *  - Logo
 *  - Nav Items
 *  - Cart
 * Body
 *  - Search
 *  - RestaurantContainer
 *      - RestaurantCard
 *          - image
 *          - name
 *          - rating
 *          - cusines
 *          - delivery time
 * Footer
 *  - Copyright
 *  - Links
 *  - Address
 *  - Contact
 */

const Header = () => {
    return (
        <div className="header">
            <div className="logo-container">
                <img className='logo' src="https://www.logodesign.net/logo-new/burger-with-fries-on-side-7182ld.png"/>
            </div>
            <div className="nav-items">
                <ul>
                    <li>Home</li>
                    <li>About Us</li>
                    <li>Contact Us</li>
                    <li>Cart</li>
                </ul>
            </div>
        </div>
    )
}

const resList = [
    {
        "id": 1,
        "name": "Imperial Multicuisine Restaurant",
        "cuisines": ["Biryani","Chinese","Indian","Kebabs","Tandoor"],
        "avgRating": 4.2,
        "deliveryTime": 26,
        "cloudinaryImageId": "rqlwvsmzcfxbg9u6ajgm",
    },
    {
        "id": 2,
        "name": "Maiz Mexican Kitchen",
        "cuisines": ["Mexican","Salads","Healthy Food"],
        "avgRating": 4.6,
        "deliveryTime": 36,
        "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2025/12/16/7dfad86e-ca3d-4f54-84e4-4fa176b4a577_1288549.jpg",
    }
]

const RestaurantCard = (props) => {
    const {name, cuisines, avgRating, deliveryTime, cloudinaryImageId} = props.resData
    return (
        <div className="res-card">
            <img className="res-img" src={"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/"+cloudinaryImageId} />
            <h3 className='res-name'>{name}</h3>
            <h4>{cuisines.join(", ")}</h4>
            <h4>{avgRating} stars</h4>
            <h4>{deliveryTime} mins</h4>
        </div>
    )
}

const Body = () => {
    return (
        <div className="body">
            <div className="search">Search</div>
            <div className='res-container'>
                {resList.map(restaurant => <RestaurantCard key={restaurant.id} resData={restaurant}/>)}
            </div>
        </div>
    )
}

const AppLayout = () => {
    return (
        <div className="app">
            <Header/>
            <Body />
        </div>
    )
}
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<AppLayout/>);