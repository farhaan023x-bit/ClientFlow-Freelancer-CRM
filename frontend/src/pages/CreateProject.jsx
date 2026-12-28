import { useState } from "react";
import { getAllClients } from "../services/clientService";
import { createProject } from "../services/projectService";

function CreateProject(){
    const [formData,setFormData]=useState({
        title:"",
        description:"",
        status:"",
        deadline:"",
        client:""
    });

    const [clients,setClients]=useState([]);
    const [loadingClients,setLoadingClients]=useState(true);
    const [error,setError]=useState("");

    useEffect(()=>{
        const fetchClients=async ()=>{
            try{
                const data=await getAllClients();
                console.log("Clients:",data);

                setClients(clients.data);

            }
            catch(error){
                console.log("Error fetching Clients",error);
            }
            finally{
                setLoadingClients(false);
            }
        };
        fetchClients();
    },[]);

    const validForm=()=>{
        if(!formData.title.trim()){
            setError("Project title is required.");
            return false;
        }
        if(!formData.description.trim()){
            setError("Project description is required.");
            return false;
        }

        if(!formData.deadline){
            setError("Please select a deadline.");
            return false;
        }
        if(!formData.client){
            setError("Please select a client.");
            return false;
        }

        setError("");
        return true;
    }

    const handleSubmit=(e)=>{
        e.preventDefault();

        const isValid=validForm();

        if(!isValid){
            return
        }
        
        try{

        }
        catch(error){
            console.log("Error creating projects:",error);
            alert(error.response?.data?.message || "Failed to create project.");
        }
    }


    
    return(
        <div>
            <h1>Create New Project</h1>
            {error && <p style={{color:"red"}}>{error}</p>}
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Project Title</label>
                    <input 
                        type="text" 
                        placeholder="Enter project title" 
                        value={formData.title}
                        onChange={(e)=>setFormData({...formData,title:e.target.value})}
                    />
                </div>

                <div>
                    <label>Project Description</label>
                    <textarea
                        placeholder="Enter Project Description"
                        value={formData.description}
                        onChange={(e)=>setFormData({...formData,description:e.target.value})} 
                    />
                </div>

                <div>
                    <label>Status</label>
                    <select 
                        value={formData.status}
                        onChange={(e)=>setFormData({...formData,status:e.target.value})}
                    >
                        <option value="pending">Pending</option>
                        <option value="inProgress">In Progress</option>
                        <option value="completed">Completed</option>
                    </select>
                </div>

                <div>
                    <label>Deadline</label>
                    <input 
                        type="date"
                        value={formData.deadline}
                        onChange={(e)=>setFormData({...formData,deadline:e.target.value})}
                     />
                </div>

                <div>
                    <label>Select Client</label>
                    {loadingClients?(<p>Loading Clients...</p>):(
                        <select
                            value={formData.client}
                            onChange={(e)=>setFormData({...formData,client:e.target.value})}
                        >
                            <option value="">Select a client</option>
                            {clients.map((client)=>(
                                <option key={client._id} value={client._id}>{client.name}</option>
                            ))}

                        </select>
                    )}
                </div>

                <button type="submit">Create Project</button>
            </form>
        </div>
    )
}

export default CreateProject;