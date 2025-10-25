import { Outlet } from "react-router-dom";
import Header from "./Header";
import MultipleImageUpload from "./pages/MultipleImageUpload";
import ImgDisplay from "./pages/ImgDisplay";

const Layout=()=>{
    
    return(
        <>
        <Header/>
        
        
        <Outlet/>
        <MultipleImageUpload/>

        <ImgDisplay/>
        </>
    )
}

export default Layout;