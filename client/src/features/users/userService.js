import axios from "axios";

const BASE_URL = "https://localhost:7097/api/User";

export const login = ({email,password}) => {
  return axios.post(`${BASE_URL}/validate`,{email,password});

};

export const register = (userData) => {
  return axios.post(`${BASE_URL}/add`, userData);
};
export const loginByEmail=(email)=>{
  return axios.get(`${BASE_URL}/getByEmail/${email}`)
}
