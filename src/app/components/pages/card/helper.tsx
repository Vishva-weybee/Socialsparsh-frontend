import { toast } from "react-toastify";
import {
  FACEBOOK_URL,
  INSTGRAM_URL,
  LINKEDIN_URL,
  MAP_URL,
  TWITTER_URL,
  WHATSAPP_URL,
  YOUTUBE_URL,
} from "@src/app/helpers/GlobalConstants";
import { DotType, FileExtension } from "qr-code-styling";
import { getFilledSocialIconPath, getOutlineSocialIconPath } from "./icons";
import { CardFormValues } from "./cardVariables";
import loader from "@assets/images/loading.gif";

export const SUPPORTED_FORMATS = [
  "image/jpg",
  "image/jpeg",
  "image/gif",
  "image/png",
];

export const showToastErrorMessage = (msg: any) => {
  toast.error(msg, {});
};
export const showToastSuccessMessage = (msg: any) => {
  toast.success(msg, {});
};

export interface platformModal {
  type: number;
  link: string;
  placeholder: string;
  url: string;
}

export const socialChannels = [
  {
    id: 1,
    name: "facebookLink",
    image: "/media/svg/brand-logos/facebook.svg",
    placeholder: `${FACEBOOK_URL}{username/pagename}`,
    url: FACEBOOK_URL,
  },
  {
    id: 2,
    name: "instagramLink",
    image: "/media/svg/brand-logos/instagram.svg",
    placeholder: `${INSTGRAM_URL}username`,
    url: INSTGRAM_URL,
  },
  {
    id: 3,
    name: "twitterLink",
    image: "/media/svg/brand-logos/X.svg",
    placeholder: `${TWITTER_URL}username`,
    url: TWITTER_URL,
  },
  {
    id: 4,
    name: "linkedinLink",
    image: "/media/svg/brand-logos/linkedin.svg",
    placeholder: `${LINKEDIN_URL}username`,
    url: LINKEDIN_URL,
  },
  {
    id: 5,
    name: "youtubeLink",
    image: "/media/svg/brand-logos/youtube.svg",
    placeholder: `${YOUTUBE_URL}phonenumber`,
    url: YOUTUBE_URL,
  },
  {
    id: 6,
    name: "googleMapLink",
    image: "/media/svg/brand-logos/google.svg",
    placeholder: `${MAP_URL}location`,
    url: MAP_URL,
  },
  {
    id: 7,
    name: "whatsappNumber",
    image: "/media/svg/brand-logos/whatsapp.svg",
    placeholder: `${WHATSAPP_URL}phonenumber`,
    url: WHATSAPP_URL,
  },
];

export const getFontFileName = (font: string) => {
  const temp = font?.split(" ").join("");
  return temp;
};

export const getPlaceholder = (type: any) => {
  switch (type) {
    case 1:
      return `${FACEBOOK_URL}{username/pagename}`;
    case 2:
      return `${INSTGRAM_URL}username`;
    case 3:
      return `${TWITTER_URL}username`;
    case 4:
      return `${LINKEDIN_URL}username`;
    case 6:
      return `${MAP_URL}location`;
    case 7:
      return `${WHATSAPP_URL}phonenumber`;
  }
};

// For html
export const getCorrectFlaticonOfSocialIcon = (type: number) => {
  switch (type) {
    case 1:
      return "https://card.socialsparsh.com/img/facebook.svg";

    case 2:
      return "https://card.socialsparsh.com/img/instagram.svg";

    case 3:
      return "https://card.socialsparsh.com/img/x.svg";

    case 4:
      return "https://card.socialsparsh.com/img/linkedin.svg";

    case 5:
      return "https://card.socialsparsh.com/img/youtube.svg";

    case 6:
      return "https://card.socialsparsh.com/img/google.svg";

    case 7:
      return "https://card.socialsparsh.com/img/whatsapp.svg";
  }
};

// In our site
export const getCorrectSocialIconImg = (type: number) => {
  switch (type) {
    case 1:
      return "/media/svg/brand-logos/facebook.svg";

    case 2:
      return "/media/svg/brand-logos/instagram.svg";

    case 3:
      return "/media/svg/brand-logos/X.svg";

    case 4:
      return "/media/svg/brand-logos/linkedin.svg";

    case 5:
      return "/media/svg/brand-logos/youtube.svg";

    case 6:
      return "/media/svg/brand-logos/google.svg";

    case 7:
      return "/media/svg/brand-logos/whatsapp.svg";
  }
};

export const getCorrectSocialMedia = (type: number) => {
  switch (type) {
    case 1:
      return "Facebook";
    case 2:
      return "Instagram";
    case 3:
      return "X";
    case 4:
      return "Linkedin";
    case 5:
      return "Youtube";
    case 6:
      return "Google";
    case 7:
      return "Whatsapp";
  }
};

// For pdf
export const getSocialIconsForPdf = (type: number) => {
  switch (type) {
    case 1:
      return "https://card.socialsparsh.com/img/facebook.png";

    case 2:
      return "https://card.socialsparsh.com/img/instagram.png";

    case 3:
      return "https://card.socialsparsh.com/img/x.png";

    case 4:
      return "https://card.socialsparsh.com/img/linkedin.png";

    case 5:
      return "https://card.socialsparsh.com/img/youtube.png";

    case 6:
      return "https://card.socialsparsh.com/img/google.png";

    case 7:
      return "https://card.socialsparsh.com/img/whatsapp.png";
  }
};

export const getImageAspectRatio = (imageUrl: string, callback: Function) => {
  const img = new Image();
  img.onload = function () {
    const width = img.width;
    const height = img.height;

    const aspectRatio = height / width;

    callback(aspectRatio);
  };
  img.src = imageUrl;
};

export const getHtmlString = (values: CardFormValues) => {
  const borderRadius =
    values.theme == "1" ? "50%" : values.theme == "3" ? "0.5rem" : "";
  const {
    id,
    colorCode,
    firstName,
    lastName,
    email,
    phoneNumber,
    designation,
    companyName,
    website,
    businessAddress,
    businessDescription,
    fonts,
    socialMediaLinks,
    companyPhoneNumber,
    companyEmail,
    showBusinessInfo,
    showPersonalInfo,
    secondaryColor,
    secondaryFont,
    logoSize,
    theme,
    phoneNumber2,
    companyPhoneNumber2,
    email2,
    companyEmail2,
    customButtons,
    customSection,
    bannerUrl,
    socialIconsStyle,
    socialIconTheme,
    logoURL,
    sequence,
    displayBorder,
    htmlURL,
    ratio,
  } = values;
  const borderColor = colorCode;
  const description = `${firstName} ${lastName} - ${companyName}${
    businessAddress ? " - " : ""
  }${businessAddress}${email ? `, Email: ${email}` : ""}${
    phoneNumber ? `, Mobile: ${phoneNumber}` : ""
  }`;

  const showSaveContact = () => {
    if (showBusinessInfo && showPersonalInfo) {
      return phoneNumber ||
        phoneNumber2 ||
        companyPhoneNumber ||
        companyPhoneNumber2
        ? true
        : false;
    } else if (showBusinessInfo) {
      return companyPhoneNumber || companyPhoneNumber2 ? true : false;
    } else if (showPersonalInfo) {
      return phoneNumber || phoneNumber2 ? true : false;
    } else {
      return false;
    }
  };

  // Remove line breaks
  const mBusinessAddress = businessAddress?.replaceAll(/(\r\n|\n|\r)/gm, "");
  // Replace ', ' or ',' with ';'
  const vBusinessAddress = mBusinessAddress?.replaceAll(/,\s*|,/g, ";");
  const vDesignation = designation?.replaceAll(/(\r\n|\n|\r)/gm, " ");

  const height = theme == "1" ? logoSize : ratio * Number(logoSize);
  const marginBottom = `${Number(height) / 2 - 0.25}rem`;
  const pInfoBb = phoneNumber || phoneNumber2 || email || email2;
  const bInfoBb =
    website ||
    companyPhoneNumber ||
    companyPhoneNumber2 ||
    companyEmail ||
    companyEmail2 ||
    businessAddress;

  const htmlString = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">        
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link rel="icon" type="image/png" href="${logoURL}" />
        <link href="https://fonts.googleapis.com/css2?family=${fonts}&family=${secondaryFont}&family=Inter&display=swap" rel="stylesheet">
        <script src="https://card.socialsparsh.com/js/fontawesome.js" crossorigin="anonymous"></script>
        <title>${firstName} ${lastName} - ${companyName}</title>
        <meta name="description" content="${description}" />
        <link rel="canonical" href="${htmlURL}" />
        <meta property="og:locale" content="en_US" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="${firstName} ${lastName} - ${companyName}" />
        <meta property="og:description" content="${description}" />
        <meta property="og:url" content="${htmlURL}" />
        <meta property="og:site_name" content="Social Sparsh" />
        <meta property="article:publisher" content="https://socialsparsh.com" />
        <meta property="og:image" content="${logoURL}" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@social_sparsh" />
        <meta name="robots" content="index, follow ">
        <style>
            body {
              background-color: ${colorCode};
              display: flex;
              justify-content: center;              
              min-height: 100vh;
              margin: 0;
              font-family: 'Inter', sans-serif;
              flex-direction: column;
              justify-content: space-between;
              align-items: center;
            }
            .font-style {
              font-family: ${fonts}, sans-serif;
            }
            .d-f {
              display: flex;
            }
            .f-c {
              flex-direction: column;
            }
            .jc-c {
              justify-content: center;
            }
            .jc-b {
              justify-content: space-between;
            }
            .jc-s {
              justify-content: start;
            }
            .ali-c {
              align-items: center;
            }
            .mb {
              margin-bottom: 10px !important;
            }
            .mb-4 {
              margin-bottom: 16px !important;
            }
            .mt {
              margin-top: 5px;
            }
            .break-text {
              word-wrap: break-word;
              word-break: break-word;
            }
            .icons {
              color: ${colorCode};
            }
            .icon-wrapper {
              border: 1px solid ${colorCode};
              border-radius: 50%;
            }
            .icon-pad {
              padding: 11px;
            }
            .head3 {
              font-weight: bold;
              font-size: 22px;
            }
            .head4 {
              font-weight: bold;
              font-size: 18px;
            }
            .text4 {
              font-size: 18px;
              color: #181c32;
            }
            .text5 {
              font-size: 14.5px;
              color: #181c32;
            }
            .text-deco {
              text-decoration: none;
              font-family: ${secondaryFont}, sans-serif
            }
            .sub-heading {
              padding: 0 0 16px;
              border-bottom: 1px solid #eff2f5;
              margin-bottom: 9.75px;
              text-align: center
            }
            .heading{
              text-align: center
            }
            .sub-heading p {
              padding: 0;
              margin: 0;
            }
            .b-none{
              border: none;
            }
            .border-separator {
              border-top: 1px dashed #eff2f5;
              margin: 10px 0;
            }
            .capitalize-text {
              text-transform: capitalize;
            }
            .f-gap-3 {
              gap: 16px;
            }
            .pointer {
              cursor: pointer;
            }
            .preview-container {
              width: 500px;
              padding: 0px 0px 6px 0px;
              background-color: ${secondaryColor};
              border-radius: 0;
              margin: 0 0 0 0;
            }
            .header {
              background-color: ${secondaryColor};
              padding: ${bannerUrl ? "0 0 1.25rem" : "1.25rem 0"} ;
            }
            .preview-name-container span:nth-child(1) {
              margin-right: 5px;
            }
            .preview-card::-webkit-scrollbar {
              display: none;
            }
            .preview-header {
              background-color: gray;
              padding: 2.5rem 0;
            }
            .fl-name {
              font-size: 18px;
              margin: 0 2px 0 2px;
            }
            .preview-designation {
              font-size: 18px;
            }
            .text-d-none{
              text-decoration: none;
            }
        
            .banner-img{          
              width: 100%;               
            }
            .logo-img{
              width:${logoSize}rem;                                    
              position: absolute;
              left:calc(50% - ${Number(logoSize) / 2}rem);
              bottom:-${marginBottom};
            }
            .banner-logo-container {
              margin-bottom: ${marginBottom};
              position: relative;
            }
            .logo-container{
              border: ${displayBorder ? `solid 2px ${borderColor}` : "none"};
              border-radius: ${borderRadius || 0};
              padding: ${
                displayBorder ? "10px" : "0"
              };                              
              height: auto;     
              margin: ${logoSize == 100 ? "0 16px" : 0};   
              ${
                theme == 1 ? "aspect-ratio: 1 / 1;" : null
              }                               
            }
            .preview-company-logo {              
              height: ${theme == 1 ? `auto` : "100%"};      
              width: 100%;                           
              border-radius: ${borderRadius || 0};
              object-fit: contain;    
              ${theme == 1 ? "aspect-ratio: 1 / 1;" : null}  
            }
            .contact-details-container {
              padding: 1rem;
            }
            .save-contact{
              float: right;
              cursor: pointer;
              position: fixed;
              z-index: 105;
              bottom: 30px;
              right: calc(100vw - 50% - 235px);
            }
            .company-name {
              font-size: 22px;
              font-weight: 700;
            }
            .personal-container {
              box-shadow: 0 0.1rem 1rem 0.25rem rgba(0, 0, 0, 0.05);
              border: 2px solid #eff2f5;
              box-shadow: none;
              padding: 16px;
              border-radius: 0.5rem;
              background-color: white;
              margin: 0 16px;
            }
            .social-media-container {
              margin: ${socialMediaLinks?.length > 0 ? "10px" : "0"} 0;
              flex-wrap: wrap;
            }
            .social-media-container a {
              text-decoration: none;
              margin: ${socialIconsStyle == 1 ? "6.5px" : "4px"};
            }
            .social-media-container a img {
              width: 30px;
              height: 30px;
              transition: all 0.1s linear;
            }
            .social-media-container a img:hover {
              transform: scale(1.1);
            }
            .social-media-container a:hover {
              transform: scale(1.1);
            }
            .btn:hover {
              transform: scale(1.02); 
            }
            .btn:hover button i{
                color: ${colorCode};
            }
            .btn:hover div{
              color: ${colorCode};
            }
            .btn{
              transition: all 0.1s linear;
              cursor: pointer;
            }            
            .company-name-wrapper p {
              margin-bottom: 0;
            }
            .address-text {
              padding-left: 4px;
            }            
            .lh-4{
              line-height:1.4
            }
            .btn-link {
              display: block;
              font-size: 16px;
              text-align: center;
              padding: 10px 20px;
              width: 100%;
            }            
            .border-rounded{
              border-radius: 25px;
            }            
            .rounded{
              border-radius: 0.475rem;
            }
            .row-gap-10 {
              row-gap: 10px;
            }
            .m-4 {
              margin: 16px;
            }        
            .p-4 {
                padding: 16px;
            }
            .border-0 {
              border: 0;
            }      
            .h-40px {
                height: 40px;
            }      
            .text-center{
              text-align: center;
            }
            .mx-2 {
                margin-right: 0.5rem;
                margin-left: 0.5rem;
            }
            .color-p{
              color: ${colorCode}
            }
            .f-w {
              flex-wrap: wrap;
            }      
            .f-r {
                flex-direction: row;
            }            
            .color-s{
              color: ${secondaryColor}
            }
            .m-0 {
              margin: 0;
            }            
            .social-media-buttons{
              margin: 0px 16px;
            }
            .mx {
              margin: 0 16px;
            }    
            .border {
                border: 1px solid #eff2f5;
            }      
            .bg-white {
                background-color: white;
            }
            .btn-square{
              border: none;
              color: white;
              background-color: ${colorCode};
              transition: all 0.3s ease;
            }
            .btn-round{
              border: none;
              color: white;
              background-color: ${colorCode};
              transition: all 0.3s ease;
            }
            .btn-square-outline{
              border: 1px solid;
              border-color: ${colorCode};
              color: ${colorCode};
              background-color: white;
              transition: all 0.3s ease;
              
            }
            .btn-round-outline{
              border: 1px solid;
              border-color: ${colorCode};
              color: ${colorCode};
              background-color: white;
              transition: all 0.3s ease;
            } 
            .btn-round:hover{              
              border: 1px solid;
              border-color: ${colorCode};  
              color: ${colorCode};            
              background-color: white;
              transition: all 0.3s ease;
            }
            .btn-square:hover{
              border: 1px solid;
              border-color: ${colorCode};  
              color: ${colorCode};            
              background-color: white;  
            }
            .btn-square-outline:hover{
              color: white;
              background-color: ${colorCode};
            }
            .btn-round-outline:hover{
              color: white;
              background-color: ${colorCode};
            }

            @media screen and (max-width:500px) {
              .preview-container {                
                width: 100%;                
              }          
              .save-contact{
                right: calc(100vw - 96%);
              }  
            }  
              
        </style>
    </head>
    <body>
        <div id="0" class="preview-container" style="position: relative;flex-grow: 1;">
            <div class="header" id="card-header">
              ${
                !bannerUrl
                  ? `<div style="width:${logoSize}rem; margin:auto;"><div class="logo-container d-f jc-c ali-c">
                 ${
                   logoURL
                     ? `<img class="preview-company-logo" src="${logoURL}" alt=${companyName} />`
                     : `<img src="${loader}" alt="Loading" width="100" height="60"   />`
                 }</div></div>
               `
                  : `<div class="banner-logo-container">
                    <img class="banner-img" src=${bannerUrl} alt=${companyName} />
                
                     
                    <div class="logo-img">
                    <div class="logo-container d-f jc-c ali-c">
                    ${
                      logoURL
                        ? `<img class="preview-company-logo" src="${logoURL}" alt=${companyName} />`
                        : `<img src="${loader}" alt="Loading" width="100" height="60"   />`
                    }</div></div>
                     
                   
                    </div>`
              }              
            </div>
          ${
            showPersonalInfo
              ? `<div id="1" class="personal-container mb">
                <div class="${pInfoBb ? "sub-heading" : "heading"}">
                    <div class="preview-name-container">
                    <h1 class="capitalize-text font-style head3 m-0 ${
                      designation ? "mb" : ""
                    }" id="full-name">${firstName} ${lastName}</h1>                    
                    ${
                      designation && designation != "null"
                        ? `<div class="preview-designation capitalize-text text5 text-deco" style="white-space: pre-line;" id="designation">${designation}</div>`
                        : ""
                    }
                </div>
                </div>
                <div>
                ${
                  phoneNumber
                    ? `<div class="d-f jc-s ali-c f-gap-3" id="phoneNumber">
                        <a href="tel:${phoneNumber}" class="icon-wrapper" title="Mobile Number">
                            <i class="fa-solid fa-phone icons icon-pad"></i>
                        </a>
                        <a class="text5 break-text text-deco" id="tel"  href="tel:${phoneNumber}">${phoneNumber}</a>
                    </div>`
                    : ""
                } 
                    ${
                      phoneNumber2
                        ? `${
                            phoneNumber
                              ? `<div class="border-separator"></div>`
                              : ``
                          }
                      <div class="d-f jc-s ali-c f-gap-3" id="phoneNumber2">
                          <a
                            href="tel:${phoneNumber2}"
                            class="icon-wrapper"
                            title="Mobile Number"
                          >
                            <i class="fa-solid fa-phone icons icon-pad"></i>
                          </a>
                          <a
                            class="text5 break-text text-deco"
                            id="tel2"
                            href="tel:${phoneNumber2}"
                          >
                            ${phoneNumber2}
                          </a>
                        </div>`
                        : ""
                    }
                    

                    ${
                      email
                        ? `${
                            phoneNumber || phoneNumber2
                              ? `<div class="border-separator"></div>`
                              : ``
                          }
                      <div class="d-f jc-s ali-c f-gap-3" id="email">
                        <a href="mailto:${email}" class="icon-wrapper" title="Email">
                            <i class="fa-solid fa-envelope icons icon-pad"></i>
                        </a>
                        <a href="mailto:${email}" class="text5 pointer break-text text-deco" id="email">${email}</a>
                    </div>`
                        : ""
                    }

                    ${
                      email2
                        ? ` ${
                            phoneNumber || phoneNumber2 || email
                              ? `<div class="border-separator"></div>`
                              : ``
                          }
                      <div class="d-f jc-s ali-c f-gap-3" id="email2">
                    <a href="mailto:${email2}" class="icon-wrapper" title="Email">
                        <i class="fa-solid fa-envelope icons icon-pad"></i>
                    </a>
                    <a href="mailto:${email2}" class="text5 pointer break-text text-deco" id="email2">${email2}</a>
                </div>`
                        : ""
                    }
                </div>
            </div>`
              : ""
          }

            ${
              socialIconTheme == 1
                ? `<div id="2" class="social-media-container d-f jc-c ali-c">
                ${socialMediaLinks
                  .map(
                    (platform: any) =>
                      `<a href="${
                        platform.link
                      }" target="_blank" class="d-f jc-c ali-c">
                      ${
                        socialIconsStyle == 1
                          ? `<img
                                src=${getCorrectFlaticonOfSocialIcon(
                                  platform?.type
                                )}
                             />`
                          : `<svg
                            xmlns="http://www.w3.org/2000/svg"
                            x="0px"
                            y="0px"
                            width="35"
                            height="35"
                            viewBox="0,0,256,256"
                            style="fill:#000000;"
                          >
                            <g
                              fill=${colorCode}
                              fill-rule="nonzero"
                              stroke="none"
                              stroke-width="1"
                              stroke-linecap="butt"
                              stroke-linejoin="miter"
                              stroke-miterlimit="10"
                              stroke-dasharray=""
                              stroke-dashoffset="0"
                              font-family="none"
                              font-weight="none"
                              font-size="none"
                              text-anchor="none"
                              style="mix-blend-mode: normal"
                            >
                              <g
                                transform=scale(${"5.12,5.12"})
                              >
                              <path d="${
                                socialIconsStyle == 2
                                  ? getOutlineSocialIconPath(platform.type)
                                  : getFilledSocialIconPath(platform.type)
                              }"></path>

                          
                              </g>
                            </g>
                          </svg>`
                      }
                      </a>`
                  )
                  .join("")}
                          </div>`
                : `<div class="social-media-buttons" id="2">
                ${
                  socialIconTheme == 2
                    ? socialMediaLinks
                        .map(
                          (platform: any) =>
                            `<a class="d-f jc-b bg-white mb  rounded  p-4 border btn text-d-none" href="${
                              platform.link
                            }"  target="_blank">
                        <div class="d-f jc-b f-gap-3 ali-c">
                            <div   class="h-40px">
                              ${
                                socialIconsStyle == 1
                                  ? `<img src="${getCorrectFlaticonOfSocialIcon(
                                      platform?.type
                                    )}"
                              class="h-40px pSocialMedia">`
                                  : `<svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  x="0px"
                                  y="0px"
                                  width="35"
                                  height="35"
                                  viewBox="0,0,256,256"
                                  style="fill:#000000;"
                                >
                                  <g
                                    fill=${colorCode}
                                    fill-rule="nonzero"
                                    stroke="none"
                                    stroke-width="1"
                                    stroke-linecap="butt"
                                    stroke-linejoin="miter"
                                    stroke-miterlimit="10"
                                    stroke-dasharray=""
                                    stroke-dashoffset="0"
                                    font-family="none"
                                    font-weight="none"
                                    font-size="none"
                                    text-anchor="none"
                                    style="mix-blend-mode: normal"
                                  >
                                    <g
                                      transform=scale(${"5.12,5.12"})
                                    >
                                    <path d="${
                                      socialIconsStyle == 2
                                        ? getOutlineSocialIconPath(
                                            platform.type
                                          )
                                        : getFilledSocialIconPath(platform.type)
                                    }"></path>                                  
                                    </g>
                                  </g>
                                </svg>`
                              }
                            </div>
                            <div class="text5 text-deco">${getCorrectSocialMedia(
                              platform?.type
                            )}</div>
                        </div>
                       <div class="d-f"><button class="border-0 bg-white"><i class="fa-solid fa-chevron-right"></i></button></div>
                      </a>`
                        )
                        .join("")
                    : ""
                } 
                </div>`
            }            

            ${
              showBusinessInfo
                ? `<div id="3" class="personal-container mb">
                <div class="${bInfoBb ? "sub-heading" : "heading"}">
                    <h2 class="head3 font-style m-0 ${
                      businessDescription ? "mb" : ""
                    }" id="companyName">${companyName}</h2>
                      
                    ${
                      businessDescription
                        ? `<div class="company-name-wrapper"><div class=" break-text preview-designation lh-4 text-deco" style="white-space: pre-line;" id="businessDescription">${businessDescription}</div></div>`
                        : ""
                    }
                </div>
              
              
                <div>

                ${
                  companyPhoneNumber
                    ? `<div class="d-f jc-s ali-c f-gap-3" id="companyPhoneNumber">
                        <a href="tel:${companyPhoneNumber}" class="icon-wrapper pointer" title="Mobile Number">
                            <i class="fa-solid fa-phone icons icon-pad"></i>
                        </a>
                        <a href="tel:${companyPhoneNumber}" class="text5 break-text text-deco" id="companyTel">${companyPhoneNumber}</a>
                    </div>`
                    : ""
                }                    

                    ${
                      companyPhoneNumber2
                        ? `${
                            companyPhoneNumber
                              ? `<div class="border-separator"></div>`
                              : ""
                          }
                      <div class="d-f jc-s ali-c f-gap-3" id="companyPhoneNumber2">
                            <a href="tel:${companyPhoneNumber2}" class="icon-wrapper pointer" title="Mobile Number">
                                <i class="fa-solid fa-phone icons icon-pad"></i>
                            </a>
                            <a href="tel:${companyPhoneNumber2}" class="text5 break-text text-deco" id="companyTel2"> ${companyPhoneNumber2}</a>
                        </div>`
                        : ""
                    }

                    ${
                      companyEmail
                        ? `${
                            companyPhoneNumber || companyPhoneNumber2
                              ? `<div class="border-separator"></div>`
                              : ""
                          }
                        <div class="d-f jc-s ali-c f-gap-3" id="companyEmail">
                        <a href="mailto:${companyEmail}" class="icon-wrapper" title="Email">
                            <i class="fa-solid fa-envelope icons icon-pad"></i>
                        </a>
                        <a href="mailto:${companyEmail}" class="text5 pointer break-text text-deco" id="email3">${companyEmail}</a>
                    </div>`
                        : ""
                    }
                    
                    ${
                      companyEmail2
                        ? `${
                            companyPhoneNumber ||
                            companyPhoneNumber2 ||
                            companyEmail
                              ? `<div class="border-separator"></div>`
                              : ""
                          }
                        <div class="d-f jc-s ali-c f-gap-3" id="companyEmail2">
                        <a href="mailto:${companyEmail2}" class="icon-wrapper" title="Email">
                            <i class="fa-solid fa-envelope icons icon-pad"></i>
                        </a>
                        <a href="mailto:${companyEmail2}" class="text5 pointer break-text text-deco" id="email4">${companyEmail2}</a>
                    </div>`
                        : ""
                    }                   

                    ${
                      website
                        ? `${
                            companyPhoneNumber ||
                            companyPhoneNumber2 ||
                            companyEmail ||
                            companyEmail2
                              ? `<div class="border-separator"></div>`
                              : ""
                          }
                        <div class="d-f jc-s ali-c f-gap-3" id="website"> 
                        <a href="${website}" class="icon-wrapper pointer" title="Website" target="_blank">
                            <i class="fa-solid fa-globe icons icon-pad"></i>
                        </a>
                        ${
                          (website && website) != "null"
                            ? `<a href="${website}" class="text5 break-text text-deco" id="url" target="_blank" id="website">${website}</a>`
                            : ""
                        }
                    </div>`
                        : ""
                    }

                    ${
                      businessAddress
                        ? `${
                            companyPhoneNumber ||
                            companyPhoneNumber2 ||
                            companyEmail ||
                            companyEmail2 ||
                            website
                              ? `<div class="border-separator"></div>`
                              : ""
                          }
                        <div class="d-f jc-s ali-c f-gap-3" id="businessAddress">
                        <a href="http://maps.google.com/?q=${encodeURIComponent(
                          `${companyName},${mBusinessAddress}`
                        )}" class="icon-wrapper" title="Address" target="_blank">
                            <i class="fa-solid fa-location-dot icons" style="padding: 11px 13px;"></i>
                        </a>
                        <a href="http://maps.google.com/?q=${encodeURIComponent(
                          `${companyName},${mBusinessAddress}`
                        )}" class="text5 address-text break-text text-deco" id="adr" target="_blank"><div style="white-space: pre-line;">${businessAddress}</div></a>
                    </div>`
                        : ``
                    }
                </div>
            </div>`
                : ""
            }      

            ${
              customSection?.length > 0
                ? `
                    ${customSection
                      .map((section, index) => {
                        return `<div class="personal-container mb" id=${
                          section?.ref
                        }>${
                          section.title || section.description
                            ? `<div class="text-center">
                      ${
                        section.title
                          ? `<p class="head3 font-style color-p m-0 ${
                              section?.description || section.images.length > 0
                                ? "mb"
                                : ""
                            }">${section.title}</p>`
                          : ""
                      }
                      ${
                        section?.description
                          ? `<div class="company-name-wrapper" style="padding-bottom: ${
                              section.images.length > 0 ? "16px" : 0
                            };">
                          <div class=" break-text preview-designation lh-4 text-deco" style="white-space: pre-line;">${
                            section.description
                          }</div>
                      </div>`
                          : ""
                      }</div>`
                            : ""
                        }
                        ${
                          section.images.length > 0
                            ? section.viewType == 1
                              ? `<div class="d-f f-c jc-c ali-c  rounded  w-100 row-gap-10">
                                ${section.images
                                  .map((img: any, i: number) => {
                                    return `<img src=${
                                      img?.img || ""
                                    } class=" rounded " width="99%" alt="${
                                      section.title
                                        ? `${section.title}-${i + 1}`
                                        : ""
                                    }"></img>`;
                                  })
                                  .join("")}                        
                                </div>`
                              : `<div class="d-f f-w jc-b ali-c  rounded  f-r row-gap-10">
                                  ${section.images
                                    .map((img: any, i: number) => {
                                      return `<img src=${
                                        img.img
                                      } class=" rounded " width="49%"  alt="${
                                        section.title
                                          ? `${section.title}-${i + 1}`
                                          : ""
                                      }"></img>`;
                                    })
                                    .join("")}                        
                                </div>`
                            : ""
                        }                      
                        </div>`;
                      })
                      .join("")}
                `
                : ""
            }    

            ${
              customButtons?.length > 0
                ? customButtons
                    .map((btn: any, i: number) => {
                      return `
                ${
                  btn.buttonStyle == "1"
                    ? `<div class="mx  mb" id=${btn?.ref}><a 
                        class="text-d-none"                          
                        href="${
                          btn.type == 1 ? btn.link : "javascript:void(0);"
                        }" 
                        ${btn.type === 1 ? 'target="_blank"' : ""}>
                          <button
                            class="border-rounded btn-link btn-round  pointer text-deco ${
                              i == customButtons.length - 1 ? "" : "mb"
                            }"
                            style="border: 1px solid ${colorCode};" 
                            type="button"  
                            onclick="handleBtnClick(${
                              btn.type == 2 ? `'${btn.file}'` : null
                            }, '${
                        btn.fileName
                      }')"                                  
                          >
                            ${btn.name}
                          </button>
                      </a></div>`
                    : ""
                }

                ${
                  btn.buttonStyle == "2"
                    ? `<div class="mx mb" id=${btn?.ref}><a 
                          class="text-d-none" 
                          href="${
                            btn.type == 1 ? btn.link : "javascript:void(0);"
                          }" 
                                ${btn.type === 1 ? 'target="_blank"' : ""}>
                              <button 
                                class=" rounded  border-rounded btn-square btn-link pointer text-deco ${
                                  i == customButtons.length - 1 ? "" : "mb"
                                }"
                                 style="border: 1px solid ${colorCode};" 
                                type="button"
                                onclick="handleBtnClick(${
                                  btn.type == 2 ? `'${btn.file}'` : null
                                }, '${btn.fileName}')" 
                            >
                                ${btn.name}
                            </button>
                        </a></div>`
                    : ""
                }

                ${
                  btn.buttonStyle == "3"
                    ? `<div class="mx mb" id=${
                        btn?.ref
                      }><a class="text-d-none"  
                    href="${
                      btn.type == 1 ? btn.link : "javascript:void(0);"
                    }"   
                    ${btn.type === 1 ? 'target="_blank"' : ""}>
                    <button
                      class="border-rounded btn-round-outline btn-link pointer text-deco ${
                        i == customButtons.length - 1 ? "" : "mb"
                      }"
                      type="button"
                      onclick="handleBtnClick(${
                        btn.type == 2 ? `'${btn.file}'` : null
                      }, '${btn.fileName}')" 
                    >
                      ${btn.name}
                    </button></a></div>`
                    : ""
                }

                ${
                  btn.buttonStyle == "4"
                    ? `<div class="mx mb" id=${
                        btn?.ref
                      }><a class="text-d-none"  href="${
                        btn.type == 1 ? btn.link : "javascript:void(0);"
                      }" 
                      ${btn.type === 1 ? "target=_blank" : ""}>
                        <button
                          class=" rounded  btn-square-outline btn-link pointer text-deco ${
                            i == customButtons.length - 1 ? "" : "mb"
                          }"
                          type="button"
                          onclick="handleBtnClick(${
                            btn.type == 2 ? `'${btn.file}'` : null
                          }, '${btn.fileName}')"
                        >
                          ${btn.name}
                        </button>
                    </a></div>`
                    : ""
                }
                `;
                    })
                    .join("")
                : ""
            }

            ${
              showSaveContact()
                ? `<div
                  id="6"                  
                  onclick="handleDownload()"
                  class="save-contact "
                >
                  <a
                    class="icon-wrapper"
                    title="Save To Contact"
                    style="padding: 15px; background:white"
                  >
                    <i
                      class="fa-solid fa-user-plus"
                      style="margin-left: 2px; color:${colorCode}"
                    ></i>
                  </a>
                </div>`
                : ""
            }
        </div>  

        <script>
        const isLink = window.location.host == "card-socialsparsh-com.s3.amazonaws.com" || window.location.host == "card.socialsparsh.com";        

        if(!isLink){
         const saveContact =  document.getElementById("6");         
         if (saveContact) {
              saveContact.remove();
          }
        }
        const seqArr = "${sequence}".split(",")
        const arr = isLink ? [...seqArr, "6"] : seqArr;       
    
        const elementsMap = [];
        arr.forEach((item, i) => {
            const element = document.getElementById(item);
            if (element) {
                elementsMap[i] = element;
            }
        });

        const parentElement = document.getElementById('0');
        arr.forEach((item, i) => {
            const element = elementsMap[i];
            if (element) {
                parentElement.appendChild(element);
            }
        });

        const queryString = window.location.search;
        const urlParams = new URLSearchParams(queryString);

        function sendAnalytics() {
          fetch("${
            import.meta.env.VITE_REACT_APP_BASE_URL
          }CARDVisitor", {         
            method: "POST",
            body: JSON.stringify({
              cardDetailsId:${id},
              Referrer: document.referrer,
              type: urlParams.get('source') ? urlParams.get('source') : 'Link',
            }),
            headers: {
              "Content-type": "application/json; charset=UTF-8",
            },
          })
            .then((response) => response.json())
            .then((json) => {});
        }

        function getInnerHtmlById(elementId) {
          const element = document.getElementById(elementId);
          return element  ? element.innerHTML :"";
        }

        function handleBtnClick(${"file"}, ${"fileName"}){

        if(${"file"}){        
          fetch(${"file"})
          .then((response) => response.blob())
          .then((blob) => {
              const url = window.URL.createObjectURL(
                  new Blob([blob])
              );
              const link = document.createElement("a");
              link.href = url;
              link.download = ${"fileName"};
              document.body.appendChild(link);
              link.click();
              link.parentNode.removeChild(link);
          });
        }

          
        }

        function getVcardContent() {  
          if(${
            showBusinessInfo &&
            showPersonalInfo &&
            (phoneNumber != "" || phoneNumber2 != "")
          }){
          
            return ${"`"}BEGIN:VCARD
VERSION:3.0
N:${lastName};${firstName};
TEL;TYPE=cell,VOICE:${phoneNumber ? phoneNumber : ""}
TEL;TYPE=cell,VOICE:${phoneNumber2 ? phoneNumber2 : ""}
EMAIL:${email ? email : ""}  
EMAIL:${email2 ? email2 : ""}
ORG:${companyName}
TITLE:${vDesignation}
URL:${website ? website : ""}
ADR:${vBusinessAddress}
END:VCARD${"`"};
            } else if (${
              showBusinessInfo &&
              (companyPhoneNumber != "" || companyPhoneNumber2 != "")
            }) {
            
              return ${"`"}BEGIN:VCARD
VERSION:3.0
N: ${companyName}      
TEL;TYPE=work,VOICE:${companyPhoneNumber ? companyPhoneNumber : ""}
TEL;TYPE=work,VOICE:${companyPhoneNumber2 ? companyPhoneNumber2 : ""}    
EMAIL;TYPE=work:${companyEmail ? companyEmail : ""}
EMAIL;TYPE=work:${companyEmail2 ? companyEmail2 : ""}
URL:${website ? website : ""}
ADR:${vBusinessAddress}   
END:VCARD${"`"};
            } else if (${
              showPersonalInfo && (phoneNumber != "" || phoneNumber2 != "")
            }) {
              return ${"`"}BEGIN:VCARD
VERSION:3.0
N:${lastName};${firstName};
TEL;TYPE=cell,VOICE:${phoneNumber ? phoneNumber : ""}
TEL;TYPE=cell,VOICE:${phoneNumber2 ? phoneNumber2 : ""}
EMAIL:${email ? email : ""}
EMAIL:${email2 ? email2 : ""} 
TITLE:${vDesignation}
END:VCARD${"`"};
            } else {              
              return "";
            }
      }
       
      
      function handleDownload() { 
          const vCardContent = getVcardContent();
          const element = document.createElement('a');
          const file = new Blob([vCardContent], { type: 'text/vcard' });
          element.href = URL.createObjectURL(file);
          element.download = "${firstName}-${lastName}.vcf";
          document.body.appendChild(element);
          element.click();
        }      
     
        if(isLink){   
          window.onload = sendAnalytics;  
        }
        </script>
        
    <footer style="text-align: center;" class="preview-container"><p>Powered by <a style="text-decoration:none" href="https://socialsparsh.com">SocialSparsh</a></p></footer>

    </body>
    </html>
  `;
  return htmlString;
};

export const styles = (colorCode: string, prop: string) => {
  interface styleProp {
    color: Object;
    border: Object;
  }

  const style: styleProp = {
    color: { color: colorCode },
    border: { border: `1px solid ${colorCode}` },
  };
  return style[prop as keyof styleProp];
};

export const createCardLink = (name: string): string => {
  const update = name
    .replaceAll(/[.,<>;':"/?!%#\$\(\)\[\]\-{}&^-_=+\*\+]/g, "")
    .replaceAll(/\s+/g, "-");
  return update;
};

export interface IQrExtension {
  value: FileExtension;
  label: string;
}

export const qrExtension: IQrExtension[] = [
  { value: "png", label: "PNG" },
  { value: "jpeg", label: "JPEG" },
  { value: "webp", label: "WEBP" },
  { value: "svg", label: "SVG" },
];

export interface IQrPatternOptions {
  value: DotType;
  label: string;
}

export const qrPatternOptions: IQrPatternOptions[] = [
  { value: "square", label: "Square" },
  { value: "dots", label: "Dots" },
  { value: "rounded", label: "Rounded" },
  { value: "extra-rounded", label: "Extra rounded" },
  { value: "classy", label: "Classy" },
  { value: "classy-rounded", label: "Classy rounded" },
];
