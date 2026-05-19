import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PhoneInput, { formatPhoneNumber } from "react-phone-number-input";

import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
} from "firebase/auth";
import { auth, db } from "../../firebase";
import { doc, setDoc } from "firebase/firestore";

import "react-phone-number-input/style.css";
import "./Register.css";
export default function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    dateOfBirth: "",
    country: "",
    phone: "",
    password: "",
    confirmPassword: "",
    termsAccepted: false,
    newsletter: false,
  });

  const [errors, setErrors] = useState({});
  const [passwordStrength, setPasswordStrength] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (name === "password") {
      setPasswordStrength(checkPasswordStrength(value));
    }
  }

  function handlePhoneChange(value) {
    setFormData((prevData) => ({
      ...prevData,
      phone: value || "",
    }));
  }

  function checkPasswordStrength(password) {
    let score = 0;

    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (!password) return "";
    if (score <= 2) return "Weak";
    if (score > 2 && score <= 4) return "Medium";
    return "Strong";
  }

  function validateForm() {
    const newErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = "First Name is required";
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required";
    }

    if (!formData.username.trim()) {
      newErrors.username = "Username is required";
    } else if (formData.username.trim().length < 3) {
      newErrors.username = "Username must be at least 3 characaters.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!formData.email.includes("@")) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.dateOfBirth) {
      newErrors.dataOfBirth = "Date of Birth is required";
    }

    if (!formData.country.trim()) {
      newErrors.country = "Country is required";
    }

    if (!formData.phone) {
      newErrors.phone = "Phone is required";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else {
      if (formData.password.length < 8) {
        newErrors.password = "Password must be at least 8 characters.";
      } else if (!/[A-Z]/.test(formData.password)) {
        newErrors.password =
          "Password must include at least one uppercase letter.";
      } else if (!/[a-z]/.test(formData.password)) {
        newErrors.password =
          "Password must include at least one lowercase letter.";
      } else if (!/[0-9]/.test(formData.password)) {
        newErrors.password = "Passowrd must include at leat on number.";
      } else if (!/[^A-Za-z0-9]/.test(formData.password)) {
        newErrors.password =
          "Password must include at least one special character.";
      }
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your passowrd.";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Password do not Match.";
    }

    if (!formData.termsAccepted) {
      newErrors.termsAccepted = "You must accept the terms and conditions.";
    }

    return newErrors;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const validationErrors = validateForm();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSuccessMessage("");
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        formData.email,
        formData.password,
      );

      const user = userCredential.user;

      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        firstName: formData.firstName,
        lastName: formData.lastName,
        username: formData.username,
        email: formData.email,
        dateOfBirth: formData.dateOfBirth,
        country: formData.country,
        phone: formData.phone,
        newsletter: formData.newsletter,
        createdAt: new Date().toISOString(),
      });

      await sendEmailVerification(user);

      console.log("User created successfully", user);
      console.log("user UUID", user.uid);

      setErrors({});
      setSuccessMessage("Account created successfully.");

      setFormData({
        firstName: "",
        lastName: "",
        username: "",
        email: "",
        dateOfBirth: "",
        country: "",
        phone: "",
        password: "",
        confirmPassword: "",
        termsAccepted: false,
        newsletter: false,
      });

      setPasswordStrength("");
    } catch (error) {
      console.log("ERROR CODE:", error.code);
      console.log("ERROR MESSAGE:", error.message);
      console.log("FULL ERROR:", error);

      if (error.code === "auth/email-already-in-use") {
        setErrors({ email: "This email is already in registered." });
      } else if (error.code === "auth/invalid-email") {
        setErrors({ email: "Please enter a valid email." });
      } else if (error.code === "auth/weak-password") {
        setErrors({ password: "Password is too weak" });
      } else {
        setErrors({ general: "Something went wrong. Please try again" });
      }

      setSuccessMessage("");
    }
  }

  return (
    <section className="register-page">
      <div className="register-wrapper">
        <div className="register-left">
          <h1>Create your account</h1>
          <p>
            Register to access exclusive features, private areas, and future
            community features
          </p>

          <ul className="register-benefits">
            <li>Secure Access</li>
            <li>Personal Account</li>
            <li>Future Community/Forum Access</li>
            <li>Profile and Preferences saved</li>
          </ul>
        </div>

        <div className="register-right">
          <div className="register-card">
            <div className="register-header">
              <h2>Register</h2>
              <p>Fill in your details bellow</p>
            </div>

            <form action="" className="register-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="input-group">
                  <label>First Name</label>
                  <input
                    type="text"
                    name="firstName"
                    placeholder="Type your name"
                    value={formData.firstName}
                    onChange={handleChange}
                  />
                  {errors.firstName && (
                    <span className="error-text">{errors.firstName}</span>
                  )}
                </div>
                <div className="input-group">
                  <label>Last Name</label>
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Type your last name"
                    value={formData.lastName}
                    onChange={handleChange}
                  />
                  {errors.lastName && (
                    <span className="error-text">{errors.lastName}</span>
                  )}
                </div>
              </div>
              <div className="form-row">
                <div className="input-group">
                  <label>Username</label>
                  <input
                    type="text"
                    name="username"
                    placeholder="Type your username"
                    value={formData.username}
                    onChange={handleChange}
                  />
                  {errors.username && (
                    <span className="error-text">{errors.username}</span>
                  )}
                </div>
                <div className="input-group">
                  <label>Email</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Type your email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                  {errors.email && (
                    <span className="error-text">{errors.email}</span>
                  )}
                </div>
              </div>

              <div className="form-row">
                <div className="input-group">
                  <label>Date of Birth</label>
                  <input
                    type="date"
                    name="dateOfBirth"
                    value={formData.dateOfBirth}
                    onChange={handleChange}
                  />
                  {errors.dateOfBirth && (
                    <span className="error-text">{errors.dataOfBirth}</span>
                  )}
                </div>
                <div className="input-group">
                  <label>Country</label>
                  <input
                    type="text"
                    name="country"
                    placeholder="Type your Country"
                    value={formData.country}
                    onChange={handleChange}
                  />
                  {errors.country && (
                    <span className="error-text">{errors.country}</span>
                  )}
                </div>
              </div>

              <div className="input-group">
                <label>Phone</label>
                <PhoneInput
                  international
                  defaultCountry="GB"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  className="phone-input"
                  onChange={handlePhoneChange}
                />
                {errors.phone && (
                  <span className="error-text">{errors.phone}</span>
                )}
              </div>

              <div className="form-row">
                <div className="input-group">
                  <label>Password</label>
                  <input
                    type="password"
                    name="password"
                    placeholder="Type your password"
                    value={formData.password}
                    onChange={handleChange}
                  />
                  {passwordStrength && (
                    <p
                      className={`password-strength strength-${passwordStrength.toLocaleLowerCase()}`}
                    >
                      Password <span>{passwordStrength}</span>
                    </p>
                  )}
                  {errors.password && (
                    <span className="error-text">{errors.password}</span>
                  )}
                </div>
                <div className="input-group">
                  <label>Confirm Password</label>
                  <input
                    type="password"
                    name="confirmPassword"
                    placeholder="Repeat your password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                  />
                  {errors.confirmPassword && (
                    <span className="error-text">{errors.confirmPassword}</span>
                  )}
                </div>
              </div>
              <div className="form-row">
                <label className="checkbox-row">
                  <input
                    type="checkbox"
                    name="newsletter"
                    checked={formData.newsletter}
                    onChange={handleChange}
                  />
                  I want to receive updates and news
                </label>
                <label className="checkbox-row">
                  <input
                    type="checkbox"
                    name="termsAccepted"
                    checked={formData.termsAccepted}
                    onChange={handleChange}
                  />{" "}
                  I accept the Terms and Conditions
                </label>
              </div>
              {errors.general && <p className="error-text">{errors.general}</p>}
              {successMessage && <p className="success-text">{successMessage}</p>}
              <button className="register-button">Create Account</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
