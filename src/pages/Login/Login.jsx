import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";

import MobileContainer from "../../components/MobileContainer/MobileContainer";
import Header from "../../components/Header/Header";
import InputField from "../../components/InputField/InputField";
import Button from "../../components/Button/Button";

import { login } from "../../redux/authSlice";
import { findUser,findUserByEmail } from "../../services/localStorageService";

import "./Login.css";

function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
      common: "",
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

  //  if no user found with the email, show error message
  // if user not found, show error message

   const existingUser = findUserByEmail(formData.email);

if (!existingUser) {
  setErrors({
    common: "No account found. Please create an account first.",
  });
  return;
}

if (existingUser.password !== formData.password) {
  setErrors({
    common: "Incorrect password.",
  });
  return;
}

dispatch(login(existingUser));
navigate("/profile");
  };

  return (
    <MobileContainer>
      <Header showBack />

      <div className="login-page">
        <h1>
          Signin to your
          <br />
          PopX account
        </h1>

        <p>
          Lorem ipsum dolor sit amet,
          <br />
          consectetur adipiscing elit.
        </p>

        <form onSubmit={handleSubmit}>
          <InputField
            label="Email Address"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            error={errors.email}
          />

          <InputField
            label="Password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            error={errors.password}
          />

          {errors.common && (
            <p className="login-error">
              {errors.common}
            </p>
          )}

          <div className="submit-button">
            <Button
              text="Login"
              type="submit"
            />
            <p className="register-link">
  Don't have an account?{" "}
  <span onClick={() => navigate("/register")}>
    Create Account
  </span>
</p>
          </div>
        </form>
      </div>
    </MobileContainer>
  );
}

export default Login;