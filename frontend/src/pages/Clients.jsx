import { Link } from "react-router-dom";
import { createClient,getAllClients,deleteClient} from "../services/clientService";
import { useState,useEffect } from "react";

function Clients(){
    const [clients,setClients]=useState("");
    const [loading,setLoading]=useState(true);
    const [error,setError]=useState("");
    const [showForm,setShowForm]=useState(false);
    const [clientData,setClientData]=useState({
        name:"",
        email:"",
        phone:"",
        company:""
    })

    const fetchClients=async ()=>{
        try{
            const data=await getAllClients();
            console.log("Client Fetched successfully:",data);
            setClients(clients.data);

        }
        catch(error){
            console.log(error);
            setError("Failed to fetch Clients");
        }
        finally{
            setLoading(false);
        }
    };

    const handleSubmit=async (e)=>{
        e.preventDefault();
        try{
            const data=await createClient(clientData);
            console.log("Client Created:",data);
            alert("Client created successfully!");

            setClientData({
                name:"",
                email:"",
                phoen:"",
                company:""
            })

            fetchClients();

        }
        catch(error){
            console.log("Error creating client:",error);
            alert(error.response?.data?.message || "Failed to create client.");
        }
    }

    const handleDelete=async (id)=>{
        const confirmDelete=window.confirm("Are you sure you want to delete this client?");

        if(!confirmDelete) return;
        try{
            await deleteClient(id);

            setClients((prev)=>prev.filter((client)=>client._id!==id));
            alert("Client deleted successfully!");

        }
        catch(error){
            setError("failed to delete client");
        }
    }


    useEffect(()=>{
        fetchClients();
    },[]);

    if(loading){
        return <h2>Loading clients...</h2>
    }
    if(error){
        return <h2>{error}</h2>
    }

    const addclient=async (clientData)=>{
        setClientData()

    }
    
    return(
        <div>
            <h1>Client Management</h1>
            <p>Manage all your clients in one place</p>

            <button onClick={()=>setShowForm(!showForm)}>{showForm?"Cancel":"+ ADD Client"}</button>

            {showForm && (
                <form onSubmit={handleSubmit}>
                    <label>Name</label>
                    <input type="text"
                           name="name"
                           value={clientData.name}
                           onChange={(e)=>setClientData({...clientData,name:e.target.value})}
                           required                    
                    />

                    <label>Email</label>
                    <input 
                        type="email"
                        name="email"
                        value={clientData.email}
                        onChange={(e)=>setClientData({...clientData,email:e.target.value})}
                        required    
                    />

                    <label>Phone</label>
                    <input type="text"
                            name="phone"
                            value={clientData.phone}
                            onChange={(e)=>setClientData({...clientData,phone:e.target.value})}                    
                   />

                   <label>company</label>
                   <input type="text"
                          name="company"
                          value={clientData.company}
                          onChange={(e)=>setClientData({...clientData,company:e.target.value})}  
                   />

                   <button type="submit">Save Client</button>
                </form>
            )}

            {clients.map((client)=>(
                <div key={client._id}>
                    <h3>{clients.name}</h3>
                    <p>Email:{client.email}</p>
                    <p>Phone:{client.phone}</p>
                    <p>Company:{client.company}</p>
                    <Link to={`/client/updateClient/${client._id}`}><button>Edit</button></Link>
                    <button onClick={()=>handleDelete(client._id)}>Delete</button>
                </div>
            ))}
        </div>
    )
}
export default Clients;