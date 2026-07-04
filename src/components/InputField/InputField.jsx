import "./InputField.css";

function InputField({
  label,
  type = "text",
  name,
  value,
  onChange,
  required = false,
  placeholder = " ",
  error = "",
}) {
  return (
    <div className="input-group">
      <input
        className={`input-field ${error ? "input-error" : ""}`}
        type={type}
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
      />

      <label htmlFor={name} className="floating-label">
        {label}
        {required && <span>*</span>}
      </label>

      {error && <small className="error-text">{error}</small>}
    </div>
  );
}

export default InputField;