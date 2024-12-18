import axios from "axios";

const BASE_URL = "http://localhost:10530/api/Authentication";
//Login
export const loginApi = async (loginData) => {
  try {
    const response = await axios.post(`${BASE_URL}/Login`, loginData);
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : { message: "Server Error" };
  }
};
//Register
export const registerApi = async (formData) => {
  try {
    const response = await axios.post(`${BASE_URL}/Register`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Registration Failed" };
  }
};
