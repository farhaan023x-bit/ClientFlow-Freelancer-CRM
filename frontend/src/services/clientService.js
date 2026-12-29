import API from "./api";

const getAllClients=async ()=>{
    const response=await API.get("/client/getClient");
    return response.data;
};

const createClient=async (clientData)=>{
    const response=await API.post("/client/createClient",clientData);
    return response.data;
}

const updateClient=async ({id},clientData)=>{
    const response=await API.put(`/client/updateClient/${id}`,clientData);
    return response.data;
}

const deleteClient=async ({id})=>{
    const response=await API.delete(`/client/deleteClient/${id}`);
    return response.data;
}

export {getAllClients,createClient,updateClient,deleteClient};