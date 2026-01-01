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
  qr: InputFieldModel;
  companyLogo: InputFieldModel;
  companyName: InputFieldModel;
  name: InputFieldModel;
  mobileNumber: InputFieldModel;
}

export interface frameInputFieldModel {
  display: string;
  actual: string;
}

export const frameInputField: frameInputFieldModel[] = [
  { display: "Card QR", actual: "qr" },
  { display: "Company Logo", actual: "companyLogo" },
  { display: "Company Name", actual: "companyName" },
  { display: "Name", actual: "name" },
  { display: "Mobile Number", actual: "mobileNumber" },
];

export const frameInitialValues: frameDataModel = {
  id: 0,
  frameId: 0,
  frameImageURL: "",
  isDefault: false,
  qr: {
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
  companyLogo: {
    fontFamilyId: null,
    fontFamilyName: "Poppins",
    isDisplay: true,
    x: 20.0,
    y: 20.0,
    size: 100,
    color: null,
    preference: "Left",
    hx: 20.0,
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
  name: {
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
  }
};
