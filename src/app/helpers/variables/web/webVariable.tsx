import * as Yup from "yup";
import { getCorrectLinkUrl } from "../../helperFunction";
export const ckEditorToolbar = [
  "undo",
  "redo",
  "|",
  "heading",
  "|",
  "bold",
  "italic",
  "|",
  "link",
  "imageUpload",
  "uploadPdf",
  "insertTable",
  "blockQuote",
  "mediaEmbed",
  "|",
  "bulletedList",
  "numberedList",
  "|",
  "indent",
  "outdent",
  "|",
  "htmlEmbed",
];

export const webFormValidationSchema = Yup.object().shape({
  // Business Details
  logo: Yup.string().required("Logo is required"),
  siteTitle: Yup.string().required("Site Title is required"),
  keyLine: Yup.string().required("Key Line is required"),
  favicon: Yup.string().required("Favicon is required"),
  description: Yup.string().required("Description is required"),
  address1: Yup.string().required("Address Line 1 is required"),
  address2: Yup.string().required("Address Line 2 is required"),
  postalCode: Yup.string().required("Address Line 3 is required"),
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  mobileNumber: Yup.string().required("Mobile Number number is required"),
  // .matches(/^[0-9]{10}$/, "Invalid mobile number"),

  // Footer
  copyright: Yup.string().required("Copyright Text is required"),

  // Social Media
  youTube: Yup.string().test(
    "checkUrl",
    "Incorrect URL Format",
    function (value) {
      if (value != undefined) {
        return getCorrectLinkUrl(value);
      }
      return true;
    }
  ),
  whatsApp: Yup.string().test(
    "checkUrl",
    "Incorrect URL Format",
    function (value) {
      if (value != undefined) {
        return getCorrectLinkUrl(value);
      }
      return true;
    }
  ),
  instagram: Yup.string().test(
    "checkUrl",
    "Incorrect URL Format",
    function (value) {
      if (value != undefined) {
        return getCorrectLinkUrl(value);
      }
      return true;
    }
  ),
  linkedIn: Yup.string().test(
    "checkUrl",
    "Incorrect URL Format",
    function (value) {
      if (value != undefined) {
        return getCorrectLinkUrl(value);
      }
      return true;
    }
  ),
  twitter: Yup.string().test(
    "checkUrl",
    "Incorrect URL Format",
    function (value) {
      if (value != undefined) {
        return getCorrectLinkUrl(value);
      }
      return true;
    }
  ),
  googleMap: Yup.string().test(
    "checkUrl",
    "Incorrect URL Format",
    function (value) {
      if (value != undefined) {
        return getCorrectLinkUrl(value);
      }
      return true;
    }
  ),
  facebook: Yup.string().test(
    "checkUrl",
    "Incorrect URL Format",
    function (value) {
      if (value != undefined) {
        return getCorrectLinkUrl(value);
      }
      return true;
    }
  ),

  // About
  aboutPageSlug: Yup.string().required("Page Slug is required"),
  aboutPageTitle: Yup.string().required("Page Title is required"),
  aboutImage1: Yup.string().required("Main Section Image is required"),
  aboutDesc1: Yup.string().required("Main Section Description is required"),
  aboutTitle1: Yup.string().required("Main Section is required"),

  // Home
  homeImage: Yup.string().required("Image is required"),
  homeTitle: Yup.string().required("Title is required"),
  counterTitle: Yup.string().required("Counter Title is required"),
  homePageSlug: Yup.string().required("Page Slug is required"),
  homePageTitle: Yup.string().required("Page Title is required"),

  // contact
  contactPageSlug: Yup.string().required("Page Slug is required"),
  contactPageTitle: Yup.string().required("Page Title is required"),
  contactTitle: Yup.string().required("Title is required"),

  // gallery
  galleryPageSlug: Yup.string().required("Page Slug is required"),
  galleryPageTitle: Yup.string().required("Page Title is required"),
});

export const allRequiredFields: Array<string> = [
  "logo",
  "siteTitle",
  "keyLine",
  "favicon",
  "description",
  "email",
  "mobileNumber",
  "address1",
  "address2",
  "postalCode",
  "homeTitle",
  "homeImage",
  "homePageSlug",
  "homePageTitle",
  "aboutPageSlug",
  "aboutPageTitle",
  "aboutTitle1",
  "aboutDesc1",
  "aboutImage1",
  "contactPageSlug",
  "contactPageTitle",
  "galleryPageSlug",
  "galleryPageTitle",
  "copyright",
];
export const homeRequiredFields: Array<string> = [
  "homeTitle",
  "homeImage",
  "homePageSlug",
  "homePageTitle",
];
export const busDetailRequiredFields: Array<string> = [
  "logo",
  "siteTitle",
  "keyLine",
  "favicon",
  "description",
  "email",
  "mobileNumber",
  "address1",
  "address2",
  "postalCode",
];
export const aboutRequiredFields: Array<string> = [
  "aboutPageSlug",
  "aboutPageTitle",
  "aboutTitle1",
  "aboutDesc1",
  "aboutImage1",
];
export const contactRequiredFields: Array<string> = [
  "contactPageSlug",
  "contactPageTitle",
];
export const galleryRequiredFields: Array<string> = [
  "galleryPageSlug",
  "galleryPageTitle",
];
export const footerRequiredFields: Array<string> = ["copyright"];

export const subscriberTableHeader = [
  {
    class: "w-50",
    title: "Email",
    id: "email",
    columnName: "emailAddress",
  },
  {
    class: "w-50",
    title: "Date",
    id: "date",
    columnName: "date",
  },
];
