import clsx from "clsx";
import React, { useState } from "react";

export interface Props {
  formik: any;
  placeholder: string;
  fieldProp: any;
  touched?: any;
  errors?: any;
  className?: string;
  isValid?: string;
  isInvalid?: string;
  setError?: any;
  validateOnChange?: boolean;
}
const InputPass: React.FC<Props> = ({
  formik,
  fieldProp,
  placeholder,
  touched,
  errors,
  className,
  isValid,
  isInvalid,
  setError,
  validateOnChange,
}) => {
  const [passwordType, setPasswordType] = useState("password");
  const togglePassword = () => {
    if (passwordType === "password") {
      setPasswordType("text");
      return;
    }
    setPasswordType("password");
  };

  return (
    <div className="position-relative">
      <input
        type={passwordType}
        placeholder={placeholder}
        autoComplete="off"
        {...formik.getFieldProps(fieldProp)}
        className={clsx(
          `${className ? className : "form-control bg-transparent"} ${
            isInvalid && touched && errors ? isInvalid : null
          } ${isValid && touched && !errors ? isValid : null}`,
          {
            "is-invalid password-icon": touched && errors,
          }
          // {
          //   "is-valid password-icon": touched && !errors,
          // }
        )}
        onChange={(e: any) => {
          setError && setError(undefined);
          formik.setStatus(undefined);
          formik.setFieldValue(fieldProp, e.target.value);
          validateOnChange && formik.setFieldError(fieldProp, "");
        }}
      />
      <span
        className="position-absolute"
        style={{ right: "10px", top: "13px" }}
        onClick={togglePassword}
      >
        {passwordType === "password" ? (
          <i className="fas fa-eye-slash" />
        ) : (
          <i className="fas fa-eye" />
        )}
      </span>
    </div>
  );
};

export default InputPass;
