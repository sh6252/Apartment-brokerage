import axios from "axios"

const BASE_URL="https://localhost:7097/api/Product"

export const fetchProducts=()=>axios.get(BASE_URL)
export const postProduct=(product)=> axios.post(`${BASE_URL}/add`,product)
export const fetchProductsByCity=(city)=>axios.get(`${BASE_URL}/getByCity/${city}`)
export const deleteProduct=(id)=>axios.delete(`${BASE_URL}/delete/${id}`)
export const editProduct=async (id,product)=>
    {
        const  res= await axios.put(`${BASE_URL}/update/${id}`,product)
        return res;
    }
export const fetchMyProducts=(id)=>axios.get(`${BASE_URL}/getByUserId/${id}`)