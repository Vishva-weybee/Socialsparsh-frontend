import { getCorrectLinkUrl } from "@src/app/helpers/helperFunction";
import { string, object, array, number } from "yup";
import { platformModal } from "./helper";
import ContactInformation from "./FormComponents/ContactInformation";
import SocialInformation from "./FormComponents/SocialInformation";
import BusinessInformation from "./FormComponents/BusinessInformation";
import { FormikErrors, FormikValues } from "formik";

export const cardValidationSchema = object({
  cardName: string().trim().required("Card Name is required"),
  companyName: string()
    .trim()
    .test("test", "Company Name is required", function (value) {
      if (!value) return false;
      else return true;
    }),
  firstName: string().trim().required("First Name is required"),
  lastName: string().trim().required("Last Name is required"),
  socialMediaLinks: array().of(
    object().shape({
      type: number().required("Type is required"),
      link: string()
        .required("Link is required")
        .trim()
        .test({
          name: "required-without-filePath",
          test: function (value) {
            return getCorrectLinkUrl(value);
          },
          message: "Incorrect url format",
        }),
    })
  ),
  customButtons: array().of(
    object().shape({
      name: string().required("Button Name is required"),
      type: number().required("Select Button Type"),
      link: string()
        .nullable()
        .trim()
        .test({
          name: "check-link",
          test: function (value) {
            if (this.parent.type === 1) {
              if (value != undefined && value !== "") {
                return true;
              } else return false;
            } else return true;
          },
          message: "Button Link is required",
        }),

      file: string()
        .trim()
        .nullable()
        .test({
          name: "check-file",
          test: function (value) {
            if (this.parent.type === 2) {
              if (value != undefined && value !== null && value !== "") {
                return true;
              } else return false;
            } else return true;
          },
          message: "File is required",
        }),
    })
  ),
  companyPhoneNumber: string()
    .trim()
    .matches(/^[+0-9 -]+$/, "Invalid Phone Number"),
  customSection: array().of(
    object()
      .shape({
        title: string(),
        description: string(),
        images: array().of(
          object().shape({
            id: number(),
            img: string(),
          })
        ),
      })
      .test(
        "has-at-least-one-property",
        "Custom Section is required",
        function (value) {
          return (
            !!value.title ||
            !!value.description ||
            (value.images && value.images.length > 0)
          );
        }
      )
  ),
});

export const handleScrollToElement = (id: string) => {
  const element = document.getElementById(id);
  element?.scrollIntoView({
    block: "center",
    behavior: "smooth",
    inline: "nearest",
  });
};

export const scrollToIframeElem = (id: string) => {
  const iframe = document.getElementById("card-preview") as HTMLIFrameElement;
  const element =
    iframe?.contentWindow && iframe.contentWindow.document.getElementById(id);

  if (element) {
    element.scrollIntoView({
      block: "center",
      behavior: "smooth",
      inline: "nearest",
    });
  }
};

export type createCardProps = {
  addCardDataDispatch: Function;
  getCardData: Function;
  updateCardData: Function;
  fontListData: any;
  getFontDispatch: Function;
  cardInfo: any;
  getBrandInformationDispatch: Function;
  brandInfo: any;
  loading: boolean;
  createError: any;
  getCopyCardData:Function
};

export interface CardFormValues {
  cardName: string;
  companyName: string;
  website: string;
  companyEmail: string;
  companyEmail2: string;
  companyPhoneNumber: string | number;
  companyPhoneNumber2: string | number;
  email: string;
  email2: string;
  phoneNumber: string;
  phoneNumber2: string;
  displayBorder: boolean;
  bannerImage: any;
  bannerUrl: string;
  customSection: {
    title: string;
    description: string;
    images: [];
    id: number | string;
    viewType: string | number;
    ref: string;
  }[];
  customButtons: {
    id: number | string;
    name: string;
    type: string;
    file: null;
    fileName: string;
    link: "";
    buttonStyle: string;
  }[];
  socialIconTheme: number | null;
  socialIconsStyle: number | null;
  buttonStyle: string;
  headerStyle: string;
  sequence: string;
  businessAddress: string;
  businessDescription: string;
  firstName: string;
  lastName: string;
  designation: string;
  socialMediaLinks: platformModal[];
  colorCode: string;
  secondaryColor: string;
  logoImage: any;
  theme: any;
  fonts: any;
  secondaryFont: any;
  htmlURL: string;
  htmlContent: string;
  logoURL: string;
  logoSize: string | number;
  showBusinessInfo: boolean;
  showPersonalInfo: boolean;
  isBusinessCard: any;
  id?: number;
  ratio: any;
}

export const getCardComponent = (key: string) => {
  switch (key) {
    case "1":
      return {
        name: "Personal Information",
        component: <ContactInformation />,
      };
    case "2":
      return {
        name: "Social Information",
        component: <SocialInformation />,
        id: "2",
      };
    case "3":
      return {
        name: "Business Information",
        component: <BusinessInformation />,
      };
    default:
      break;
  }
};

export const focusInputWithErr = (inputType: string, name: string) => {
  const input: any = document.querySelector(`${inputType}[name="${name}"]`);

  if (input) {
    setTimeout(function () {
      input.focus();
    }, 0);
  }
};

export const cardInitialValues = {
  companyName: "",
  companyPhoneNumber: "",
  companyPhoneNumber2: "",
  companyEmail: "",
  companyEmail2: "",
  phoneNumber: "",
  phoneNumber2: "",
  email: "",
  email2: "",
  displayBorder: false,
  bannerImage: null,
  bannerUrl: "",
  customSection: [],
  customButtons: [],
  socialIconsStyle: 1,
  socialIconTheme: 1,
  buttonStyle: "1",
  businessAddress: "",
  firstName: "",
  lastName: "",
  website: "",
  businessDescription: "",
  designation: "",
  socialMediaLinks: [],
  secondaryColor: "#ffffff",
  colorCode: "#ae02d4",
  logoImage: null,
  theme: "2",
  fonts: "Roboto",
  secondaryFont: "Roboto",
  htmlContent: "",
  htmlURL: "",
  logoURL: "",
  cardName: "",
  logoSize: "13",
  showPersonalInfo: false,
  showBusinessInfo: true,
  isBusinessCard: "1",
  headerStyle: "1",
  sequence: "1,2,3,CB,CS",
  ratio: null,
};

export const getError = (errors: FormikErrors<FormikValues>) => {
  const errKeys = Object.keys(errors);
  const errArr = Object.entries(errors);
  const fNameErr = errKeys.includes("firstName");
  const lNameErr = errKeys.includes("lastName");

  if ((fNameErr && lNameErr) || fNameErr) {
    const index = errKeys.findIndex((x: any) => x == "firstName");
    return errArr[index];
  } else if (lNameErr) {
    const index = errKeys.findIndex((x: any) => x == "lastName");
    return errArr[index];
  } else {
    return errArr[0];
  }
};
