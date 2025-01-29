import axios from "axios";

const BASE_URL = "http://localhost:7138/api";
//Login
export const loginApi = async (loginData) => {
  try {
    const response = await axios.post(`${BASE_URL}/Authentication/Login`, loginData);
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : { message: "Server Error" };
  }
};
//Register
export const registerApi = async (formData) => {
  try {
    const response = await axios.post(`${BASE_URL}/Authentication/Register`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return {
      data: response.data,
      message: response.data.message || "Registration successful!",
    };
  } catch (error) {

    throw {
      data: error.response?.data,
      message: error.response?.data?.message || "Registration Failed",
    };
  }
};

//Home Discover 
export const DescoverApi=async()=>
{
  try{

    const response =await axios.get(`${BASE_URL}/HomePage/GetPlaces`)
    console.log("this is response",response);
    return response.data;
     
  }
  catch(error){
    throw error.response ? error.response.data : { message:error.response.data };

  }

};
