import {
  Field,
  FormikHelpers,
  FormikState,
  FormikValues,
  useFormikContext,
} from "formik";

type props = {
  name: string;
  imgRef: any;
  divRef: any;
};

const ImageField: React.FC<props> = ({ name, imgRef, divRef }) => {
  const {
    values,
    setValues,
  }: FormikState<FormikValues> & FormikHelpers<FormikValues> =
    useFormikContext();

  const setXCordinateByAlign = (
    align: "Left" | "Center" | "Right",
    x: number | string
  ) => {
    const imgWidth = imgRef?.current?.getBoundingClientRect().width;
    const divWidth = divRef?.current?.getBoundingClientRect().width;

    if (align === "Left") return Number(x);
    else if (align === "Center") {
      return divWidth / 2 - imgWidth / 2;
    } else if (align === "Right") {
      return divWidth - (Number(x) + imgWidth);
    }
  };

  const handleXChange = (e: any) => {
    setValues({
      ...values,
      [name]: {
        ...values[name],
        hx: e.target.value,
        x: setXCordinateByAlign(values[name].preference, e.target.value),
      },
    });
  };

  const setHX = (x: number | string, align: "Left" | "Center" | "Right") => {
    if (align === "Left" || align === "Right") {
      return x;
    }
    const imgWidth = imgRef?.current?.getBoundingClientRect().width;
    const divWidth = divRef.current.getBoundingClientRect().width;

    // return divWidth / 2 - imgWidth / 2;
    return 0;
  };

  const handleAlignChange = (e: any) => {
    setValues({
      ...values,
      [name]: {
        ...values[name],
        preference: e.target.value,
        hx: setHX(values[name].hx, e.target.value),
        x: setXCordinateByAlign(e.target.value, values[name].hx),
      },
    });
  };

  return (
    <div className="draggable-item">
      <div className="form-check mb-3">
        <label className="form-check-label fs-6 text-dark">Display</label>
        <Field
          type="checkbox"
          className={`form-check-input`}
          name={`${name}.isDisplay`}
        />
      </div>

      <div className="row">
        <div className="col-6">
          <div className="row align-items-center mb-3">
            <label className="form-label col-2 fs-6 m-0">X</label>
            <div className="col-10">
              <Field
                type="number"
                className={`form-control form-control-sm input-focus-border-line`}
                name={`${name}.hx`}
                onChange={(e: any) => handleXChange(e)}
              />
            </div>
          </div>
        </div>

        <div className="col-6">
          <div className="row align-items-center mb-3">
            <label className="form-label col-2 fs-6 m-0">Y</label>
            <div className="col-10">
              <Field
                type="number"
                className={`form-control form-control-sm input-focus-border-line`}
                name={`${name}.y`}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="row align-items-center mb-3">
        <label className="form-label col-2 fs-6">Size</label>
        <div className="col-7">
          <Field type="range" className="form-range" name={`${name}.size`} max={250} min={1} />
        </div>
        <div className="col-3">
          <Field
            type="number"
            className={`form-control form-control-sm input-focus-border-line`}
            name={`${name}.size`}
            max={250}
            min={1}
          />
        </div>
      </div>

      <div className="row align-items-center mb-3">
        <label className="form-label col-4 fs-6 m-0">Align</label>
        <div className="col-8">
          <Field
            as="select"
            name={`${name}.preference`}
            className="form-select form-select-sm"
            onChange={(e: any) => handleAlignChange(e)}
          >
            <option value="Left">Left</option>
            <option value="Center">Center</option>
            <option value="Right">Right</option>
          </Field>
        </div>
      </div>
    </div>
  );
};

export default ImageField;
