import { ErrorMessage, Field, useFormikContext } from "formik";
import { InputImage } from "../../../common/InputImage/InputImage";
import Counter from "./Counter";
import BannerSlider from "./BannerSlider";
import ImageSlider from "../Slider/LogoSlider";
import SeoFields from "../SeoFields";

export interface props {
  values: any;
  setFieldValue: any;

  onChangeFun: Function;
  errors: any;
  touched: any;
}
const Home: React.FC<props> = ({
  values,
  setFieldValue,

  onChangeFun,
  errors,
  touched,
}) => {
  const { setTouched } = useFormikContext();
  return (
    <>
      {/* Title */}
      <div className="row mb-6">
        <label className="col-lg-4 col-form-label fw-bold fs-6 required">
          Title
        </label>
        <div className="col-lg-8 fv-row">
          <Field
            type="text"
            name={`homeTitle`}
            className={`form-control form-control-lg form-control-solid input-focus-border-line ${
              touched["homeTitle"] &&
              errors["homeTitle"] &&
              "is-invalid inValidBorder"
            }`}
            placeholder={`Title`}
          />
          <div className="fv-plugins-message-container">
            <ErrorMessage
              name={`homeTitle`}
              component="div"
              className="fv-help-block"
            />
          </div>
        </div>
      </div>

      {/* Image */}
      <div className="row mb-6">
        <label className="col-lg-4 col-form-label fw-bold fs-6 required">
          Image
        </label>
        <div className="col-lg-8">
          <InputImage
            name={`homeImage`}
            disabled={false}
            setFieldValue={setFieldValue}
            onChangeFun={onChangeFun}
            defaultValue={values.homeImage}
            acceptableFileType={".jpg, .jpeg"}
            onBlur={() => {
              setTouched({ ...touched, homeImage: false });
            }}
          />
          <div className="fv-plugins-message-container">
            <ErrorMessage
              name={`homeImage`}
              component="div"
              className="fv-help-block"
            />
          </div>
        </div>
      </div>

      {/* Tag Line */}
      <div className="row mb-6">
        <label className="col-lg-4 col-form-label fw-bold fs-6">Tag Line</label>
        <div className="col-lg-8 fv-row">
          <Field
            type="text"
            name={`tagLine`}
            className={`form-control form-control-lg form-control-solid input-focus-border-line ${
              touched["tagLine"] &&
              errors["tagLine"] &&
              "is-invalid inValidBorder"
            }`}
            placeholder={`Tag Line`}
          />
        </div>
      </div>

      {/* Banner Slider */}
      <BannerSlider />

      {/* Counter */}
      <Counter errors={errors} touched={touched} />

      {/* Logo Slider */}
      <ImageSlider />

      <SeoFields
        titleField="homePageTitle"
        descField="homePageDesc"
        keywordField="homePageKeyword"
        slugField="homePageSlug"
        disableSlug
        disableTitle
      />
    </>
  );
};

export default Home;
