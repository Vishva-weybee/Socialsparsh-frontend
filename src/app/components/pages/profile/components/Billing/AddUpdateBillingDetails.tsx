import React from "react";
import { ErrorMessage, Field, useFormikContext } from "formik";
import clsx from "clsx";

export interface props {
    values: any;
    errors: any;
    touched: any;
    setFieldValue: any;
    disableInput: any;
}

const AddUpdateBillingDetails: React.FC<props> = ({
    values,
    setFieldValue,
    disableInput,
    errors,
    touched,
}) => {
    const { setFieldTouched } = useFormikContext();
    return (
        <div>
            {/* Company Name */}
            <div className="mb-6 row">
                {
                    <label className="col-lg-4 col-form-label fw-bold fs-6 required">
                        Billing Name
                    </label>
                }
                <div className="col-lg-8">
                    <Field
                        type={"text"}
                        name={`brandInfo.billingName`}
                        className={clsx("form-control form-control-solid")}
                        placeholder={"Company Name"}
                        onBlur={() => {
                            setFieldValue(
                                `brandInfo.billingName`,
                                values.brandInfo.billingName?.trim()
                            );
                        }}
                    />
                    <div className="fv-plugins-message-container">
                        <ErrorMessage
                            name={`brandInfo.billingName`}
                            component="div"
                            className="fv-help-block"
                        />
                    </div>
                </div>
            </div>
            {/* GST Number */}
            <div className="mb-6 row">
                <label className="col-lg-4 col-form-label fw-bold fs-6">
                    GST Number
                </label>

                <div className=" col-lg-8">
                    <Field
                        type={"text"}
                        name={`brandInfo.gstNumber`}
                        className={clsx("form-control form-control-solid text-uppercase")}
                        placeholder={"GST Number"}
                        onBlur={() => {
                            setFieldValue(
                                "brandInfo.gstNumber",
                                values?.brandInfo?.gstNumber?.toUpperCase()
                            );
                            setFieldTouched(`brandInfo.gstNumber`, true);
                        }}
                    />
                    <div className="fv-plugins-message-container">
                        <ErrorMessage
                            name={`brandInfo.gstNumber`}
                            component="div"
                            className="fv-help-block"
                        />
                    </div>
                </div>
            </div>

        </div>
    );
};

export default AddUpdateBillingDetails;
