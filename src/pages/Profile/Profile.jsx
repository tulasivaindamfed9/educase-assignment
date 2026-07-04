import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import Header from "../../components/Header/Header";
import MobileContainer from "../../components/MobileContainer/MobileContainer";
import { logout } from "../../redux/authSlice";

import "./Profile.css";
import { FaCamera } from "react-icons/fa";

function Profile() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const user = useSelector((state) => state.auth.user);

  const handleLogout = () => {

    dispatch(logout());
    console.log("User logged out");

    navigate("/");
  };

  return (
    <MobileContainer>

      <Header title="Account Settings" />

      <div className="profile-page">

        <div className="profile-card">

          <div className="profile-info">
            <div className="image-wrapper">

            <img
              src="https://i.pravatar.cc/100"
              alt="Profile"
              className="profile-image"
            />

              <div className="camera-icon">
        <FaCamera />
    </div>
    </div>

            <div>

              <h3>{user.fullName}</h3>

              <p>{user.email}</p>

            </div>

          </div>

          <p className="description">

            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing
            Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt
            Ut Labore Et Dolore Magna Aliquyam Erat,
            Sed Diam.

          </p>

        </div>

        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          Logout
        </button>

      </div>

    </MobileContainer>
  );
}

export default Profile;