import API from "./api";

const getRecentProject=async ()=>{
    const response=await API.get("/dashboard/recentProject");
    return response.data;
};

const getAllProject=async ()=>{
    const response=await API.get("/project/getAllProject")
    return response.data;
};

const createProject=async (projectData)=>{
    const response=await API.post("/project/createProject",projectData);
    return response.data;
};

const getSingleProject=async (id)=>{
    const response=await API.get(`/project/getSingleProject/${id}`);
    return response.data;
};

const updateProject=async (id,projectData)=>{
    const response=await API.put(`/project/updateProject/${id}`,projectData);
    return response.data;
};

const deleteProject=async (id)=>{
    const response=await API.delete(`/project/deleteProject/${id}`);
    return response.data;
};


export {getRecentProject,getAllProject,createProject,getSingleProject,updateProject,deleteProject};