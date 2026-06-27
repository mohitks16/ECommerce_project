const express = require("express")
const app = express()


const colorWebsiteRouter=express.Router()
const viewColorWebsite = require("../../controller/website/colorWebsite")

colorWebsiteRouter.get("/viewWebsiteColour" , viewColorWebsite )

module.exports=colorWebsiteRouter 
