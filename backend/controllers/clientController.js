import Client from "../models/client.model.js";

const createClient=async (req,res)=>{
    try{
        const {name,email,phone,company,status,notes}=req.body;
    if(!name){
        return res.status(400).json({
            success:false,
            message:"Name is required!"
        });
    }


    const newClient=await Client.create({
        name:name,
        email:email,
        phone:phone,
        company:company,
        status:status,
        notes:notes,
        user:req.user
    })

    return res.status(201).json({
        success:true,
        message:"Client created successfully",
        client:newClient
    })

    }
    catch(error){
        return res.status(500).json({
            success:false,
            message:"Something went wrong",
            error:error.message
        })
    }
    
}





const getClient=async (req,res)=>{
    try{
        const userId=req.user;
        
        if(!userId){
           return res.status(403).json({
                status:false,
                message:"Not Authorized!"
            })
        }

        const allClients=await Client.find({user:userId});

        if(allClients.length===0){
            return res.status(200).json({
                success:true,
                message:"No Clients Found!",
                clients:[]
            })
        }

        return res.status(200).json({
            success:true,
            message:"Clients fetched successfully",
            clients:allClients
        })

    }
    catch(error){
        return res.status(500).json({
            success:false,
            message:"Something went wrong",
            error:error.message
        })
    }
}


const updateClient=async (req,res)=>{
    try{
        const {id}=req.params;
        const userId=req.user;

        const {name,email,phone,company,status,notes}=req.body;

        const updatedClients=await Client.findOneAndUpdate({
            _id:id,
            user:userId},
        {
            name,
            email,
            phone,
            company,
            status,
            notes
        },
    {
        new:true,
        runValidators:true
    })

    if(!updatedClients){
        return res.status(404).json({
            success:false,
            message:"Client not found"
        });
    }
    return res.status(200).json({
        success:true,
        message:"Client updated successfully",
        client:updatedClients
    });

    }
    catch(error){
        return res.status(500).json({
            success:false,
            message:"Something went wrong",
            error:error.message
        })
    }
}


const deleteClient=async (req,res)=>{
    try{
        const {id}=req.params;
        const userId=req.user;


        const deletedClient=await Client.findOneAndDelete({_id:id,user:userId});

        if(!deletedClient){
            return res.status(404).json({
                success:false,
                message:"Unable to delete client!"
            })
        }
        return res.status(200).json({
            success:true,
            message:"Client deleted successfully",
            client:deletedClient
        });

    }
    catch(error){
        return res.status(500).json({
            success:false,
            message:"Something went wrong",
            error:error.message
        })
    }
}




export {createClient,getClient,updateClient,deleteClient};


