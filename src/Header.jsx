import Navigation from "./Navigation";
import label from "./assets/images/label.jpg";
function Header() {
    return (
        <>
            <div style={{ width: "100%" }}>
                <img src ={label} alt="label" width="100%"/>
            </div>
            <div><Navigation /></div>
        </>
    )
}
export default Header;