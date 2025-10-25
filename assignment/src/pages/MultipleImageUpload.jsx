// import React, { useState } from "react";
// import Form from 'react-bootstrap/Form';
// import Button from 'react-bootstrap/Button';
// import axios from "axios"
// import BackEndUrl from "../config/BackEndUrl";


//  const MultipleImageUpload = () => {
  
//   const [selectedImage,setSelectedImage]=useState("")

//   const handleImage=(e)=>{
//   setSelectedImage(e.target.files);
//   console.log(selectedImage)
// }





// const handleSubmit= async(e)=>{
//   e.preventDefault();
//   const formData= new FormData();

  
//   for(let i=0;i<selectedImage.length;i++)
//   {
//     formData.append("selectedImage",selectedImage[i]);

//   }

//   let api=`${BackEndUrl}/images/imgsave`;
//   const response= await axios.post(api,formData);
//   console.log(response)

// }

//   return (
//     <>

//  <Form>
        

     

    

      
      
     

//        <Form.Group className="mb-3" controlId="formBasicEmail"   >
//         <Form.Label>Upload Image</Form.Label>
//         <Form.Control type="file"   onChange={handleImage} multiple  />
//       </Form.Group>
     
//       <Button variant="primary" type="submit"   onClick={handleSubmit} >
//         Submit
//       </Button>
//     </Form>


//     </>
//   )
// }
 

// export default MultipleImageUpload;






//====================================================






import React, { useState } from "react";


const MultipleImageUpload = () => {
  const [images, setImages] = useState([]);

  // Handle file selection
  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    const imageUrls = files.map((file) => URL.createObjectURL(file));
    setImages(imageUrls);
  };

  return (
    <div className="upload-container">
      <h2>Multiple Image Upload</h2>

      <input
        type="file"
        multiple
        accept="image/*"
        onChange={handleImageChange}
      />

      {images.length > 0 && (
        <div className="preview-container">
          {images.map((img, index) => (
            <div className="image-card" key={index}>
              <img src={img} alt={`preview-${index}`} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MultipleImageUpload;






