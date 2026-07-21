import React, { useEffect, useMemo, useState } from "react";

const FORM_LAYOUT = {
  login: {
    label: "Login",
    fields: [
      { name: "email", label: "Email", type: "email", placeholder: "jane@example.com" },
      { name: "password", label: "Password", type: "password", placeholder: "••••••••" }
    ]
  },
  register: {
    label: "Register",
    fields: [
      { name: "email", label: "Email", type: "email", placeholder: "you@email.com" },
      { name: "password", label: "Password", type: "password", placeholder: "Create a strong password" },
      { name: "confirmPassword", label: "Confirm password", type: "password", placeholder: "Repeat the password" }
    ]
  }
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PASSWORD_REGEX = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;

function AuthCard({ mode, hero, onModeChange, onSubmit }) {
  const fields = FORM_LAYOUT[mode].fields;
  const initialValues = useMemo(
    () => fields.reduce((acc, field) => ({ ...acc, [field.name]: "" }), {}),
    [fields]
  );
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setValues(initialValues);
    setErrors({});
    setIsSubmitting(false);
  }, [initialValues]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const validate = () => {
    const validationErrors = {};
    const email = values.email.trim();
    if (!email) {
      validationErrors.email = "Email is required.";
    } else if (!EMAIL_REGEX.test(email)) {
      validationErrors.email = "Please use a valid email address.";
    }

    const password = values.password.trim();
    if (!password) {
      validationErrors.password = "Password is required.";
    } else if (!PASSWORD_REGEX.test(password)) {
      validationErrors.password =
        "Password should be at least 8 characters and include a number.";
    }

    if (mode === "register") {
      const confirm = values.confirmPassword.trim();
      if (!confirm) {
        validationErrors.confirmPassword = "Please confirm your password.";
      } else if (password && confirm !== password) {
        validationErrors.confirmPassword = "Passwords do not match.";
      }
    }

    return validationErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      onSubmit(mode, {
        email: values.email.trim().toLowerCase(),
        password: values.password
      });
    }, 400);
  };

  return (
    <div className="auth-card">
      <div className="auth-card__toggle">
        {Object.entries(FORM_LAYOUT).map(([key, config]) => (
          <button
            key={key}
            className={`auth-card__toggle-button ${mode === key ? "is-active" : ""}`}
            onClick={() => !isSubmitting && onModeChange(key)}
            type="button"
          >
            {config.label}
          </button>
        ))}
      </div>
      <div className="auth-card__hero">
        <h2>{hero.title}</h2>
        <p>{hero.description}</p>
      </div>
      <form className="auth-card__form" onSubmit={handleSubmit} noValidate>
        {fields.map((field) => (
          <div key={field.name} className="form-field">
            <label htmlFor={field.name}>{field.label}</label>
            <input
              id={field.name}
              name={field.name}
              type={field.type}
              placeholder={field.placeholder}
              value={values[field.name]}
              onChange={handleChange}
              className={errors[field.name] ? "has-error" : ""}
              autoComplete={field.name === "password" ? "current-password" : field.name}
              disabled={isSubmitting}
            />
            {errors[field.name] && <p className="form-field__error">{errors[field.name]}</p>}
          </div>
        ))}
        <div className="auth-card__footer">
          <button className="auth-card__submit" disabled={isSubmitting} type="submit">
            {isSubmitting ? "Processing…" : mode === "login" ? "Sign in" : "Create account"}
          </button>
          <p className="auth-card__note">
            {mode === "login"
              ? "Need an account? Switch to Register."
              : "Already have access? Choose Login."}
          </p>
        </div>
      </form>
    </div>
  );
}

export default AuthCard;
