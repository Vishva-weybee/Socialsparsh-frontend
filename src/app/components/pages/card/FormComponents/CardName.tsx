import {
  ErrorMessage,
  Field,
  FormikHelpers,
  FormikState,
  FormikValues,
  useFormikContext,
} from "formik";
import { createCardLink } from "../helper";
import { useState } from "react";
import { useLocation, useMatch } from "react-router-dom";

const CardName = () => {
  const {
    errors,
    touched,
    values,
  }: FormikState<FormikValues> & FormikHelpers<FormikValues> =
    useFormikContext();

  const [cardUrl, setCardUrl] = useState<string>("");
  let match = useMatch("/card/edit-card/:id");
  const isEdit = match !== null;

  const location = useLocation();
  const isAdmin = location.pathname.includes("admin");
  const getCardLink = (isBusinessCard: boolean) => {
    let temp: string;
    if (cardUrl) {
      temp = cardUrl;
    } else if (isBusinessCard) {
      temp = `${values?.cardName} ${values?.phoneNumber?.replaceAll(
        /[\W\s]/g,
        ""
      )}`;
    } else {
      temp = `${values.cardName} ${values.companyName}`;
    }
    const a = createCardLink(temp);
    return `${import.meta.env.VITE_REACT_APP_CARD_URL}${a.toLowerCase()}.html`;
  };

  return (
    <>
      <div className="d-flex flex-column">
        <label className="required mb-2 head4" htmlFor="cardName">
          Card Name
        </label>
        <Field
          type="text"
          className={`form-control form-control-lg form-control-solid input-focus-border-line ${
            touched["cardName"] &&
            errors["cardName"] &&
            "is-invalid inValidBorder"
          }`}
          placeholder="Card Name"
          name="cardName"
          id="cardName"
          disabled={isEdit}
        />
        <div className="fv-plugins-message-container">
          <ErrorMessage
            name="cardName"
            component="div"
            className="fv-help-block"
          />
        </div>

        {!isEdit && (
          <div className="mt-5">
            <label className="required fs-6 fw-bold mb-2">URL Type</label>

            <div
              className="d-flex gap-4"
              role="group"
              aria-labelledby="my-radio-group"
            >
              <div className="col-lg-4">
                <div className="form-check form-check-custom form-check-solid">
                  <Field
                    type="radio"
                    className="form-check-input cursor-pointer"
                    name="isBusinessCard"
                    id="personal"
                    value={"0"}
                    disabled={values.phoneNumber ? false : true}
                  />
                  <label
                    className="form-check-label fw-bold cursor-pointer"
                    htmlFor="personal"
                  >
                    Personal
                  </label>
                </div>
              </div>
              <div className="col-lg-4">
                <div className="form-check form-check-custom form-check-solid">
                  <Field
                    type="radio"
                    className="form-check-input cursor-pointer"
                    name="isBusinessCard"
                    id="business"
                    value={"1"}
                  />
                  <label
                    className="form-check-label fw-bold cursor-pointer"
                    htmlFor="business"
                  >
                    Business
                  </label>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="border border-dashed border-primary rounded p-5 mt-5">
          <span className="fs-6 text-muted fw-semibold mb-2">
            Digital Visiting Card Link :
          </span>
          <p className="fs-5 text-dark fw-semibold m-0">
            {isEdit || isAdmin
              ? values.htmlURL
              : getCardLink(values.isBusinessCard == "0")}
          </p>
        </div>
      </div>
    </>
  );
};

export default CardName;
