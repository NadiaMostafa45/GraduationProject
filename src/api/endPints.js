import axios from "axios";


//Login
export const loginApi = async (loginData) => {
  try {
    const response = await axios.post(`/api/Auth/login`, loginData);
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : { message: "Server Error" };
  }
};
//Register
export const registerApi = async (formData) => {
  try {
    const response = await axios.post(`/api/Auth/register`, formData, {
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
export const DescoverApi = async () => {
  try {
    const response = await axios.get(`/api/HomePage/GetPlaces`);
    console.log("Full API Response:", response); 
    return response.data;
  } catch (error) {
    console.error("API Fetch Error:", error);
    throw error.response ? error.response.data : { message: error.message };
  }
};
//TourGuide

export const TourGuideApi = async () => {
  try {
    const response = await axios.get(`/api/GetTourGuides/GetAllTourGuides`);
    console.log("Full API Response:", response); 
    return response.data;
  } catch (error) {
    console.error("API Fetch Error:", error);
    throw error.response ? error.response.data : { message: error.message };
  }
};



