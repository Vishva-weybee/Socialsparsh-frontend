import DemoFonts from "@src/app/components/commomComponent/common/DemoFonts";
import {
  Field,
  FormikHelpers,
  FormikState,
  FormikValues,
  useFormikContext,
} from "formik";
import Select, { components } from "react-select";
import { useRef } from "react";
import { useAppSelector } from "@src/app/hooks/hook";
import { cardColorPallete } from "@src/app/helpers/globalVariables";
import axios from "axios";
import { CMS_USER_IMG } from "@src/app/helpers/config";

interface Props {
  fontListData: any;
}

interface formObject {
  [key: string]: any;
}

// Custom Option renderer
const FontOption = (props: any) => {
  return (
    <components.Option {...props}>
      <span style={{ fontFamily: props.data.label }}>{props.data.label}</span>
    </components.Option>
  );
};

// Custom selected value renderer
const FontSingleValue = (props: any) => {
  return (
    <components.SingleValue {...props}>
      <span style={{ fontFamily: props.data.label }}>{props.data.label}</span>
    </components.SingleValue>
  );
};

const Customize = ({ fontListData }: Props) => {
  const {
    values,
    setFieldValue,
  }: FormikState<FormikValues> & FormikHelpers<FormikValues> =
    useFormikContext();

  const fileRef = useRef<formObject>();
  const userLogoImage = useAppSelector(
    (state) => state.addBrandInfoReducer?.res?.data?.companyLogo
  );

  const onChangeFun = async (event: any, name: any) => {
    const formData = new FormData();
    formData.append("file", event.target.files[0]);
    try {
      const { data } = await axios.post(`${CMS_USER_IMG}?isWeb=false&isCard=true`, formData);
      await setFieldValue(name, data.data);
    } catch (err: any) {}
  };

  return (
    <>
      <div className="mb-5">
        <span className="head4">Customize</span>
        <p className="text-gray-400 fw-semibold mb-0">
          Personalize your card by selecting color and font.
        </p>
      </div>

      <div className="row mb-5">
        <div className="col-md-6 fv-row mb-5">
          <label className="fs-6 fw-bold mb-2" htmlFor="colorCode">
            Pick a Primary Color
          </label>
          <Field
            default="#ae02d4"
            type="color"
            className={`form-control form-control-lg form-control-solid input-focus-border-line`}
            name="colorCode"
            id="colorCode"
          />
        </div>

        <div className="col-md-6 fv-row mb-5">
          <label className="required fs-6 fw-bold mb-2" htmlFor="colorCode">
            Pick a Secondary Color
          </label>
          <Field
            default="#ae02d4"
            type="color"
            className={`form-control form-control-lg form-control-solid input-focus-border-line`}
            name="secondaryColor"
            id="secondaryColor"
          />
        </div>
      </div>

      <div className="row mb-5">
        {cardColorPallete.map((color, index) => {
          return (
            <div className="col-sm-2 col-4  mb-2" key={index}>
              <div className="d-flex">
                {" "}
                <div
                  className="symbol-group symbol-hover flex-nowrap"
                  onClick={() => {
                    setFieldValue("colorCode", color.dataBg_1);
                    setFieldValue("secondaryColor", color.dataBg_2);
                  }}
                >
                  <div className="symbol symbol-35px symbol-circle">
                    <span
                      className="symbol-label border-0"
                      style={{ backgroundColor: color.dataBg_1 }}
                    ></span>
                  </div>
                  <div className="symbol symbol-35px symbol-circle">
                    <span
                      className="symbol-label border-0"
                      style={{ backgroundColor: color.dataBg_2 }}
                    ></span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="row">
        <div className="col-md-6 fv-row mb-lg-0 mb-5">
          <label htmlFor="fonts" className=" fs-6 fw-bold mb-2">
            Select Primary Fonts
          </label>
          {fontListData?.fontList?.data?.length > 0 ? (
            <div>
              <Select
                defaultValue={{ label: values.fonts, value: values.fonts }}
                onChange={(selected: any) => {
                  setFieldValue("fonts", selected.label);
                }}
                options={fontListData?.fontList?.data?.map((x: any) => {
                  return { label: x.name, value: x.id };
                })}
                // components={{ Option: FontOption, SingleValue: FontSingleValue }}
              />
              <DemoFonts fontStyle={values.fonts} />
            </div>
          ) : null}
        </div>
        <div className="col-md-6 fv-row mb-lg-0 mb-5">
          <label htmlFor="secondaryFont" className=" fs-6 fw-bold mb-2">
            Select Secondary Fonts
          </label>
          {fontListData?.fontList?.data?.length > 0 ? (
            <div>
              <Select
                options={fontListData?.fontList?.data?.map((x: any) => {
                  return { label: x.name, value: x.id };
                })}
                defaultValue={{
                  label: values.secondaryFont,
                  value: values.secondaryFont,
                }}
                onChange={(selected: any) => {
                  setFieldValue("secondaryFont", selected.label);
                }}
              />
              <DemoFonts fontStyle={values.secondaryFont} />
            </div>
          ) : null}
        </div>
      </div>
    </>
  );
};
export default Customize;
