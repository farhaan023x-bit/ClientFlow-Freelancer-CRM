import Project from "../models/projectModel.js";

const getDashboardStats=async (req,res)=>{
    try{
        const stats=await Project.aggregate([
            {
                $match:{
                    user:req.user
                }
            },
            {
                $group:{
                    _id:null,
                    totalProjects:{
                        $sum:1
                    },
                    pending:{
                        $sum:{
                            $cond:[
                                {$eq:["$status","Pending"]},
                                1,
                                0
                            ]
                        }
                    },

                    inProgress:{
                        $sum:{
                            $cond:[
                                {$eq:["$status","In Progress"]},
                                1,
                                0
                            ]
                        }
                    },

                    completed:{
                        $sum:{
                            $cond:[
                                {$eq:["$status","Completed"]},
                                1,
                                0
                            ]
                        }
                    }
                }
            }
        ]);

        const result=stats[0] || {
            totalProjects:0,
            pending:0,
            inProgress:0,
            completed:0
        };

       return res.status(200).json({
            success:true,
            stats:result
        })

    }
    catch(error){
        return res.status(500).json({
            success:false,
            message:error.message
        });
    }
}



const getRecentProject=async (req,res)=>{
    try{
        const projects=await Project.find({
            user:req.user
        }).sort({createdAt:-1}).limit(5);

        return res.status(200).json({
            message:"Recent Projects feteched Successfully!",
            projects:projects
        })

    }
    catch(error){
        return res.status(500).json({
            message:error.message
        })
    }
}

const getUpcomingDeadlines=async (req,res)=>{
    try{
        const currentDate=new Date();
        const nextWeek=new Date();
        nextWeek.setDate(nextWeek.getDate()+7);

        const projects=await Project.find({user:req.user,
            deadline:{
                $gte:currentDate,
                $lte:nextWeek
            }
        }).sort({deadline:1});

        return res.status(200).json({
            success:true,
            projects
        })

    }
    catch(error){
        return res.status(500).json({
            message:error.message
        })
    }
}

export {getDashboardStats,getRecentProject,getUpcomingDeadlines};