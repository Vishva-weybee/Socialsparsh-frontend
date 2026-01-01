import { ErrorMessage, Field, useFormikContext } from "formik";
import React, { useEffect, useRef } from "react";
import { InputImage } from "../../common/InputImage/InputImage";
import SeoFields from "./SeoFields";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import Ai from "../../common/Ai";
import { useAppDispatch, useAppSelector } from "@src/app/hooks/hook";
import {
  getBrandInfoAction,
  getUserLocationAction,
} from "@src/app/reducers/onBoardingReducers/onboardingAction";
import { getCommaSeparatedString } from "@src/app/helpers/helperFunction";
import { isEmpty } from "lodash";
import { MyCustomUploadAdapterPlugin } from "@src/app/components/MyUploadAdapter";
import { ckEditorToolbar } from "@src/app/helpers/variables/web/webVariable";
import Editor from "ckeditor5-custom-build";

export interface props {
  values: any;
  setFieldValue: any;

  onChangeFun: Function;
  errors: any;
  touched: any;
}

const Contact: React.FC<props> = ({
  values,
  setFieldValue,
  onChangeFun,
  touched,
  errors,
}) => {
  const { setFieldError, setTouched } = useFormikContext();
  const brandInfo = useAppSelector((state) => state.addBrandInfoReducer.res);
  const locationList = useAppSelector(
    (state) => state.getUserLocationReducer.userLocationList
  );
  const dispatch = useAppDispatch();
  const editorRef = useRef<any>(null);
  
  useEffect(() => {
    dispatch(getUserLocationAction());
    dispatch(getBrandInfoAction());
  }, []);

  // Cleanup editor on unmount
  useEffect(() => {
    return () => {
      // CKEditor React wrapper handles destroy via Watchdog. Avoid double-destroy.
    };
  }, []);

  return (
    <>
      {/* Title */}
      <div className="row mb-6">
        <label className="col-lg-4 col-form-label fw-bold fs-6 ">Title</label>
        <div className="col-lg-8 fv-row">
          <Field
            type="text"
            name={`contactTitle`}
            className="form-control form-control-lg form-control-solid input-focus-border-line"
            placeholder={`Title`}
          />
          <div className="fv-plugins-message-container">
            <ErrorMessage
              name={`contactTitle`}
              component="div"
              className="fv-help-block"
            />
          </div>
        </div>
      </div>
      {/* Image */}
      <div className="row mb-6">
        <label className="col-lg-4 col-form-label fw-bold fs-6 ">Image</label>
        <div className="col-lg-8">
          <InputImage
            name={`contactImage`}
            disabled={false}
            setFieldValue={setFieldValue}
            onChangeFun={onChangeFun}
            defaultValue={values.contactImage}
            acceptableFileType={".jpg, .jpeg"}
          />
        </div>
      </div>
      {/* Description */}
      <div className="row mb-6">
        <label className="col-lg-4 col-form-label fw-bold fs-6 ">
          Description
        </label>
        <div className="col-lg-8 fv-row">
          {/* <Field
            as="textarea"
            name={`contactDescription`}
            className="form-control form-control-lg form-control-solid input-focus-border-line"
            row={50}
            placeholder={`Description`}
          /> */}
          <div style={{ position: "relative" }}>
            <CKEditor
              // @ts-ignore
              editor={Editor}
              config={{
                toolbar: ckEditorToolbar,
              }}
              data={values?.contactDescription}
              onChange={(event, editor) => {
                const data = editor.getData();
                setFieldValue(`contactDescription`, data);
              }}
              onReady={(editor) => {
                editorRef.current = editor;
                MyCustomUploadAdapterPlugin(editor);
              }}
            />

            <Ai
              callback={(e: string, meta_keywords: string) => {
                if (e.length > 0) {
                  setFieldValue(
                    "contactDescription",
                    e.replace(/(?:\r\n|\r|\n)/g, "<br>")
                  );
                }
              }}
              dataLossConfirm={!isEmpty(values?.contactDescription)}
              style={{
                bottom: 0,
                right: 0,
                position: "absolute",
              }}
              data={{
                context: values?.customPageTitle + " web Page Content",
                // one_line_explain: brandInfo?.data?.siteOneLineDescription,
                // company_type: brandInfo?.data?.businessType,
                // company_name: brandInfo?.data?.companyName,
                total_number_of_words: 400,
                // keywords: brandInfo?.data?.primary_keyword.join(", "),
                number_of_paragraphs: 5,
                // location: getCommaSeparatedString(locationList?.data, "name"),
                number_of_keywords: 5,
              }}
              field={[
                {
                  name: "extra_details",
                  type: "textarea",
                  placeholder: `Add More Details which you want to add in your contact page.`,
                  rows: 6,
                },
              ]}
              previewEdit={true}
              validateCallback={() => {
                // setFieldError("contactTitle", "Title is Required");
                setTouched({ contactTitle: true }, true);
              }}
              isValidationNeeded={
                values?.contactTitle === "" ||
                values?.contactTitle === undefined
              }
            />
          </div>
        </div>
      </div>

      <SeoFields
        titleField="contactPageTitle"
        descField="contactPageDesc"
        keywordField="contactPageKeyword"
        slugField="contactPageSlug"
      />
    </>
  );
};

export default Contact;
