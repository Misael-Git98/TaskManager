import axios from "./axios";

export const registerRequest = (user) => axios.post(`/register`, user);

export const loginRequest = (user) => axios.post(`/login`, user);

export const verifyTokenRequest = () => axios.get("/verify");

export const getAllUsersRequest = () => axios.get("/users");

export const deleteUserRequest = (id) => axios.delete(`/user/${id}`);
