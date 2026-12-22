import api from "../lib/axios";
export const registerUser = async(userData) => {
    const { data } = await api.post("/authentication/Register", userData);
    return data;
};
export const loginUser = async(userData) => {
    const { data } = await api.post("/authentication/Login", userData);
    return data;
};
export const Showuser = async() => {
    const { data } = await api.get("/authentication/alluser");
    return data;
};