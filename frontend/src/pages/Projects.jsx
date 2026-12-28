import { useEffect, useState } from "react";
import { getAllProject } from "../services/projectService";
import { deleteProject } from "../services/projectService";

function Projects(){
    const [projects,setProjects]=useState([]);
    const [loading,setLoading]=useState(true);
    const [error,setError]=useState("");
    const [filter,setFilter]=useState("All");
    const [search,setSearch]=useState("");
    const [sortOrder,setSortOrder]=useState("asc");

    useEffect(()=>{
        const fetchProjects=async ()=>{
            try{
                const data=await getAllProject();
                console.log("All Projects:",data);
                setProjects(projects.data);
            }
            catch(error){
                console.log("Error fetching projects:",error);
                setError("Failed to fetch projects");
            }
            finally{
                setLoading(false);
            }
            fetchProjects();
        }
    },[]);

    if(loading){
        return <h2>Loading Projects...</h2>;
    }
    if(error){
        return <p>{error}</p>;
    }

    const filteredProjects=projects.filter((project)=>{
        const matchesStatus=filter==="totalProjects" || project.status===filter;
        const matchesSearch=project.title.toLowerCase().includes(search.toLowerCase());

        return matchesStatus && matchesSearch;
    }).sort((a,b)=>{
        const dateA=new Date(a.deadline);
        const dateB=new Date(b.deadline);

        return sortOrder==="asc"?dateA-dateB:dateB-dateA;
    })

    const handleDelete=async (id)=>{
        const confirmDelete=window.confirm("Are you sure you want to delete this project?");

        if(!confirmDelete) return;

        try{
            await deleteProject(id);
            setProjects((prevProjects)=>prevProjects.filter((project)=>project._id!==id));
            alert("Project deleted successfully!");

        }
        catch(error){
            console.log("Error deleting project:",error);
            alert(error.response?.data?.message || "Failed to delete project.");
        }

    }

    return(
        <>
            <h1>All Projects</h1>
            <input type="text" placeholder="Search Projects..." value={search} onChange={(e)=>setSearch(e.target.value)} />

            <select value={sortOrder} onChange={(e)=>setSortOrder(e.target.value)}>
                <option value="asc">Earliest Deadline</option>
                <option value="desc">Latest Deadline</option>
            </select>

            <button onClick={()=>setFilter("totalProjects")}>All</button><br></br>
            <button onClick={()=>setFilter("pending")}>Pending</button><br />
            <button onClick={()=>setFilter("inProgress")}>In Progress</button><br />
            <button onClick={()=>setFilter("completed")}>Completed</button>
            {filteredProjects.length===0?(<p>No Projects found for this filter.</p>):(
                filteredProjects.map((project)=>(
                    <div key={project._id}>
                        <h3>{project.title}</h3>
                        <p>{project.description}</p>
                        <p>Status:{project.status}</p>
                        <p>
                            Deadline:{" "}
                            {new Date(project.deadline).toLocaleDateString()}
                        </p>
                        <p>
                            Client:{project.client?.name || "No Client assigned"}
                        </p>
                        <Link to={`/project/updateProject/$id}`}><button>Edit</button></Link>
                        <button onClick={()=>handleDelete(project._id)}>Delete</button>
                    </div>
                ))
            )}
        </>
    )
}

export default Projects;