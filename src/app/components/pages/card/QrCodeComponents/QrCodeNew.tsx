import { useEffect, useRef, useState } from "react";
import QRCodeStyling, { DotType } from "qr-code-styling";
import { Field, Form, Formik } from "formik";
import Select from "react-select";
import { IQrExtension, qrExtension, qrPatternOptions } from "../helper";

type props = {
  qrCodeData: any;
  colorCode: any;
  qrCodename: string;
};

interface Ivalues {
  displayLogo: boolean;
  pattern: DotType;
  color: string;
}

export const QrCodeNew = ({ qrCodeData, colorCode, qrCodename }: props) => {
  const ref: any = useRef(null);
  const [ext, setExt] = useState<IQrExtension>(qrExtension[0]);

  const [qrSettings, setQrSettings] = useState<Ivalues>({
    displayLogo: true,
    pattern: "square",
    color: colorCode,
  });

  const qrCode = new QRCodeStyling({
    width: 300,
    height: 300,
    data: `${qrCodeData.htmlUrl}?source=QR`,
    image: qrCodeData.logoUrl,
    margin: 0,
    dotsOptions: {
      color: colorCode,
      type: "square",
    },
    imageOptions: {
      crossOrigin: "anonymous",
      margin: 0,
    },
  });

  useEffect(() => {
    if (ref?.current) qrCode.append(ref.current);
  }, [ref, qrSettings]);

  useEffect(() => {
    qrCode.update({
      image: qrSettings.displayLogo ? qrCodeData.logoUrl : "",
      dotsOptions: {
        ...qrCode._options.dotsOptions,
        color: qrSettings.color,
        type: qrSettings.pattern,
      },
    });
  }, [qrSettings]);

  const onDownload = () => {
    qrCode.download({
      extension: ext.value,
      name: qrCodename,
    });
  };

  return (
    <div>
      <Formik enableReinitialize initialValues={qrSettings} onSubmit={() => {}}>
        {({ values, setFieldValue }) => (
          <Form className="form">
            {/* Logo  */}
            <div className="row mb-4">
              <label className="col-lg-4 col-form-label fw-semibold fs-6">
                Display Logo
              </label>

              <div className="col-lg-8 d-flex align-items-center">
                <div className="form-check form-check-solid form-switch form-check-custom fv-row form-switch-sm">
                  <Field
                    className="form-check-input"
                    type="checkbox"
                    id="displayLogo"
                    name="displayLogo"
                    checked={values.displayLogo}
                    onChange={(e: any) => {
                      setQrSettings({
                        ...qrSettings,
                        displayLogo: e.target.checked,
                      });
                      setFieldValue("displayLogo", e.target.checked);
                    }}
                  />
                  <label
                    className="form-check-label"
                    htmlFor="displayLogo"
                  ></label>
                </div>
              </div>
            </div>
            {/* Color */}
            <div className="mb-4 row">
              <label className="col-lg-4 col-form-label fw-semibold fs-6">
                Color
              </label>

              <div className=" col-lg-8">
                <Field
                  default={values.color}
                  type="color"
                  name="color"
                  onChange={(e: any) => {
                    setQrSettings({ ...qrSettings, color: e.target.value });
                    setFieldValue("color", e.target.value);
                  }}
                  className="form-control  min-h-40px form-control-solid input-focus-border-line w-75px"
                />
              </div>
            </div>
            {/* Pattern */}
            <div className="row mb-4">
              <label className="col-lg-4 col-form-label fw-semibold fs-6">
                Pattern
              </label>

              <div className="col-lg-8">
                <Select
                  options={qrPatternOptions}
                  defaultValue={{ value: "square", label: "Square" }}
                  onChange={(selected: any) => {
                    setQrSettings({ ...qrSettings, pattern: selected.value });
                    setFieldValue("pattern", selected.value);
                  }}
                />
              </div>
            </div>
          </Form>
        )}
      </Formik>
      <div ref={ref} className="d-flex justify-content-center mb-4" />
      <div className="d-flex justify-content-center gap-4">
        <button
          className="btn btn-sm btn-primary"
          type="button"
          onClick={onDownload}
        >
          Download
        </button>

        {/* Download options png, svg, webp, jpeg */}
        {/* <Select
          placeholder=""
          options={qrExtension}
          defaultValue={ext}
          onChange={(selected: any) => setExt(selected)}
        /> */}
      </div>
    </div>
  );
};
