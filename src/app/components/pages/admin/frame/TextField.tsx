import {
  Field,
  FormikHelpers,
  FormikState,
  FormikValues,
  useFormikContext,
} from "formik";
import { getFieldWidth } from "../../../../helpers/helperFunction";
import { frameInputField, frameInputFieldModel } from "./frameHelper";

interface props {
  fontData: any;
  name: string;
  divRef: any;
}

const TextField: React.FC<props> = ({ fontData, name, divRef }) => {
  const BASE_WIDTH = 500;
  const getScaleFactor = () => {
    const divWidth = divRef?.current?.getBoundingClientRect()?.width;
    return divWidth / BASE_WIDTH;
  };
  const {
    setFieldValue,
    values,
    setValues,
  }: FormikState<FormikValues> & FormikHelpers<FormikValues> =
    useFormikContext();

  const setXCordinateByAlign = (
    align: "Left" | "Center" | "Right",
    hx: number | string
  ) => {
    const divWidth = divRef.current.getBoundingClientRect().width;
    const scaleFactor = getScaleFactor();
    const fieldWidth = getFieldWidth(
      values[`${name}`].fontFamilyName,
      values[`${name}`].size*scaleFactor,
      frameInputField.find((field: any) => field.actual === name)?.value ? frameInputField.find((field: any) => field.actual === name)?.value : frameInputField.find((field: any) => field.actual === name)?.display
    );

    if (align === "Left") return Number(hx);
    else if (align === "Center") {
      return divWidth / 2 - Number(fieldWidth) / 2;
    } else if (align === "Right") {
      return divWidth - Number(hx) - Number(fieldWidth);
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

    // const divWidth = divRef.current.getBoundingClientRect().width;

    // const fieldWidth = getFieldWidth(
    //   values[`${name}`].fontFamilyName,
    //   values[`${name}`].size,
    //   frameInputField.find((x: frameInputFieldModel) => x.actual === name)
    //     ?.display
    // );
    // return divWidth / 2 - Number(fieldWidth) / 2;
    return 0;
  };

  const handleAlignChange = (e: any) => {
    setValues({
      ...values,
      [name]: {
        ...values[name],
        hx: setHX(values[name].hx, e.target.value),
        x: setXCordinateByAlign(e.target.value, values[name].hx),
        preference: e.target.value,
      },
    });
  };

  return (
    <div className="draggable-item">
      {/* isDisplay */}
      <div className="form-check mb-3">
        <label className="form-check-label fs-6 text-dark">Display</label>
        <Field
          type="checkbox"
          className={`form-check-input`}
          name={`${name}.isDisplay`}
        />
      </div>

      <div className="row">
        {/* X */}
        <div className="col-6">
          <div className="row align-items-center mb-3">
            <label className="form-label col-3 fs-6 m-0">X</label>
            <div className="col-9">
              <Field
                type="number"
                className={`form-control form-control-sm input-focus-border-line`}
                name={`${name}.hx`}
                onChange={(e: any) => handleXChange(e)}
              />
            </div>
          </div>
        </div>

        {/* Y */}
        <div className="col-6">
          <div className="row align-items-center mb-3">
            <label className="form-label col-3 fs-6 m-0">Y</label>
            <div className="col-9">
              <Field
                type="number"
                className={`form-control form-control-sm input-focus-border-line`}
                name={`${name}.y`}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        {/* Color */}
        <div className="col-5">
          <div className="row align-items-center mb-3">
            <label className="form-label col-6 fs-6 m-0">Color</label>
            <div className="col-6">
              <Field
                default="#ffffff"
                type="color"
                className="form-control form-control-color input-focus-border-line"
                name={`${name}.color`}
              />
            </div>
          </div>
        </div>

        {/* Align / Preference */}
        <div className="col-7">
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
      </div>

      {/* Size */}
      <div className="row align-items-center mb-3">
        <label className="form-label col-2 fs-6 m-0">Size</label>
        <div className="col-7">
          <Field
            type="range"
            className="form-range"
            name={`${name}.size`}
            min={1}
          />
        </div>
        <div className="col-3">
          <Field
            type="number"
            className={`form-control form-control-sm input-focus-border-line`}
            name={`${name}.size`}
            max={100}
            min={1}
          />
        </div>
      </div>

      {/* Font */}
      <div className="row align-items-center">
        <label className="form-label col-3 fs-6 m-0">Font</label>
        <div className="col-9">
          <Field
            as="select"
            name={`${name}.fontFamilyId`}
            className="form-select form-select-lg"
            onChange={(e: any) => {
              setFieldValue(
                `${name}.fontFamilyName`,
                e.target[e.target.selectedIndex].id
              );
              setFieldValue(`${name}.fontFamilyId`, e.target.value);
            }}
          >
            {fontData?.map((font: any, index: number) => {
              return (
                <option key={index} value={font.id} id={font.name}>
                  {font.name}
                </option>
              );
            })}
          </Field>
        </div>
      </div>
    </div>
  );
};

export default TextField;
