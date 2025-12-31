


import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const MyPurchases = () => {


    const { purchases } = useSelector(state => state.purchases)
    const { packages } = useSelector(state => state.packages)
    const lastPurchase = purchases[purchases.length - 1];
    const { user } = useSelector(state => state.users)

    const navigate = useNavigate()

    const buyPackage = (packageId) => {
        navigate('/payment', { state: { pay: packages.find(p => p.id === lastPurchase.packageId)?.price, packageId} })

    }
    return (
        <>
            {
                purchases &&
                purchases.map(p =>
                    <ul key={p.id}>
                        <li>{p.buyDate}</li>
                        <li>ימים{packages.find(pro => pro.id === p.packageId)?.toTime}</li>
                        <li>מחיר: {packages.find(pro => pro.id === p.packageId)?.price}</li>
                        <li>רכישה בוצעה על ידי: {user.name}</li>
                        <li>{packages.find(p => p.id === lastPurchase.packageId)?.description}</li>
                        <li><button onClick={(p)=>buyPackage(p.packageId)}>לרכישה חוזרת</button></li>
                    </ul>

                )}

        </>
    )

}
export default MyPurchases