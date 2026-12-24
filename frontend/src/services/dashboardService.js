import API from "./api";

const getDashboardStats=async ()=>{
    const response=await API.get("/dashboard/stats");
    return response.data
};

export {getDashboardStats};