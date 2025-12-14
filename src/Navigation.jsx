import { Link } from "react-router-dom";

function Navigation() {
  return (
    <nav className="main-nav">
      <Link to="/">HOME</Link>
      <Link to="/about">ABOUT US</Link>
      <Link to="/contact">CONTACT US</Link>
      <Link to="/Profile">PROFILE</Link>
      

      <div className="dropdown">
        <input type="checkbox" id="dept-toggle" className="toggle-checkbox" />
        <label htmlFor="dept-toggle" className="drop-btn">
          DEPARTMENT <span className="arrow">▾</span>
        </label>
        <div className="dropdown-content">
          <Link to="/Department/ComputerScience">Computer Science</Link>
          <Link to="/Department/InformationScience">Information Science</Link>
          <Link to="/Department/ElectronicsAndCommunication">Electronics & Communication</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navigation;
