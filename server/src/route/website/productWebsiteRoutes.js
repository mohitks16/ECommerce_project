const express = require('express')
const {viewProductWebsite, categoryProductWebsite} = require('../../controller/website/productWebsiteController')


const app = express()
const productWebsiteRouter = express.Router()

productWebsiteRouter.get("/viewWebsiteProduct/:productSlug" , viewProductWebsite)
productWebsiteRouter.get("/slug/:categoryslug" , categoryProductWebsite)
// productWebsiteRouter.get("/slug/:categoryslug" ,viewProductWebsite.categoryProductWebsite )


module.exports = productWebsiteRouter