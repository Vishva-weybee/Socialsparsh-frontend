import { ErrorMessage, Field } from "formik";
import FooterLinks from "./FooterLinks";

export interface props {
  errors: any;
  touched: any;
}

const Footer: React.FC<props> = ({ errors, touched }) => {
  return (
    <>
      <FooterLinks touched={touched} errors={errors} />
      <div className="row mb-6">
        <label className="col-lg-4 col-form-label fw-bold fs-6 required">
          Copyright Text
        </label>
        <div className="col-lg-8 fv-row">
          <Field
            type="text"
            name={`copyright`}
            className={`form-control form-control-lg form-control-solid input-focus-border-line  ${
              touched["copyright"] &&
              errors["copyright"] &&
              "is-invalid inValidBorder"
            }`}
            placeholder={`Copyright Text`}
          />
          <div className="fv-plugins-message-container">
            <ErrorMessage
              name={`copyright`}
              component="div"
              className="fv-help-block"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Footer;
