import { useState } from "react";
import { useNavigate } from "react-router-dom";

import MobileContainer from "../../components/MobileContainer/MobileContainer";
import Header from "../../components/Header/Header";
import InputField from "../../components/InputField/InputField";
import Button from "../../components/Button/Button";

import "./Register.css";

import { validateRegisterForm } from "../../utils/validation";
import {
  registerUser,
  emailExists,
} from "../../services/localStorageService";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "Yes",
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
  }));
};


  const handleSubmit = (e) => {
  e.preventDefault();

  const validationErrors = validateRegisterForm(formData);

  if (Object.keys(validationErrors).length > 0) {
    setErrors(validationErrors);
    return;
  }

  if (emailExists(formData.email)) {
    setErrors({
      email: "Email already exists",
    });
    return;
  }

  registerUser({
    id: Date.now(),
    ...formData,
  });

  navigate("/login");
};


  return (
    <MobileContainer>
      <Header showBack />

      <div className="register-page">

        <h1>Create your PopX account</h1>

        <form onSubmit={handleSubmit}>

          <InputField
            label="Full Name"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            required
            error={errors.fullName}
          />

          <InputField
            label="Phone Number"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
            error={errors.phone}
          />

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

          <InputField
            label="Company Name"
            name="company"
            value={formData.company}
            onChange={handleChange}
            error={errors.company}
          />

          <div className="radio-group">

            <p>
              Are you an Agency?<span>*</span>
            </p>

            <label>

              <input
                type="radio"
                name="agency"
                value="Yes"
                checked={formData.agency === "Yes"}
                onChange={handleChange}
              />

              Yes

            </label>

            <label>

              <input
                type="radio"
                name="agency"
                value="No"
                checked={formData.agency === "No"}
                onChange={handleChange}
              />

              No

            </label>

          </div>

          <div className="submit-button">
  <Button
    text="Create Account"
    type="submit"
  />
</div>

        </form>

      </div>
    </MobileContainer>
  );
}

export default Register;