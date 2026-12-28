import { useState } from "react";
import { getSingleProject,updateProject} from "../services/projectService";


function EditProject(){
    const {id}=useParams();
    const [formData,setFormData]=useState({
        title:"",
        description:"",
        status:"Pending",
        deadline:"",
        client:""
    });

    const [loading,setLoading]=useState(true);
    const [error,setError]=useState("");

    useEffect(()=>{
        const fetchProject=async ()=>{
            try{
                const data=await getSingleProject(id);
                const project=project.data;

                setFormData({
                    title:project.title,
                    description:project.description,
                    status:project.status,
                    deadline:project.deadline?project.deadline.split("T")[0]:"",
                    client:project.client?._id || project.client
                });

            }
            catch(error){
                console.log("Error fetching Project:",error);
                setError("Failed to fetch project.");
            }
            finally{
                setLoading(false);
            }
        };

        const handleSubmit=async (e)=>{
            e.preventDefault();

            try{
                const data=await updateProject(id,formData);
                console.log("Project Updated:",data);
                alert("Project updated successfully!");

            }
            catch(error){
                console.log("Error updating projects:",error);
                alert(error.response?.data?.message || "Failed to update project.")
            }
        }




        fetchProject();
    },[id]);

    if(loading){
        return <p>Loading projects...</p>;
    }
    if(error){
        return <p>{error}</p>
    }

    return(
        <div>
            <h1>Edit Project</h1>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Project Title</label>
                    <input 
                        type="text"
                        value={formData.title}
                        onChange={(e)=>{setFormData({...formData,title:e.target.value})}}
                    
                    />
                </div>

                <div>
                    <label>Description</label>
                    <textarea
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
                        onChange={(e)=>{
                            setFormData({...formData,deadline:e.target.value})
                        }} 
                    />
                </div>
                <button type="submit">Update Project</button>
            </form>
        </div>
    );
}

export default EditProject;