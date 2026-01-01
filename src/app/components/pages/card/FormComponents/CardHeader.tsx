import { InputImage } from "@src/app/components/commomComponent/common/InputImage/InputImage";
import { CMS_USER_IMG } from "@src/app/helpers/config";
import { useAppSelector } from "@src/app/hooks/hook";
import axios from "axios";
import {
  Field,
  FormikHelpers,
  FormikState,
  FormikValues,
  useFormikContext,
} from "formik";
import { useEffect, useRef } from "react";
import { scrollToIframeElem } from "../cardVariables";

interface formObject {
  [key: string]: any;
}

const CardHeader = () => {
  const {
    values,
    setFieldValue,
  }: FormikState<FormikValues> & FormikHelpers<FormikValues> =
    useFormikContext();

  const fileRef = useRef<formObject>();
  const userLogoImage = useAppSelector(
    (state) => state.addBrandInfoReducer?.res?.data?.companyLogo
  );

  const onChange = async (field: string, value: string, ref: string) => {
    await setFieldValue(field, value);
    setTimeout(() => {
      scrollToIframeElem(ref);
    }, 100);
  };

  const onChangeFun = async (event: any, name: any) => {
    setFieldValue(name, "");

    // Set ratio when logoUrl changes
    if (name == "logoURL") {
      const file = event.target.files[0];
      const image: any = new Image();
      image.onload = function () {
        setFieldValue("ratio", (image.height / image.width).toFixed(2));
      };
      image.src = URL.createObjectURL(file);
    }

    const formData = new FormData();
    formData.append("file", event.target.files[0]);
    try {
      const { data } = await axios.post(`${CMS_USER_IMG}?isWeb=false&isCard=true`, formData);
      await setFieldValue(name, data.data);
      if (name == "bannerUrl") {
        setFieldValue("logoSize", "13");
        setFieldValue("displayBorder", false);
        setFieldValue("theme", "1");
      }
    } catch (err: any) {}
  };

  useEffect(() => {
    if (values.ratio == null) {
      const image: any = new Image();
      image.onload = function () {
        setFieldValue("ratio", (image.height / image.width).toFixed(2));
      };
      image.src = values.logoURL;
    }
  }, [values.logoURL]);

  return (
    <div className="card p-md-6 p-3 mb-5">
      <div className="row">
        <div className="col-md-6 mb-5">
          <div className="d-flex flex-column">
            <div className="pb-4">
              <span className="head4">Profile Photo / Logo</span>
            </div>
            <InputImage
              onChangeFun={(e: any) => onChangeFun(e, "logoURL")}
              name="logoURL"
              setFieldValue={setFieldValue}
              refrence={fileRef}
              disabled={false}
              defaultValue={values.logoURL || userLogoImage}
              onFocus={() => scrollToIframeElem("card-header")}
            />
          </div>
        </div>

        <div className="col-md-6 mb-5">
          <div className="d-flex flex-column">
            <div className="pb-4 d-flex justify-content-start gap-4">
              <span className="head4">Banner Image</span>
            </div>
            <InputImage
              onChangeFun={(e: any) => onChangeFun(e, "bannerUrl")}
              name="bannerUrl"
              setFieldValue={setFieldValue}
              disabled={false}
              defaultValue={values?.bannerUrl}
              isDeletable={values?.bannerUrl}
              deleteFun={() => {
                setFieldValue("bannerUrl", null);
                setFieldValue("logoSize", 13);
              }}
              onFocus={() => scrollToIframeElem("card-header")}
            />
          </div>
        </div>
      </div>

      <div className="row mb-7">
        <label className=" fs-6 fw-bold mb-2 mb-md-0 col-md-6">Border</label>
        <div className="d-flex align-items-center col-md-6">
          <div className="form-check form-check-solid form-switch form-switch-sm form-check-custom fv-row">
            <Field
              className="form-check-input"
              type="checkbox"
              name="displayBorder"
              id="displayBorder"
              onChange={async (e: any) =>
                onChange("displayBorder", e.target.checked, "card-header")
              }
              onFocus={() => scrollToIframeElem("card-header")}
            />
            <label className="form-check-label"></label>
          </div>
        </div>
      </div>

      <div className="row mb-5">
        <label className="fs-6 fw-bold mb-2 col-md-6">Theme</label>
        <div
          className="col-md-6 col-12"
          role="group"
          aria-labelledby="my-radio-group"
        >
          <div className="d-flex gap-4 ">
            <div className=" mb-md-0 mb-3">
              <div className="form-check form-check-custom form-check-solid">
                <Field
                  type="radio"
                  className="form-check-input cursor-pointer"
                  name="theme"
                  id="round"
                  value={"1"}
                  onChange={async () => onChange("theme", "1", "card-header")}
                />
                <label
                  className="form-check-label fw-bold cursor-pointer"
                  htmlFor="round"
                >
                  Round
                </label>
              </div>
            </div>
            <div className="mb-md-0 mb-3">
              <div className="form-check form-check-custom form-check-solid">
                <Field
                  type="radio"
                  className="form-check-input cursor-pointer"
                  name="theme"
                  id="square"
                  value={"2"}
                  onChange={async () => onChange("theme", "2", "card-header")}
                />
                <label
                  className="form-check-label fw-bold cursor-pointer"
                  htmlFor="square"
                >
                  Square
                </label>
              </div>
            </div>
            <div className=" mb-md-0 mb-3">
              <div className="form-check form-check-custom form-check-solid">
                <Field
                  type="radio"
                  className="form-check-input cursor-pointer"
                  name="theme"
                  id="rounded-square"
                  value={"3"}
                  onChange={async () => onChange("theme", "3", "card-header")}
                />
                <label
                  className="form-check-label fw-bold cursor-pointer"
                  htmlFor="rounded-square"
                >
                  Rounded Square
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <label className=" fs-6 fw-bold mb-2 mb-md-0 col-md-6">Size</label>
        <div className="col-md-6 align-items-center d-flex">
          <input
            type="range"
            min="13"
            max="18"
            step="1"
            value={values.logoSize}
            onChange={async (e: any) =>
              onChange("logoSize", e.target.value, "card-header")
            }
          />
        </div>
      </div>
    </div>
  );
};

export default CardHeader;
