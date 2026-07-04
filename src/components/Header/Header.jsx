import { useNavigate } from "react-router-dom";
import "./Header.css";

function Header({ title, showBack = false }) {
  const navigate = useNavigate();

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/");
    }
  };

  return (
    <header className="page-header">
      {showBack && (
        <button
          className="back-button"
          onClick={handleBack}
        >
          ←
        </button>
      )}

      {title && <h2>{title}</h2>}
    </header>
  );
}

export default Header;