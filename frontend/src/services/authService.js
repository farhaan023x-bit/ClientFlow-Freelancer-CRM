import API from "./api"

const registerUser=async (userData)=>{
    const response=await API.post("/auth/register",userData);
    return response.data;
};

const loginUser=async (credentials)=>{
    const response=await API.post("/auth/login",credentials);
    return response.data;
}

const getMe=async ()=>{
    const response=await API.get("/auth/me");
    return response.data;
}

const logout=async ()=>{
    const response=await API.get("/auth/logout");
    return response.data;
}

export {registerUser,loginUser,getMe,logout};