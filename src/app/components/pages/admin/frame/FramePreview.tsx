import React, { Fragment, useEffect, useRef, useState } from "react";
import {
  getFieldWidth,
  replaceImage,
} from "../../../../helpers/helperFunction";
import defaultImage from "/media/svg/files/blank-image.svg";
import { frameInputField } from "./frameHelper";

interface Props {
  userFrameData: any;
  uploadFile: any;
  fontListData: any;
  height?: number;
  width?: number;
}

const FramePreview: React.FC<Props> = ({
  userFrameData,
  uploadFile,
  fontListData,
  height,
  width
}) => {
  const divRef = useRef<any>(null);
  const imgRef = useRef<any>();
  const dummyRef = useRef<any>();
  const [frameData, setFrameData] = useState<any>();

  function updateSize() {
    if (divRef.current) {
      const divWidth = divRef.current.getBoundingClientRect().width-2;
      setFrameData(
        frameInputField.reduce((acc: any, field: any) => {
          acc[field.actual] = getTextData(
            userFrameData[field.actual],
            divWidth
          );
          return acc;
        }, {})
      );
    }
  }

  const getTextData = (data: any, divWidth: any) => {
    const newData = {
      ...data,
      size: Number(data?.size) * (divWidth / 500),
      hx: (Number(data?.hx) * (divWidth / 500)).toFixed(0),
      y: (Number(data?.y) * (divWidth / 500)).toFixed(0),
      x: (Number(data?.x) * (divWidth / 500)).toFixed(0),
    };
    return newData;
  };

  useEffect(() => {
    if (divRef.current) {
      updateSize();
    }
  }, [divRef.current, userFrameData]);

  function getXCordinate(
    x: any,
    fontfamily: string,
    size: any,
    align: "Left" | "Right" | "Center" = "Left",
    fieldName: string,
    value: string
  ) {
    const actualWidth = getFieldWidth(fontfamily, size, value);

    if (align === "Right") {
      const divWidth = divRef?.current?.getBoundingClientRect().width;
      return divWidth - x - actualWidth;
      // 500 - Number(x) - (Number(xx.x) + Number(xx.fieldWidth));
    } else if (align === "Center") {
      const divWidth = divRef?.current?.getBoundingClientRect().width;
      if (fieldName === "Company Logo") {
        const imgWidth = dummyRef?.current?.getBoundingClientRect().width;
        return divWidth / 2 - imgWidth / 2;
      }
      return divWidth / 2 - actualWidth / 2;
    } else {
      return x;
    }
  }

  const getFontFamilyById = (fontId: number) => {
    const fontFamily = fontListData?.fontList?.data?.find(
      (font: any) => font.id === fontId
    );
    return fontFamily?.name;
  };

  return (
    <div
      className={`template-parent-div-background border border-gray-400`}
      style={{
        width: width ? width : "100%",
        height: height ? height : `100%`,
        aspectRatio: "1/1",
        backgroundImage: uploadFile
          ? `url("${uploadFile}")`
          : `url(${defaultImage})`,
        boxSizing : "unset"
      }}
      ref={divRef}
    >
      {frameInputField.map((field: any, index: number) => {
        const property = frameData && frameData[field.actual];
        const distanceFromRight = getXCordinate(
          Number(property?.hx),
          getFontFamilyById(
            property?.fontFamilyId && Number(property?.fontFamilyId)
          ),
          property?.size,
          property?.preference,
          field.display,
          property?.value
        );
        return (
          <Fragment key={index}>
            {frameData && (
              <img
                src={frameData?.logo?.value}
                style={{ height: frameData?.logo?.size, opacity: "0" }}
                ref={dummyRef}
              />
            )}
            <>
              {field.actual === "logo" ? (
                <div
                  style={{
                    height: `${property?.size && property?.size}px`,
                    position: "absolute",
                    top: `${property?.y && property?.y}px`,
                    [field.actual === "logo" && property?.preference === "Right"
                      ? "right"
                      : "left"]: `${
                      field.actual === "logo" &&
                      property?.preference === "Right"
                        ? property?.hx
                        : distanceFromRight
                    }px`,
                  }}
                  className={property?.isDisplay ? "" : "hidden"}
                  ref={imgRef}
                >
                  <img
                    src={property?.value}
                    alt="Logo"
                    id="Logo"
                    className="fit-image-edit"
                    draggable={false}
                    onError={(error: any) => replaceImage(error)}
                  />
                </div>
              ) : (
                <div
                  style={{
                    fontSize: `${property?.size && property?.size}px`,
                    fontFamily: `${getFontFamilyById(
                      property?.fontFamilyId && Number(property?.fontFamilyId)
                    )}`,
                    color: property?.color && property?.color,
                    position: "absolute",
                    top: `${property?.y && property?.y}px`,
                    ["left"]: `${distanceFromRight}px`,
                    lineHeight: `${property?.size && Number(property?.size)}px`,
                  }}
                  className={`overlap-text ${
                    property?.isDisplay ? "" : "hidden"
                  }`}
                  id={property?.value}
                >
                  {property?.value}
                </div>
              )}
            </>
          </Fragment>
        );
      })}
    </div>
  );
};

export default FramePreview;
