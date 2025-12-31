import { createBrowserRouter } from 'react-router-dom'
import SignIn from '../components/SignIn'
import SignUp from '../components/SignUp'
import Packages from '../features/packages/packageList'
import MyPurchases from '../features/purchases/purchaseList'
import ProductList from '../features/products/productList'
import CreditCardForm from '../components/CreditCard'
import MenuAppBar from '../components/NavBar'
import MyForm from '../features/products/productForm'
import { ProtectedRoute } from '../components/ProtectedRoute'


export const routes = createBrowserRouter([
    {
        path:"/",
        element:<MenuAppBar/>,children:[
    
    {
        path: "",
        element: <SignIn />
    },
    {
        path: "SignUp",
        element: <SignUp />
    },
    {
        path: "packages",
        element: <ProtectedRoute><Packages/></ProtectedRoute>,
       
    },{
        path:'history',
        element:<ProtectedRoute><MyPurchases/></ProtectedRoute>
    },
    {
        path:"products",
        element:<ProtectedRoute><ProductList/></ProtectedRoute>
    },
    {
        path:"payment",
        element:<ProtectedRoute><CreditCardForm/></ProtectedRoute>
    },
    {
        path:"productForm",
        element:<MyForm/>
    },
    
    
]
    }
])