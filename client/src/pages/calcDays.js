    export const calculateDays = (startDate,ammountDays) => {
        if (!startDate || !ammountDays) return 0;        
        const start =new Date(startDate);
        const end = new Date();
        const diffTime = Math.abs(end - start);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))-1;
        const remainingDays = ammountDays - diffDays;
        if (remainingDays < 0) {
            return 0;
        }
        return remainingDays;
    };