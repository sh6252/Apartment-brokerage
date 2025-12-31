import axios from "axios"

const BASE_URL="https://localhost:7097/api/Package"

export const fetchPackages=()=>axios.get(BASE_URL);
export const purchasePackage=(PackageId,userId)=>
    axios.post(`https://localhost:7097/api/purchase/add`,{userId,PackageId})
