import {
  FormikHelpers,
  FormikState,
  FormikValues,
  useFormikContext,
} from "formik";
import { useEffect, useRef, useState } from "react";
import { getHtmlString } from "../helper";
import { CardFormValues } from "../cardVariables";

const Preview = () => {
  const {
    values,
  }: FormikState<CardFormValues> & FormikHelpers<CardFormValues> =
    useFormikContext();

  const [debouncedValue, setDebouncedValue] = useState(values);
  const iframeRef: any = useRef(null);

  const updateIframePosition = () => {
    const iframe = iframeRef.current?.contentWindow;
    const scrollY = iframe?.scrollY;

    setTimeout(() => {
      if (iframeRef.current && iframe) {
        iframe.scrollTo(0, scrollY);
      }
    }, 100);
  };

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(values);
    }, 450);

    return () => {
      clearTimeout(handler);
    };
  }, [values]);

  useEffect(() => {
    updateIframePosition();
  }, [debouncedValue]);

  return (
    <div className="flex-lg-row-auto d-flex justify-content-lg-end justify-content-center">
      <div className="card preview-card">
        <div
          className="preview-card-inner"
          style={{ backgroundColor: values.secondaryColor }}
        >
          <iframe
            id="card-preview"
            srcDoc={getHtmlString(debouncedValue)}
            width="100%"
            height="100%"
            ref={iframeRef}
          />
        </div>
      </div>
    </div>
  );
};
export default Preview;
