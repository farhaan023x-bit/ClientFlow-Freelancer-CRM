import API from "./api";

const getRecentProject=async ()=>{
    const response=await API.get("/dashboard/getRecentProject");
    return response.data;
};

const getAllProject=async ()=>{
    const response=await API.get("/dashboard/getAllProject")
    return response.data;
};

const createProject=async (projectData)=>{
    const response=await API.post("/dashboard/createProject",projectData);
    return response.data;
};

const getSingleProject=async (id)=>{
    const response=await API.get(`/dashboard/getSingleProject/${id}`);
    return response.data;
};

const updateProject=async (id,projectData)=>{
    const response=await API.put(`/dashboard/updateProject/${id}`,projectData);
    return response.data;
};

const deleteProject=async (id)=>{
    const response=await API.delete(`/dashboard/deleteProject/${id}`);
    return response.data;
};


export {getRecentProject,getAllProject,createProject,getSingleProject,updateProject,deleteProject};