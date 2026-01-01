import {
  generateSlug,
  getNCharacters,
  setSlug,
  slugifyy,
} from "@src/app/helpers/helperFunction";
import { ErrorMessage, Field, useFormikContext } from "formik";

interface props {
  slugField: string;
  titleField: string;
  descField: string;
  keywordField: string;
  onChange?: Function;
  disableTitle?: boolean;
  disableSlug?: boolean;
}

const SeoFields = ({
  slugField,
  titleField,
  descField,
  keywordField,
  onChange,
  disableSlug,
  disableTitle,
}: props) => {
  const { setFieldValue, touched, errors }: any = useFormikContext();

  const { values }: any = useFormikContext();

  return (
    <>
      <div className={`accordion`} id="kt_accordion_1">
        <div className="accordion-item">
          <h2 className="accordion-header" id="kt_accordion_1_header_1">
            <button
              className="accordion-button fs-4 fw-bold collapsed "
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#kt_accordion_1_body_1"
              aria-expanded="false"
              aria-controls="kt_accordion_1_body_1"
            >
              SEO
            </button>
          </h2>
          <div
            id="kt_accordion_1_body_1"
            className="accordion-collapse collapse"
          >
            <div className="accordion-body pb-0">
              <div className="row mb-6">
                <label
                  className="col-lg-4 col-form-label fw-bold fs-6 required"
                  htmlFor={`${titleField}`}
                >
                  Page Title
                </label>
                <div className="col-lg-8 fv-row">
                  <Field
                    type="text"
                    name={`${titleField}`}
                    className={`form-control form-control-lg form-control-solid input-focus-border-line ${
                      touched[`${titleField}`] &&
                      errors[`${titleField}`] &&
                      "is-invalid inValidBorder"
                    }`}
                    placeholder={`Page Title`}
                    disabled={disableTitle ? disableTitle : false}
                    onChange={(e: any) => {
                      setFieldValue(`${titleField}`, e.target.value);
                      setFieldValue(`${slugField}`, setSlug(e.target.value));
                    }}
                  />
                  <div className="fv-plugins-message-container">
                    <ErrorMessage
                      name={`${titleField}`}
                      component="div"
                      className="fv-help-block"
                    />
                  </div>
                </div>
              </div>

              <div className="row mb-6">
                <label
                  className="col-lg-4 col-form-label fw-bold fs-6 required"
                  htmlFor={`${slugField}`}
                >
                  Slug
                </label>
                <div className="col-lg-8 fv-row">
                  <Field
                    type="text"
                    name={`${slugField}`}
                    className={`form-control form-control-lg form-control-solid input-focus-border-line ${
                      touched[`${slugField}`] &&
                      errors[`${slugField}`] &&
                      "is-invalid inValidBorder"
                    }`}
                    placeholder={`Slug`}
                    disabled={disableSlug ? disableSlug : false}
                    onChange={(e: any) =>
                      setFieldValue(`${slugField}`, slugifyy(e.target.value))
                    }
                    onBlur={() => {
                      const trimDash = (slug: any) => {
                        if (
                          slug?.charAt(slug.length - 1) == "-" &&
                          slug?.charAt(0) == "-"
                        ) {
                          return slug.slice(1, -1);
                        } else if (slug?.charAt(0) === "-") {
                          return slug.substr(1);
                        } else if (slug.charAt(slug.length - 1) === "-") {
                          return slug.slice(0, -1);
                        } else {
                          return slug;
                        }
                      };
                      setFieldValue(
                        `${slugField}`,
                        trimDash(values[slugField])
                      );
                    }}
                  />
                  <div className="fv-plugins-message-container">
                    <ErrorMessage
                      name={`${slugField}`}
                      component="div"
                      className="fv-help-block"
                    />
                  </div>
                </div>
              </div>

              <div className="row mb-6">
                <label
                  className="col-lg-4 col-form-label fw-bold fs-6"
                  htmlFor={`${descField}`}
                >
                  Page Description
                </label>
                <div className="col-lg-8 fv-row">
                  <Field
                    as="textarea"
                    type="text"
                    name={`${descField}`}
                    className={`form-control form-control-lg form-control-solid input-focus-border-line ${
                      touched[`${descField}`] &&
                      errors[`${descField}`] &&
                      "is-invalid inValidBorder"
                    }`}
                    placeholder={`Page Description`}
                    // onChange={(e: any) => {
                    //   setFieldValue(
                    //     `${descField}`,
                    //     getNCharacters(e.target.value, 160)
                    //   );
                    // }}
                  />
                </div>
              </div>

              <div className="row mb-6">
                <label
                  className="col-lg-4 col-form-label fw-bold fs-6"
                  htmlFor={`${keywordField}`}
                >
                  Keywords
                </label>
                <div className="col-lg-8 fv-row">
                  <Field
                    type="textarea"
                    name={`${keywordField}`}
                    className={`form-control form-control-lg form-control-solid input-focus-border-line ${
                      touched[`${keywordField}`] &&
                      errors[`${keywordField}`] &&
                      "is-invalid inValidBorder"
                    }`}
                    placeholder={`Keywords`}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SeoFields;
