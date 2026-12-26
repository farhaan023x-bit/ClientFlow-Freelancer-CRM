import { useState,useEffect, useEffectEvent } from "react";
import { getDashboardStats } from "../services/dashboardService";
import { getRecentProject } from "../services/projectService";
import { getUpcomingDeadlines } from "../services/dashboardService";

function Dashboard(){
    const [stats,setStats]=useState(null);
    const [projects,setProjects]=useState([]);
    const [deadlines,setDeadlines]=useState([]);
    const [loadingProjects,setLoadingprojects]=useState(true);
    const [loadingDeadlines,setLoadingdeadlines]=useState(true);

    useEffect(()=>{
        const fetchStats=async ()=>{
            const data=await getDashboardStats();
            console.log("dashboard API Response:",data);
            setStats(data.stats);
        }

        fetchStats();
    },[]);

    useEffect(()=>{
        const fetchRecentProject=async ()=>{
            try{
                const data=await getRecentProject();
                console.log("Recent Projects:",data);
                setProjects(projects.data);


            }
            catch(error){
                console.log("Error Fetching Recent Projects:",error);
            }
            finally{
                setLoadingprojects(false);
            }
            fetchRecentProject();
        }
    },[]);

    useEffect(()=>{
        const upComingDeadlines=async ()=>{
            try{
                const data=await getUpcomingDeadlines();
                console.log("Upcoming Deadlines:",data);
                setDeadlines(deadlines.data);

            }
            catch(error){
                console.log("Error fetching upcoming deadlines:",error);
            }
            finally{
                setLoadingdeadlines(false);
            }
            upComingDeadlines();
        }
    },[]);

    return(
        <>
            <h1>DASHBOARD</h1>
            {stats && (
                <>
                  <p>Total Projects:{stats.totalProjects}</p>
                  <p>Pending:{stats.pending}</p>
                  <p>InProgress:{stats.inProgress}</p>
                  <p>Completed:{stats.completed}</p>
                </>
            )}

            <h1>RECENT PROJECTS</h1>
            {loadingProjects?(<p>Loading Projects...</p>): projects.length===0?(<p>No Recent projects found.</p>):(
                projects.map((project)=>(
                    <div key={project._id}>
                        <h3>{project.title}</h3>
                        <p>{project.description}</p>
                        <p>Status:{project.status}</p>
                        <p>Deadline:{project.deadline}</p>
                        <p>Client:{project.client?.name || "No client assigned"}</p>
                    </div>
                    
                ))
            )}

            <h1>UPCOMING DEADLINES</h1>
            {loadingDeadlines?(<p>Loading Deadlines...</p>): deadlines.length===0?(<p>No Upcoming Deadlines</p>):(
                deadlines.map((deadline)=>(
                    <div key={deadline._id}>
                        <h3>{deadline.title}</h3>
                        <p>Deadlines:{new Date(deadline.deadline).toLocaleDateString()}</p>
                        <p>Status:{deadline.status}</p>
                        <p>Client:{deadline.client?.name || "No client assigned"}</p>
                    </div>
                ))


            )}

        </>
    )

}

export default Dashboard;