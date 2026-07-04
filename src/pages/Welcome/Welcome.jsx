import { useNavigate } from "react-router-dom";

import MobileContainer from "../../components/MobileContainer/MobileContainer";
import Button from "../../components/Button/Button";

import "./Welcome.css";

function Welcome() {
  const navigate = useNavigate();

  return (
    <MobileContainer>
      <div className="welcome-page">

        <div className="welcome-content">

          <h1>Welcome to PopX</h1>

          <p>
            Lorem ipsum dolor sit amet,
            <br />
            consectetur adipiscing elit.
          </p>

          <Button
            text="Create Account"
            onClick={() => navigate("/register")}
          />

          <Button
            text="Already Registered? Login"
            variant="secondary"
            onClick={() => navigate("/login")}
          />

        </div>
      </div>
    </MobileContainer>
  );
}

export default Welcome;