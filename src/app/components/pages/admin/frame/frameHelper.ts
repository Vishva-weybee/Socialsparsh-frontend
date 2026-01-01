export interface InputFieldModel {
  isDisplay: boolean;
  fontFamilyId: number | null;
  fontFamilyName: string;
  x: number;
  y: number;
  size: number;
  color: string | null;
  preference: "Left" | "Right" | "Center";
  hx: number;
}

export interface frameDataModel {
  id: number;
  frameId: number;
  frameImageURL: any;
  isDefault: boolean;
  users: string[];
  logo: InputFieldModel;
  companyName: InputFieldModel;
  email: InputFieldModel;
  mobileNumber: InputFieldModel;
  // description: InputFieldModel;
  website: InputFieldModel;
  address: InputFieldModel;
}

export interface frameInputFieldModel {
  display: string;
  actual: string;
  value?: string;
}

export const frameInputField: frameInputFieldModel[] = [
  { display: "Company Logo", actual: "logo" },
  { display: "Company Name", actual: "companyName" },
  { display: "Company Email", actual: "email" },
  { display: "Mobile Number", actual: "mobileNumber" },
  // { display: "Description", actual: "description" },
  { display: "Website", actual: "website" },
  { display: "Address", actual: "address" },
];

export const frameInitialValues: frameDataModel = {
  id: 0,
  frameId: 0,
  frameImageURL: "",
  isDefault: false,
  users: [],
  logo: {
    fontFamilyId: null,
    fontFamilyName: "Poppins",
    isDisplay: true,
    x: 10.0,
    y: 10.0,
    size: 100,
    color: null,
    preference: "Left",
    hx: 10.0,
  },
  companyName: {
    fontFamilyId: 1,
    fontFamilyName: "Poppins",
    isDisplay: false,
    x: 10.0,
    y: 30.0,
    size: 10,
    color: "#000000",
    preference: "Left",
    hx: 10.0,
  },
  email: {
    fontFamilyId: 1,
    fontFamilyName: "Poppins",
    isDisplay: false,
    x: 10.0,
    y: 50.0,
    size: 10,
    color: "#000000",
    preference: "Left",
    hx: 10.0,
  },
  mobileNumber: {
    fontFamilyId: 1,
    fontFamilyName: "Poppins",
    isDisplay: false,
    x: 10.0,
    y: 70.0,
    size: 10,
    color: "#000000",
    preference: "Left",
    hx: 10.0,
  },
  // description
  website: {
    fontFamilyId: 1,
    fontFamilyName: "Poppins",
    isDisplay: false,
    x: 10.0,
    y: 90.0,
    size: 10,
    color: "#000000",
    preference: "Left",
    hx: 10.0,
  },
  address: {
    fontFamilyId: 1,
    fontFamilyName: "Poppins",
    isDisplay: false,
    x: 10.0,
    y: 110.0,
    size: 10,
    color: "#000000",
    preference: "Left",
    hx: 10.0,
  },
};
