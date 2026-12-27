interface FormFieldProps {
  label: string;
  type: string;
  name: string;
  value: string;
  placeholder: string;
  error?: string;
  required?: boolean;
  ariaInvalid?: boolean;
  onChange: (value: string) => void;
}

function FormField({
  label,
  type,
  name,
  value,
  placeholder,
  error,
  required = false,
  ariaInvalid = false,
  onChange,
}: FormFieldProps) {
  return (
    <div className="form-group">
      <label htmlFor={name}>{label}</label>

      <input
        id={name}
        type={type}
        name={name}
        value={value}
        placeholder={placeholder}
        required={required}
        aria-invalid={ariaInvalid}
        onChange={(e) => onChange(e.target.value)}
      />

      {error && <p className="form-error">{error}</p>}
    </div>
  );
}

export default FormField;