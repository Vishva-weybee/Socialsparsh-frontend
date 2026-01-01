export interface campaignTextFields {
  caption: string;
  font: string;
  color: string;
  size: string | number;
  x: number;
  y: number;
  align: "left" | "center" | "right";
  isDisplay: boolean;
  width: number;
  height: number | undefined;
  hx: number;
  isBold: boolean;
  isWrap : boolean;
}

export interface campaignImageFields {
  ImageType: "square" | "circle";
  ImageCaption: string;
  ImageHeight: string | number;
  ImageLength: string | number;
  ImageX: number | string;
  ImageY: number | string;
  Image: any;
  isDisplay: boolean;
  ImagePath: string;
}

export interface CampaignValueModel {
  campaignName: string;

  campaignImage: any;
  campaignImagePath: string;

  bannerImage: any;
  bannerImagePath: string;
  waterMark: boolean;
  imageType: "square" | "circle";
  // imageCaption: string;
  imageLength: number | string;
  imageHeight: number | string;
  imageX: number;
  imageY: number;
  isImageDisplay: boolean;

  txt1: campaignTextFields;
  txt2: campaignTextFields;
  txt3: campaignTextFields;

  url: string;
}

export const campaignInputField = [
  { display: "Image", type: "img", actual: "Image" },
  { display: "Text 1", type: "text", actual: "txt1" },
  { display: "Text 2", type: "text", actual: "txt2" },
  { display: "Phone Number", type: "text", actual: "txt3" },
];

export const campaignInitialValue: CampaignValueModel = {
  campaignName: "",

  campaignImage: "",
  campaignImagePath: "",

  bannerImage: "",
  bannerImagePath: "",
  waterMark: true,

  imageType: "square",
  // imageCaption: "Image",
  imageHeight: 100,
  imageLength: 100,
  imageX: 10,
  imageY: 10,
  isImageDisplay: false,

  txt1: {
    isDisplay: false,
    caption: "Text 1",
    size: 10,
    x: 10,
    y: 10,
    align: "left",
    color: "#000000",
    font: "Roboto",
    width: 50,
    height: undefined,
    hx: 10,
    isBold: true,
    isWrap : false
  },
  txt2: {
    isDisplay: false,
    caption: "Text 2",
    size: 10,
    x: 10,
    y: 10,
    align: "left",
    color: "#000000",
    font: "Roboto",
    width: 50,
    height: undefined,
    hx: 10,
    isBold: true,
    isWrap : false
  },
  txt3: {
    isDisplay: false,
    caption: "Phone Number",
    size: 10,
    x: 10,
    y: 10,
    align: "left",
    color: "#000000",
    font: "Roboto",
    width: 50,
    height: undefined,
    hx: 10,
    isBold: true,
    isWrap  : false
  },

  url: "",
};
