const imageUploadModel=require("../models/imageUploadModel")
const multer=require("multer");
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const cloudinary=require("../cloudinary")
// setup cloudinary storage for multer

const storage= new CloudinaryStorage({
    cloudinary:cloudinary,
    params:{
        folder:"manphotos",
         format: async (req, file) => 'jpg', // supports promises as well
        public_id: (req, file) => Date.now() + '-' + file.originalname,
    }


});

const upload = multer({ storage: storage }).array('selectedImage', 10); //image size

 
const ImageSave=(req,res)=>{

    
    upload(req, res, async (err) => {
        if (err) {
            return res.status(500).send("Error uploading files: " + err.message);
        }

        try {
           
            const imageUrls = req.files.map(file => file.path);
            const Product= await imageUploadModel.create({
               
                images:imageUrls,
                defaultImage:imageUrls[0]
            })
            
           res.status(200).send("Data saved successfully!");
        } catch (error) {
            res.status(500).send("Error saving data: " + error.message);
        }
    });
}


// const ImgDisplay=async(req, res)=>{
//     const {id} = req.query;
//     const image= await imageUploadModel.findById(id); 
//         // const image= await imageUploadModel.find(); 

//     res.status(200).send(image);
// }




const ImgDisplay = async (req, res) => {
  try {
    const { _id } = req.query; // ✅ must match frontend
    const image = await imageUploadModel.findById(_id);

    if (!image) {
      return res.status(404).json({ message: "Image not found" });
    }

    res.status(200).json({
      images: image.images, // array of Cloudinary URLs
      defaultImage: image.defaultImage || image.images[0],
    });
  } catch (error) {
    console.error("Error in ImgDisplay:", error);
    res.status(500).json({ message: "Server error" });
  }
};





module.exports={
    ImageSave,
    ImgDisplay

}