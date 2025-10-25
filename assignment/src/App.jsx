import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./Layout"; 
import About from "./pages/About"; 
import Experience from "./pages/Experience";
import Recommended from "./pages/recommended";
import Header from "./Header"; 
import MultipleImageUpload from "./pages/MultipleImageUpload";
import ImgDisplay from "./pages/ImgDisplay";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
        <Route path="/about" element={<About />} />
        <Route path="/experience" element={<Experience/>}/>
        <Route path="recommended" element={<Recommended/>}/>
        <Route path="header" element={<Header />} />

      {/* <Route path="imgdisplay" element={<ImgDisplay/>}/> */}
<Route path="/imgdisplay/:id" element={<ImgDisplay />} />
        <Route path="multipleimageupload" element={<MultipleImageUpload/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
