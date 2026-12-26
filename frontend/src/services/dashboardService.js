import API from "./api";

const getDashboardStats=async ()=>{
    const response=await API.get("/dashboard/stats");
    return response.data
};

const getUpcomingDeadlines=async ()=>{
    const response=await API.get("/dashboard/getUpcomingDeadlines");
    return response.data;
};

export {getDashboardStats,getUpcomingDeadlines};