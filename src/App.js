import ReactDOM from 'react-dom/client';
import Header from './components/Header';
import Body from './components/Body';
import {createBrowserRouter, Outlet, RouterProvider } from 'react-router-dom';
import About from './components/About';
import Error from './components/Error';
import RestaurantMenu from './components/RestaurantMenu';
import {lazy, Suspense, useEffect, useState} from 'react';
import UserContext from './utils/UserContext';
import { Provider } from 'react-redux';
import appStore from './utils/appStore';
import Cart from './components/Cart';

const Contact = lazy(()=> import('./components/Contact'));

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

const AppLayout = () => {
    const [userName, setUserName] = useState()
    useEffect(()=>{
        const data = {
            loggedInUser: "Venkata"
        }
        setUserName(data.loggedInUser)
    },[])
    return (
        <Provider store={appStore}>
            <UserContext.Provider value={{loggedInUser: userName, setUserName}}>
                <div>
                    <Header/>
                    <Outlet/>
                </div>
            </UserContext.Provider>
        </Provider>
    )
}

const appRouter = createBrowserRouter([
    {path: "/", element: <AppLayout/>, errorElement: <Error />,
        children: [
            {path: "/", element: <Body />},
            {path: "/about", element: <About />},
            {path: "/contact", element: <Suspense fallback={<h1>Loading</h1>}><Contact /></Suspense>},
            {path: "/restaurants/:resId", element: <RestaurantMenu />},
            {path: "/cart", element: <Cart />}
        ]
    }
])
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<RouterProvider router={appRouter}/>);