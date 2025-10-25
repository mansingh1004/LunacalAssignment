// import { useParams } from "react-router-dom";
// import { useState, useEffect } from "react";
// import BackEndUrl from "../config/BackEndUrl";
// import axios from "axios";

// const ImgDisplay=()=>{

//     const { id } = useParams();
  
//     const [imglist, setimgList] = useState([]);
//     const [DefaultImage, SetDefaultImage] = useState("");

//     console.log(imglist);

//     const loadData = async () => {
//         let api = `${BackEndUrl}/images/imgdisplay/?id=${id}`;
//         try {
//             const response = await axios.get(api);
//             console.log(response);
//             // setMydata(response.data);
//             setimgList(response.data.images);
//             SetDefaultImage(response.data.defaultImage);
           
//         } catch (error) {
//             console.log(error);
//         }
//     }

//     useEffect(() => {
//         loadData();
//     }, [])

       
// const ans = imglist.map((key) => {
//         return (
//             <>
//                 <img src={key} width="50" height="50" style={{border:"5px solid lightblue", margin:"5px"}}
//                 onMouseOver={()=>{SetDefaultImage(key)}} />
//                 <br/>
//             </>
//         )
//     })





//     return(
//         <>
         
//                 <div id="prodisplay">
//                 <div style={{display:"flex"}}>
//                     <div>
//                         {ans}

//                     </div>
//                     <div>
//                         <img src={DefaultImage}  />
//                     </div>
//                 </div>
//                 </div>
//         </>
//     )
// }


// export default ImgDisplay;








//====================================================
import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import BackEndUrl from "../config/BackEndUrl";

const ImgDisplay = () => {
  const { id } = useParams();
  const [imgList, setImgList] = useState([]);
  const [defaultImage, setDefaultImage] = useState("");
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);
    try {
      const api = `${BackEndUrl}/images/imgdisplay?_id=${id}`;
      const response = await axios.get(api);
      console.log("API Response:", response.data);

      setImgList(response.data.images || []);
      setDefaultImage(
        response.data.defaultImage || response.data.images?.[0] || ""
      );
    } catch (error) {
      console.error("Error fetching images:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [id]);

  if (loading) return <p>Loading images...</p>;

  return (
    <div id="prodisplay" style={{ display: "flex", gap: "20px" }}>
      {/* Thumbnails */}
      <div>
        {imgList.map((img, index) => (
          <img
            key={index}
            src={img}
            width="70"
            height="70"
            style={{
              border: "3px solid lightblue",
              margin: "5px",
              cursor: "pointer",
            }}
            onMouseOver={() => setDefaultImage(img)}
            alt={`thumb-${index}`}
          />
        ))}
      </div>

      {/* Main image */}
      <div>
        {defaultImage ? (
          <img
            src={defaultImage}
            alt="Main Display"
            width="400"
            height="400"
            style={{
              border: "4px solid gray",
              borderRadius: "10px",
            }}
          />
        ) : (
          <p> Clear</p>
        )}
      </div>
    </div>
  );
};

export default ImgDisplay;












