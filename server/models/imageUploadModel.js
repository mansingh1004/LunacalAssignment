// const mongoose=require("mongoose")
// const { image } = require("../cloudinary")

// const ImageSchema=new mongoose.Schema({

//     image:[String]
// })


// module.exports= mongoose.model("image",ImageSchema)




const mongoose = require("mongoose");

const ImageSchema = new mongoose.Schema({
  images: [String],        // renamed from "image"
  defaultImage: String,    // new field
});

module.exports = mongoose.model("image", ImageSchema);
