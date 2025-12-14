import { Outlet } from "react-router-dom";
import Footer from "./Footer";
import Header from "./Header";
function Department() {
    return(
        <>
        <Header/>
        <div style={{ marginTop: "40px" }}>
            <p>Department</p>
        <Outlet/>
        </div>
        <Footer/>
        </>
    )
}
export default Department;
