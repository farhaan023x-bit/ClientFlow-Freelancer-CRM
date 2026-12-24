import { useState,useEffect } from "react";
import { getDashboardStats } from "../services/dashboardService";

function Dashboard(){
    const [stats,setStats]=useState(null);

    useEffect(()=>{
        const fetchStats=async ()=>{
            const data=await getDashboardStats();
            console.log("dashboard API Response:",data);
            setStats(data.stats);
        }

        fetchStats();
    },[]);

    return(
        <div>
            <h1>DASHBOARD</h1>
            {stats && (
                <>
                  <p>Total Projects:{stats.totalProjects}</p>
                  <p>Pending:{stats.pending}</p>
                  <p>InProgress:{stats.inProgress}</p>
                  <p>Completed:{stats.completed}</p>
                </>
            )}
        </div>
    )

}

export default Dashboard;