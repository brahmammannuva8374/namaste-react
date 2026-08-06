import ReactDOM from 'react-dom/client';
import Header from './components/Header';
import Body from './components/Body';
import {createBrowserRouter, Outlet, RouterProvider } from 'react-router-dom';
import About from './components/About';
// import Contact from './components/Contact';
import Error from './components/Error';
import RestaurantMenu from './components/RestaurantMenu';
import {lazy, Suspense} from 'react';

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
    return (
        <div className="app">
            <Header/>
            <Outlet />
        </div>
    )
}

const appRouter = createBrowserRouter([
    {path: "/", element: <AppLayout/>, errorElement: <Error />,
        children: [
            {path: "/", element: <Body />},
            {path: "/about", element: <About />},
            {path: "/contact", element: <Suspense fallback={<h1>Loading</h1>}><Contact /></Suspense>},
            {path: "/restaurants/:resId", element: <RestaurantMenu />}
        ]
    }
])
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<RouterProvider router={appRouter}/>);