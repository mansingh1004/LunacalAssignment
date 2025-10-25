import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate(); 

  return (
    <div className="header-container">
      <a
        href="#"
        onClick={(e) => {
          e.preventDefault(); 
          navigate("/about"); 
        }}
      >
        About Me
      </a>

      <a
        href="#"
        onClick={(e) => {
          e.preventDefault();
          navigate("/experience");
        }}
      >
        Experiences
      </a>

      <a
        href="#"
        onClick={(e) => {
          e.preventDefault();
          navigate("/recommended");
        }}
      >
        Recommended
      </a>
    </div>
  );
};

export default Header;
