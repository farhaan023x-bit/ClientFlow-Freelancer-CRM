import { useState } from "react";
import { getAllClients, updateClient } from "../services/clientService";
import { Navigate } from "react-router-dom";

function EditClient(){
    const {id}=useParams();
    const [formData,setFormData]=useState({
        name:"",
        email:"",
        phone:"",
        company:""
    });

    const [loading,setLoading]=useState(true);
    const [error,setError]=useState("");

    const fetchClient=async ()=>{
        try{
            const response=await getAllClients();
            const clients=Array.isArray(response)?response:response.clients;

            const client=clients.find((item)=>item._id);

            if(client){
                setFormData({
                    name:client.name || "",
                    email:client.email || "",
                    phone:client.phone || "",
                    company:client.company || ""
                });
            }
            else{
                setError("Client not found");
            }


        }
        catch(error){
            console.log(error);
            setError("Client not found!")
        }
        finally{
            setLoading(false);
        }
    }


const handleSubmit=async (e)=>{
    e.preventDefault();
    try{
        await updateClient(id,formData);
        alert("Client updated successfully");
        Navigate("/clients");

    }
    catch(error){
        setError(error.resonse?.data?.message || "Failed to update client")
    }
}

    if(loading){
        return <h2>Loading client...</h2>;
    }
    if(error){
        return <p>{error}</p>
    }

    return(
        <div>
            <h1>Edit client</h1>
            <form onSubmit={handleSubmit}>
                <input type="text"
                        placeholder="Name"
                        value={formData.name}
                        onChange={(e)=>setFormData({...formData,name:e.target.value})}
                />
                <input type="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={(e)=>setFormData({...formData,name:e.target.value})}
                />
                <input type="text"
                        placeholder="Phone"
                        value={formData.phone}
                        onChange={(e)=>setFormData({...formData,name:e.target.value})}
                />
                <input type="text"
                        placeholder="company"
                        value={formData.company}
                        onChange={(e)=>setFormData({...formData,name:e.target.value})}
                />

                <button type="submit">Update Client</button>

                
            </form>
        </div>

    )
}

export default EditClient;