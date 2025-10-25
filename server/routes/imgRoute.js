const express=require("express")
const imgController=require("../controllers/imgControllers")
const route=express.Router();

route.post("/imgsave",imgController.ImageSave);
route.get("/imgdisplay",imgController.ImgDisplay)



module.exports=route;