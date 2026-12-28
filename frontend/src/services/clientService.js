import API from "./api";

const getAllClients=async ()=>{
    const response=await API.get("/client/getClient");
    return response.data;
};

export {getAllClients};