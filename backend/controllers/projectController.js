import Project from "../models/projectModel.js";
import Client from "../models/client.model.js";

const createProject=async (req,res)=>{
    try{
        const {title,description,status,deadline,client}=req.body;

        if(!title){
            return res.status(400).json({
                message:"Project title is required"
            });
        }

        if(!client){
            return res.status(400).json({
                message:"Client is required"
            });
        }

        const existingClient=await Client.findOne({
            _id:client,
            user:req.user
        });

        if(!existingClient){
            return res.status(404).json({
                message:"Client not found"
            });
        }

        const project=await Project.create({
            title,
            description,
            status:status || "Pending",
            deadline:deadline || undefined,
            client,
            user:req.user
        });

        return res.status(201).json({
            message:"Project created successfully",
            project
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



const getAllProject=async (req,res)=>{
    try{
        const projects=await Project.find({user:req.user}).populate("client","name email company");

        return res.status(200).json({
            message:"Projects fetched successfully",
            projects
        });

    }
    catch(error){
        return res.status(500).json({
            message:error.message
        });
    }
}



const getSingleProject=async (req,res)=>{
    try{
        const project=await Project.findOne({
            _id:req.params.id,
            user:req.user
        }).populate("client","name email company");

        if(!project){
            return res.status(404).json({
                message:"Project not found"
            });
        }

        return res.status(200).json({
            message:"Project Fetched successfully",
            project
        })



    }
    catch(error){
        return res.status(500).json({
            message:error.message
        });
    }
    
}


const updateProject=async (req,res)=>{
    try{
        const {title,description,status,deadline}=req.body;
        const updatedProject=await Project.findOneAndUpdate({
            _id:req.params.id,
            user:req.user
        },{
            $set:{
                title,description,status,deadline

            }
        },
        {
            new:true,
            runValidators:true

        }).populate("client","name email company");

        if(!updatedProject){
            return res.status(404).json({
                message:"Unable to Update the Project"
            })
        }

        return res.status(200).json({
            message:"Project updated successfully",
            updatedProject
        })

    }
    catch(error){
        return res.status(500).json({
            message:error.message
        })

    }
}

const deleteProject=async (req,res)=>{
    try{
        const deletedProject=await Project.findOneAndDelete({
            _id:req.params.id,
            user:req.user
        })

        if(!deletedProject){
            return res.status(404).json({
                message:"Unable to delete project!"
            })
        }

        return res.status(200).json({
            message:"Project deleted successfully"
        })

    }
    catch(error){
        return res.status(500).json({
            message:error.message
        })
    }
}

export {createProject,getAllProject,getSingleProject,updateProject,deleteProject};