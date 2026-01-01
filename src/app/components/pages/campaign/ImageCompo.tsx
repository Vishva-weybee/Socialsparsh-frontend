import {
  Field,
  FormikHelpers,
  FormikState,
  FormikValues,
  useFormikContext
} from "formik";
interface Props {
  index: number;
  setFieldValue:Function
}
export const ImageCompo = ({ index,
  setFieldValue }: Props) => {
  return (
    <div className="draggable-item">
      {/* isDisplay */}
      <div className="form-check mb-3">
        <label
          className="form-check-label fs-6 text-dark"
          htmlFor={`isDisplay.${index}`}
        >
          Display
        </label>
        <Field
          type="checkbox"
          className={`form-check-input`}
          name={"isImageDisplay"}
          id={`isDisplay.${index}`}
        />
      </div>

      <div className="row mb-3">
        {/* X */}
        <div className="col-12 col-sm-6">
          <div className="row align-items-center mb-3">
            <label
              className="form-label col-3 fs-6 m-0"
              htmlFor={`imageX.${index}`}
            >
              X
            </label>
            <div className="col-9">
              <Field
                type="number"
                className={`form-control form-control-sm input-focus-border-line`}
                name={"imageX"}
                id={`imageX.${index}`}
                onChange={(e:any) => {
                  setFieldValue(`imageX`, Math.floor(e.target.value)); 
                }}
              />
            </div>
          </div>
        </div>
        {/* Y */}
        <div className="col-12 col-sm-6">
          <div className="row align-items-center mb-3">
            <label
              className="form-label col-3 fs-6 m-0"
              htmlFor={`imageY.${index}`}
            >
              Y
            </label>
            <div className="col-9">
              <Field
                type="number"
                className={`form-control form-control-sm input-focus-border-line`}
                name={"imageY"}
                id={`imageY.${index}`}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="row mb-3">
        {/* Height */}
        <div className="col-12 col-sm-6">
          <div className="row align-items-center mb-3">
            <label
              className="form-label col-3 fs-6 m-0"
              htmlFor={`imageHeight.${index}`}
            >
              Height
            </label>
            <div className="col-9">
              <Field
                type="number"
                className={`form-control form-control-sm input-focus-border-line`}
                name={"imageHeight"}
                id={`imageHeight.${index}`}
              />
            </div>
          </div>
        </div>

        {/* Width */}
        <div className="col-12 col-sm-6">
          <div className="row align-items-center mb-3">
            <label
              className="form-label col-3 fs-6 m-0"
              htmlFor={`imageLength.${index}`}
            >
              Width
            </label>
            <div className="col-9">
              <Field
                type="number"
                className={`form-control form-control-sm input-focus-border-line`}
                name={"imageLength"}
                htmlFor={`imageLength.${index}`}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Type */}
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
              name={"imageType"}
              id="round"
              value={"circle"}
              onFocus={() => ""}
            />
            <label
              className="form-check-label fw-bold cursor-pointer"
              htmlFor="round"
            >
              Round
            </label>
          </div>
        </div>
        <div className="col-lg-4">
          <div className="form-check form-check-custom form-check-solid">
            <Field
              type="radio"
              className="form-check-input cursor-pointer"
              name={"imageType"}
              id="square"
              value={"square"}
              onFocus={() => ""}
            />
            <label
              className="form-check-label fw-bold cursor-pointer"
              htmlFor="square"
            >
              Square
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};
