
import './PackageCard.css';
import { useNavigate } from 'react-router-dom';


const PackageCard = ({id, toTime,price,description }) => {

    const navigate=useNavigate()
    

    const buyPackage=()=>{
           navigate('/payment',{state:{pay:price,packageId:id}})

    }
    return (
        <div className="package-card">
            <div className="package-content">
                <h4>to {toTime} days</h4>
                 <h3>cost: {price} shekels</h3>
                 <p>{description}</p>
            </div>
            <button className="package-button" onClick={buyPackage}>לרכישה</button>
        </div>
    );
};

export default PackageCard;
