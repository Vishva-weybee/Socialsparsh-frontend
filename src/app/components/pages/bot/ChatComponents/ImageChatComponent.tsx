import React, { useEffect, useMemo, useRef, useState } from "react";
import placeHolderImage from "@assets/images/blank-image.svg";
import { replaceImage } from "../../../../helpers/helperFunction";

export interface InputImageProps {
  acceptableFileType?: string;
  validate?: any;
  setFieldValue?: any;
  refrence?: any;
  disabled: boolean;
  label?: any;
  onChangeFun?: Function;
  isDeletable?: boolean;
  deleteFun?: Function;
  setIsImageEdit?: any;
  targetComponent?: any;
  setCustomeMessageIsValid?: any;
}

export const ImageChatComponent: React.FC<InputImageProps> = ({
  validate,
  setFieldValue,
  refrence,
  disabled,
  label,
  onChangeFun,
  isDeletable,
  deleteFun,
  setIsImageEdit,
  setCustomeMessageIsValid,
  targetComponent,
}) => {
  const [preview, setPreview] = useState(undefined as any);

  const editRef = useRef<HTMLLabelElement>(null);

  const defaultValue = useMemo(() => {
    if (targetComponent && targetComponent.imageOrFilePath) {
      return targetComponent.imageOrFilePath;
    }
  }, [targetComponent]);

  const base64ToImage = (val: any) => {
    setIsImageEdit && setIsImageEdit(true);
    const reader = new FileReader();
    reader.readAsDataURL(val);
    reader.onload = () => {
      setPreview(reader.result);
    };
  };

  useEffect(() => {
    setPreview(undefined);
    if (defaultValue && typeof defaultValue == "object") {
      base64ToImage(defaultValue);
    }
  }, [defaultValue]);

  const handleChange = (e: any) => {
    const file = e.currentTarget.files[0];
    const allowedExtensions = /(\.jpg|\.jpeg|\.png)$/i;

    if (file) {
      if (!allowedExtensions.exec(file.name)) {
        setCustomeMessageIsValid({
          componentTypeId: targetComponent.componentTypeId,
          frontendId: targetComponent.frontendId,
          isValid: false,
          message: "Not Valid Image Format",
        });
        return;
      } else {
        setCustomeMessageIsValid(undefined);
      }

      base64ToImage(file);
      if (setFieldValue) {
        setFieldValue(name, file);
      }
      onChangeFun && onChangeFun(e);
    }
  };

  const handleRemove = () => {
    setPreview(undefined);
  };

  return (
    <>
      <div className="custom-image-input-container">
        {label ? (
          <div className="label">
            <label className="col-form-label required fw-bold head5">
              {label}
            </label>
          </div>
        ) : (
          ""
        )}
        <div className="">
          <div
            id="kt_image_5"
            className="image-input image-input-empty image-input-outline custom-image-input-wrapper shadow-sm"
            style={{
              backgroundImage: `url(${
                !preview
                  ? defaultValue
                    ? defaultValue
                    : placeHolderImage
                  : preview
              })`,
            }}
          >
            <img
              className="image-input-wrapper custom-img-bg-wrapper"
              // style={{
              //   backgroundImage: `url(${!preview ? (defaultValue ? defaultValue : placeHolderImage) : preview})`,
              // }}
              src={`${
                !preview
                  ? defaultValue
                    ? defaultValue
                    : placeHolderImage
                  : preview
              }`}
              onError={(err: any) => replaceImage(err)}
            ></img>

            <label
              className={`btn btn-icon btn-circle border border-grey-100 custom-image-input-label ${
                disabled
                  ? "bg-light-dark"
                  : "bg-light-secondary btn-active-color-primary"
              } custom-input-image-icon`}
              data-action="change"
              data-toggle="tooltip"
              data-original-title="Change avatar"
              title="Add Image"
              ref={editRef}
            >
              <span className="custom-image-input-edit">
                <i className="fa fa-pen"></i>
              </span>
              <input
                type="file"
                className={`custom-image-input-file`}
                name={"bot-image"}
                accept="image/*"
                value={undefined}
                onChange={handleChange}
                disabled={disabled}
                // "Refrence" : it will be needed if we wish to reset the form then we must have to provide the refrence to this compo and then manage reset function manually (if Formik Reset don't work)
              />
              <input type="hidden" name="profile_avatar_remove" />
            </label>

            {isDeletable && deleteFun ? (
              <span
                className={`btn btn-icon btn-circle btn-shadow custom-image-input-remove ${
                  disabled
                    ? "bg-light-dark"
                    : "bg-white btn-active-color-danger"
                } custom-input-image-icon`}
                data-action="remove"
                data-toggle="tooltip"
                data-original-title="Remove avatar"
                title="remove"
                onClick={() => deleteFun()}
              >
                <i className="fa-solid fa-close"></i>
              </span>
            ) : (
              ""
            )}
          </div>
        </div>
      </div>
      {/* {isNotValidImage && 
        <div className="p-1">
          <span className='text-danger p1'>Not Valid Image Format</span>
        </div>
      } */}
    </>
  );
};
