//research - custom hook
import { useState } from "react";

export const useCalcDays = (startDate,ammountDays=2) => {
    const [days, setDays] = useState(0);

    const calculateDays = () => {
        console.log(startDate,typeof startDate);
        console.log(ammountDays,typeof ammountDays);
        if (!startDate || !ammountDays) return 0;        
        const start =new Date(startDate);
        const end = new Date();
        
        console.log({ start, end }, "start and end dates");
        
        const diffTime = Math.abs(end - start);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        console.log(diffDays, "diffDays");
        console.log(ammountDays, "ammountDays");
        
        const remainingDays = ammountDays - diffDays;
        console.log(remainingDays, "remainingDays");
        
        if (remainingDays < 0) {
            setDays(0);
            return 0;
        }
        setDays(diffDays);
    };
 return { days, calculateDays };
}