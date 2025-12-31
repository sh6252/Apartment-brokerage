import PackageCard from './PackageCard';
import './Packages.css';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { allPackages } from './packageSlice';
import { useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';

const Packages = () => {
   
    const {packages} = useSelector(state => state.packages)
    const dispatch = useDispatch();
    const {state}=useLocation()
    useEffect(() => {
        dispatch(allPackages())
    }, [])

    return (
        <>
        {state?.massage&&<h1>{state.massage}</h1>}
            <h3>Packages List</h3>
            <div className="packages-container">
                {
                    packages &&
                    packages.map((pkg) => (
                        <PackageCard id={pkg.id} toTime={pkg.toTime} price={pkg.price} description={pkg.description} />
                    ))}
            </div>
        </>
    );
};

export default Packages;