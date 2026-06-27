const { Color } = require("../../modal/colorModal")

const viewColorWebsite=async(req,res)=>{
    try{
        data= await Color.find({status:true})
        res.status(200).json({message:"coloured view succeddfully" , data})
    }
    catch(error){
        console.error(error)
        res.status(500).json({message:"internal server error"})        
    }
}



module.exports =  viewColorWebsite

