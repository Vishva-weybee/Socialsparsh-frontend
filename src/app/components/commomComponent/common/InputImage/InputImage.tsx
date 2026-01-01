import { Field, useFormikContext } from "formik";
import React, { useEffect, useRef, useState } from "react";
import { replaceImage } from "../../../../helpers/helperFunction";
import placeHolderImage from "@assets/images/blank-image.svg";
import CropperModal from "../Modals/CropperModal";
import { string } from "yup";

export interface InputImageProps {
  name: string;
  acceptableFileType?: string;
  validate?: any;
  setFieldValue?: any;
  refrence?: any;
  disabled: boolean;
  label?: any;
  onChangeFun?: Function;
  isDeletable?: boolean;
  deleteFun?: Function;
  defaultValue?: any;
  setIsImageEdit?: any;
  isPreview?: boolean;
  crop?: boolean;
  isWeb?: boolean;
  onBlur?: Function;
  onFocus?: Function;
}

export const InputImage: React.FC<InputImageProps> = ({
  name,
  acceptableFileType = ".png, .jpg, .jpeg",
  validate,
  setFieldValue,
  refrence,
  disabled,
  label,
  onChangeFun,
  isDeletable,
  deleteFun,
  defaultValue,
  setIsImageEdit,
  isPreview,
  crop = false,
  isWeb = false,
  onBlur,
  onFocus,
}) => {
  const [preview, setPreview] = useState(undefined as any);
  const editRef = useRef<HTMLLabelElement>(null);
  const [show, setShow] = useState(false);
  const [image, setImage] = useState(defaultValue);
  const [imageName, setImageName] = useState();
  const [value, setValue] = useState<undefined | string>(undefined);

  useEffect(() => {
    if (!defaultValue) return;
    if (typeof defaultValue === "object") {
      setPreview(URL.createObjectURL(defaultValue));
    } else {
      setPreview(defaultValue);
    }
  }, [defaultValue]);

  const handleChange = (e: any) => {
    setValue("");
    setIsImageEdit && setIsImageEdit(true);
    const file = e.currentTarget.files[0];

    if (crop === true) {
      const reader = new FileReader();
      setImageName(file.name);
      reader.onload = () => {
        setImage(reader.result as any);
        if (isPreview !== false) {
          setPreview(reader.result);
        }
        setShow(true);
      };
      reader.readAsDataURL(file);
    } else {
      if (setFieldValue) {
        const reader = new FileReader();
        reader.onload = () => {
          if (isPreview !== false) {
            setPreview(reader.result);
          }
        };
        reader.readAsDataURL(file);
        setFieldValue(name, e.currentTarget.files[0]);
      }
      onChangeFun && onChangeFun(e, name, setFieldValue);
    }
  };

  const handleRemove = (e: any) => {
    setValue(undefined);
    isDeletable && deleteFun && deleteFun(e, name, setFieldValue);
    setPreview(undefined);
  };

  return (
    <>
      <CropperModal
        show={show}
        setShow={setShow}
        // values={values}
        image={image}
        callback={(data: string, file: any) => {
          try {
            setFieldValue?.(name, data);
            setPreview(data);
            setShow(false);
          } catch (error) {}
        }}
        imageName={imageName}
        isWeb={isWeb}
      />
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
        <div>
          <div
            id="kt_image_5"
            className="image-input image-input-empty image-input-outline custom-image-input-wrapper shadow-sm"
          >
            <img
              className="image-input-wrapper custom-img-bg-wrapper"
              // src={image}
              src={preview || placeHolderImage}
              alt="img"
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
              <Field
                type="file"
                className={`custom-image-input-file`}
                name={name}
                accept={acceptableFileType}
                validate={validate}
                value={value}
                onChange={handleChange}
                innerRef={editRef}
                disabled={disabled}
                onBlur={onBlur}
                onFocus={onFocus}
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
                title="Remove"
                onClick={(e: any) => handleRemove(e)}
              >
                <i className="fa-solid fa-close"></i>
              </span>
            ) : (
              ""
            )}
          </div>
        </div>
      </div>
    </>
  );
};
