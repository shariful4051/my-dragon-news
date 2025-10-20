import { createBrowserRouter } from "react-router";
import Homelayout from "../Homelayout/Homelayout";
import Home from "../main/Home";
import CategoriesNews from "../component/CategoriesNews";
import NewsCardDetails from "../component/NewsCardDetails";
import NewsDetails from "../component/NewsDetails";
import Login from "../component/Login";
import Register from "../component/Register";
import PrivateRout from "../AuthProvider/PrivateRout";
import Loding from "../component/Loding";

const router = createBrowserRouter([
    {
        path:'/',
        Component:Homelayout,
        children:[
            {
                index:true,
                Component:Home
            },
            {
                path:'/categories/:id',
                Component:CategoriesNews,
                loader:()=>fetch('../news.json'),
                hydrateFallbackElement:<Loding></Loding>
            }
        ]
    },
    {
        path:'/newsDetails/:id',
        element:<PrivateRout>
            <NewsDetails></NewsDetails>
        </PrivateRout>,
       
        loader:()=>fetch('../news.json'),
        hydrateFallbackElement:<Loding></Loding>


    },
    {
        path:'/login',
        Component:Login,
        
    },
    {
        path:'/register',
        Component:Register
    }
    
])
export default router;