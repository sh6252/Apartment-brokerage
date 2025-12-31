import { Link, Outlet } from "react-router-dom"
import { useSelector } from 'react-redux';
import { useDispatch } from "react-redux";
import { logout } from "../features/users/userSlice";
import { useEffect } from "react"
import { myHistory } from "../features/purchases/purchaseSlice"
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import Logo from "../assets/logo.png";
import "./NavBar.css";
import { calculateDays } from "../pages/calcDays"
import { allPackages } from "../features/packages/packageSlice";

const NavBar = () => {

    const { user } = useSelector(state => state.users)
    const { purchases } = useSelector(state => state.purchases)
    const { packages } = useSelector(state => state.packages)
    const dispatch = useDispatch()
    useEffect(()=>{
             dispatch(allPackages())
         },[])

    useEffect(() => {
        if (user){
        dispatch(myHistory(user?.id))
        }
   
    }, [user])
const CalcDays=()=>{
             const lastPurchase = purchases[purchases.length - 1];
            const ammountDays = packages.find(p => p.id === lastPurchase.packageId)?.toTime || 0;
            const days = calculateDays(purchases?.length > 0 ? purchases[purchases.length - 1].buyDate : null, ammountDays)
            
                return days        
}
    return (
        <>
            <div className="navbar">
                <div className="navbar-logo"><img src={Logo} alt="logo" className="logo" /></div>
                {user && <div>
                    {user.status == 0 && <div className="navbar-links">

                        <Link to="/productForm" className="navbar-link">לפרסום דירה</Link>
                        <Link to="/products" className="navbar-link">לדירות שלך</Link>
                        <Link className="navbar-link" onClick={() => {
                            dispatch(logout())
                        }}>התנתקות</Link>
                        <Link className="navbar-link" to="#" onClick={e => e.preventDefault()}>{user.name}<AccountCircleIcon /></Link>

                    </div>
                    }
                    {user.status == 1 && <div className="navbar-links">
                        {purchases&&
                        purchases.length > 0 && 
                        <Link className="navbar-link" to="#" onClick={e => e.preventDefault()}>ימים {CalcDays()} נשארו עוד</Link>}
                        <Link to="/history" className="navbar-link">הסטורית רכישות</Link>
                        <Link to="/packages" className="navbar-link">חבילות לרכישה</Link>
{                        CalcDays()>0&&<Link to="/products" className="navbar-link">למאגר הדירות</Link>
}                        <Link className="navbar-link" onClick={() => {
                            dispatch(logout())
                        }}>התנתקות</Link>
                        <Link className="navbar-link" to="#" onClick={e => e.preventDefault()}>{user.name}<AccountCircleIcon /></Link>

                    </div>
                    }

                </div>
                }
                {!user && <div>
                    <Link to="/" className="navbar-link">  התחברות</Link>
                    <Link to="/SignUp" className="navbar-link">  הרשמה</Link>
                </div>}
            </div>
            <Outlet />
        </>
    )
}
export default NavBar