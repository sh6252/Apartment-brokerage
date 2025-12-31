import axios from "axios"

const BASE_URL="https://localhost:7097/api/Purchase"

export const fetchPurchase=(userId)=>axios.get(`${BASE_URL}/getByUser/${userId}`);

export const addPurchase=(purchase)=>axios.post(`${BASE_URL}/add`,purchase)