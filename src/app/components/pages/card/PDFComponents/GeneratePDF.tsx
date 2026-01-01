import {
  Document,
  Image,
  Link,
  PDFDownloadLink,
  Page,
  StyleSheet,
  Text,
  View,
  Font,
  Svg,
  Path,
  pdf,
} from "@react-pdf/renderer";
import {
  createCardLink,
  getCorrectSocialMedia,
  getFontFileName,
  getImageAspectRatio,
  getSocialIconsForPdf,
} from "../helper";
import {
  IconDefinition,
  faGlobe,
  faEnvelope,
  faPhone,
  faLocationDot,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";
import { Style } from "@react-pdf/types";
import React, { useEffect, useRef, useState } from "react";
import {  PdfSocialIconSvg } from "../icons";
import Loader from "@src/app/components/commomComponent/common/Loader";
import { getCardPdfData } from "@src/app/reducers/cardReducers/cardAction";
import { connect } from "react-redux";
import axios from "axios";
import { CARD_PDF_API_ENDPOINT } from "@src/app/helpers/config";


type Props = {
  id: any,
  cardPdfInfo:any,
  getCardPdfData:Function
};


type GeneratePDFProps = {
  data: any;
};

export const GeneratePDF = ({ data}: GeneratePDFProps) => {
  // console.log(data)
  const s3Url = import.meta.env.VITE_REACT_APP_S3_FONT_URL;

 
  const pInfoBb =
    data?.phoneNumber || data?.phoneNumber2 || data?.email || data?.email2;

  const bInfoBb =
    data?.website ||
    data?.companyPhoneNumber ||
    data?.companyPhoneNumber2 ||
    data?.companyEmail ||
    data?.companyEmail2 ||
    data?.businessAddress;

  const borderRadius = data?.theme == "1" ? "50%" : data?.theme == "3" ? 8 : "";

  const styles = StyleSheet.create({
    fdR: {
      flexDirection: "row",
    },
    fdC: {
      flexDirection: "column",
    },
    fwW: {
      flexWrap: "wrap",
    },
    f1: {
      flex: 1,
    },
    jcC: {
      justifyContent: "center",
    },
    jcS: {
      justifyContent: "flex-start",
    },
    aliC: {
      alignItems: "center",
    },
    mb: {
      marginBottom: 10,
    },
    mb4: {
      marginBottom: 16,
    },
    mt5: {
      marginTop: 5,
    },
    iconBorder: {
      border: `1px solid ${data?.colorCode}`,
    },
    iconColor: {
      color: data?.colorCode,
    },
    gap3: {
      gap: 13,
    },
    capitalizeText: {
      textTransform: "capitalize",
    },
    textDeco: {
      textDecoration: "none",
    },
    textBlack: {
      color: "black",
    },
    head3: {
      fontWeight: "bold",
      fontSize: 22,
    },
    head4: {
      fontWeight: 900,
      fontSize: 18,
    },
    text4: {
      fontWeight: 200,
      fontSize: 18,
    },
    text5: {
      fontSize: 14.5,
      fontWeight: 200,
    },
    fonts: {
      fontFamily: `${data?.fonts}`,
    },
    secondaryFont: {
      fontFamily: `${data?.secondaryFont}`,
    },

    iconWrapper: {
      backgroundColor: "#f5f8fa",
      border: `1px solid ${data?.colorCode}`,
      borderRadius: "50%",
      padding: 10,
    },
    icons: {
      height: 35,
      width: 35,
    },
    iconPad: {
      padding: 11,
    },
    borderSeparator: {
      borderTop: `1px dashed #eff2f5`,
      marginVertical: 10,
    },

    previewContainer: {
      paddingBottom: 32,
      backgroundColor: `${data?.secondaryColor}`,
    },
    header: {
      backgroundColor: "#ffffff",
      padding: "20px 0",
    },
    logoWrapper: {
      maxHeight: data?.logoSize * 11,
      marginBottom: 16,
      borderStyle: "solid",
      borderColor: data?.colorCode,
      borderWidth: data?.theme == "3" ? 0 : 2,
      borderRadius: data?.theme == "1" ? "50%" : data?.theme == "2" ? 10 : "",
    },

    previewCompanyLogo: {
      width: "100%",
      borderRadius: `${borderRadius || 0}`,
      objectFit: "contain",
      aspectRatio: data?.theme == "1" ? "1 / 1;" : "unset",
    },

    logoContainer: {
      border: `${data?.displayBorder ? `solid 2px ${data?.borderColor}` : "none"
        }`,
      borderRadius: `${borderRadius || 0}`,
      padding: `${data?.displayBorder ? 10 : 0}`,
      height: "auto",
      margin: `${data?.logoSize == 100 ? "0 16px" : 0}`,
      aspectRatio: data?.theme == "1" ? "1 / 1;" : "unset",
    },

    flName: {
      fontSize: 18,
    },
    firstName: {
      marginRight: 5,
    },
    previewDesignation: {
      fontSize: 18,
    },
    personalContainer: {
      border: `1px solid #d3d3d3`,
      padding: 16,
      borderRadius: 8,
      backgroundColor: "#ffffff",
    },
    subHeading: {
      textAlign: "center",
    },
    heading: {
      paddingBottom: 16,
      borderBottom: `1px solid #eff2f5`,
      marginBottom: 10,
    },
    borderBottom: {
      borderBottom: `1px solid #eff2f5`,
    },
    socialMediaContainer: {
      marginBottom: 10,
      flexWrap: "wrap",
    },
    socialIconLink: {
      textDecoration: "none",
      marginHorizontal: 6.5,
      height: 30,
      width: 30,
    },
    socialIconImage: {
      height: 29,
      width: 29,
    },

    btnFilled: {
      border: "none",
      color: "white",
      backgroundColor: data?.colorCode,
    },

    rounded: {
      borderRadius: 8,
    },

    btnOutline: {
      border: `1px solid ${data?.colorCode}`,
      color: data?.colorCode,
      backgroundColor: "white",
    },

    borderRounded: {
      borderRadius: "25px",
    },

    btnLink: {
      fontSize: "16px",
      textAlign: "center",
      padding: "10px 20px",
      width: "100%",
    },
    businessDesc: {
      fontSize: 14,
      color: "#a1a5b7",
    },
    lh4: {
      lineHeight: 1.4,
    },
    bgWhite:{
      backgroundColor:'white'
    }
  });

  function breakName(name: string): string[] {
    return [name];
  }

  interface FontAwesomeIconProps {
    faIcon: IconDefinition;
    style?: Style;
  }

  const FontAwesomeIcon = ({
    faIcon: { icon },
    style = {},
  }: FontAwesomeIconProps) => {
    const duotone = Array.isArray(icon[4]);
    const paths = Array.isArray(icon[4]) ? icon[4] : [icon[4]];
    const color = style.color || "black";
    return (
      <Svg viewBox={`0 0 ${icon[0]} ${icon[1]}`} style={style}>
        {paths &&
          paths.map((d, index) => (
            <Path
              d={d}
              key={index}
              fill={color}
              fillOpacity={duotone && index === 0 ? 0.4 : 1.0}
            />
          ))}
      </Svg>
    );
  };

  const getPdfComponent = (key: string) => {
    switch (key) {
      case "1":
        return (
          <React.Fragment key="1">
            {data?.showPersonalInfo && (
              <View style={[styles.personalContainer, styles.mb]}>
                <View
                  style={[styles.subHeading, pInfoBb ? styles.heading : {}]}
                >
                  <View style={[styles.fdR, styles.head3, styles.jcC]}>
                    <Text
                      style={[
                        styles.capitalizeText,
                        styles.firstName,
                        styles.fonts
                      ]}
                    >
                      {data?.firstName}
                    </Text>
                    <Text style={[styles.capitalizeText, styles.fonts]}>
                      {data?.lastName}
                    </Text>
                  </View>

                  {data?.designation && (
                    <Text
                      style={[
                        styles.capitalizeText,
                        styles.previewDesignation,
                        styles.text5,
                        styles.secondaryFont,
                        styles.mt5,
                      ]}
                    >
                      {data?.designation}
                    </Text>
                  )}
                </View>
                <View>
                  {/* phoneNumber */}
                  {data?.phoneNumber && (
                    <Link
                      src={`tel:${data?.phoneNumber}`}
                      style={[
                        styles.fdR,
                        styles.jcS,
                        styles.aliC,
                        styles.gap3,
                        styles.textDeco,
                        styles.textBlack,
                      ]}
                    >
                      <Link src="" style={styles.iconWrapper}>
                        <FontAwesomeIcon
                          faIcon={faPhone}
                          style={{
                            height: 15,
                            width: 15,
                            color: data?.colorCode,
                          }}
                        />
                      </Link>
                      <Text style={[styles.text5, styles.secondaryFont]}>
                        {data?.phoneNumber}
                      </Text>
                    </Link>
                  )}

                  {/* phoneNumber2 */}
                  {data?.phoneNumber2 && (
                    <>
                      {data?.phoneNumber && (
                        <View style={styles.borderSeparator}></View>
                      )}
                      <Link
                        src={`tel:${data?.phoneNumber2}`}
                        style={[
                          styles.fdR,
                          styles.jcS,
                          styles.aliC,
                          styles.gap3,
                          styles.textDeco,
                          styles.textBlack,
                        ]}
                      >
                        <Link src="" style={styles.iconWrapper}>
                          <FontAwesomeIcon
                            faIcon={faPhone}
                            style={{
                              height: 15,
                              width: 15,
                              color: data?.colorCode,
                            }}
                          />
                        </Link>
                        <Text style={[styles.text5, styles.secondaryFont]}>
                          {data?.phoneNumber2}
                        </Text>
                      </Link>
                    </>
                  )}

                  {/* email */}
                  {data?.email && (
                    <>
                      {(data?.phoneNumber || data?.phoneNumber2) && (
                        <View style={styles.borderSeparator}></View>
                      )}
                      <Link
                        src={`mailto:${data?.email}`}
                        style={[
                          styles.fdR,
                          styles.jcS,
                          styles.aliC,
                          styles.gap3,
                          styles.textDeco,
                          styles.textBlack,
                        ]}
                      >
                        <Link src="" style={styles.iconWrapper}>
                          <FontAwesomeIcon
                            faIcon={faEnvelope}
                            style={{
                              height: 15,
                              width: 15,
                              color: data?.colorCode,
                            }}
                          />
                        </Link>
                        <Text style={[styles.text5, styles.secondaryFont]}>
                          {data?.email}
                        </Text>
                      </Link>
                    </>
                  )}

                  {/* email2 */}
                  {data?.email2 && (
                    <>
                      {(data?.phoneNumber ||
                        data?.phoneNumber2 ||
                        data?.email) && (
                          <View style={styles.borderSeparator}></View>
                        )}
                      <Link
                        src={`mailto:${data?.email2}`}
                        style={[
                          styles.fdR,
                          styles.jcS,
                          styles.aliC,
                          styles.gap3,
                          styles.textDeco,
                          styles.textBlack,
                        ]}
                      >
                        <Link src="" style={styles.iconWrapper}>
                          <FontAwesomeIcon
                            faIcon={faEnvelope}
                            style={{
                              height: 15,
                              width: 15,
                              color: data?.colorCode,
                            }}
                          />
                        </Link>
                        <Text style={[styles.text5, styles.secondaryFont]}>
                          {data?.email2}
                        </Text>
                      </Link>
                    </>
                  )}
                </View>
              </View>
            )}
          </React.Fragment>
        );
      case "2":
        return (
          <React.Fragment key="2">
            {data?.socialMediaLinks?.length > 0 && (
              <>
                {data.socialIconTheme == 1 ? (
                  <View
                    style={[
                      styles.socialMediaContainer,
                      styles.fdR,
                      styles.jcC,
                      styles.aliC,
                    ]}
                  >
                    {data?.socialMediaLinks.map((x: any, i: number) => {
                      return (
                        <Link
                          src={x.link}
                          style={[styles.socialIconLink]}
                          key={i}
                        >
                          {data.socialIconsStyle == 1 ? (
                            <Image
                              src={`${getSocialIconsForPdf(x?.type)}`}
                              style={styles.socialIconImage}
                            />
                          ) : (
                            <PdfSocialIconSvg type={x.type} socialIconsStyle={data.socialIconsStyle} color={data.colorCode} />
                          )}
                        </Link>
                      );
                    })}
                  </View>
                ) : (
                  <>
                    {data?.socialMediaLinks.map((x: any, i: number) => {
                      return (
                        <Link
                          src={x.link}
                          style={[
                            styles.capitalizeText,
                            styles.previewDesignation,
                            styles.text5,
                            styles.secondaryFont,
                            
                            { textDecoration: "none" },
                          ]}
                        >
                          <View
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              padding: 16,
                              flexDirection: "row",
                              border: `1px solid #d3d3d3`,
                              marginBottom: 10,
                              borderRadius: 8,
                              alignItems: "center",
                              color: "black",
                              backgroundColor:'white'
                            }}
                          >
                            <View
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                                flexDirection: "row",
                                alignItems: "center",
                              }}
                            >
                              {data.socialIconsStyle == 1 ? (
                                <Image
                                  src={getSocialIconsForPdf(x.type)}
                                  style={{
                                    height: 30,
                                    width: 30,
                                    marginRight: 20,
                                    borderRadius: 8,
                                  }}
                                />
                              ) : (
                                <PdfSocialIconSvg type={x.type} socialIconsStyle={data.socialIconsStyle} style={{marginRight :'20',height:'30',width:'30'}} color={data.colorCode} />
                              )}
                              <Text>{getCorrectSocialMedia(x?.type)}</Text>
                            </View>
                            <View>
                              <FontAwesomeIcon
                                faIcon={faChevronRight}
                                style={{
                                  width: 15,
                                  height: 15,
                                  color: data?.colorCode,
                                }}
                              />
                            </View>
                          </View>
                        </Link>
                      );
                    })}
                  </>
                )}
              </>
            )}
          </React.Fragment>
        );
      case "3":
        return (
          <React.Fragment key="3">
            {data?.showBusinessInfo && (
              <View style={[styles.personalContainer, styles.mb]}>
                <View
                  style={[styles.subHeading, bInfoBb ? styles.heading : {}]}
                >
                  <Text style={[styles.head3, styles.fonts]}>
                    {data?.companyName}
                  </Text>

                  {data?.businessDescription && (
                    <Text
                      style={[
                        styles.capitalizeText,
                        styles.secondaryFont,
                        styles.previewDesignation,
                        styles.text5,
                        styles.lh4,
                        styles.mt5,
                      ]}
                    >
                      {data?.businessDescription}
                    </Text>
                  )}
                </View>

                <View>
                  {/* companyPhoneNumber */}
                  {data?.companyPhoneNumber && (
                    <>
                      <Link
                        src={`tel:${data?.companyPhoneNumber}`}
                        style={[
                          styles.fdR,
                          styles.jcS,
                          styles.aliC,
                          styles.gap3,
                          styles.textDeco,
                          styles.textBlack,
                          styles.secondaryFont,
                        ]}
                      >
                        <Link src="" style={styles.iconWrapper}>
                          <FontAwesomeIcon
                            faIcon={faPhone}
                            style={{
                              height: 15,
                              width: 15,
                              color: data?.colorCode,
                            }}
                          />
                        </Link>
                        <Text style={[styles.text5, styles.secondaryFont]}>
                          {data?.companyPhoneNumber}
                        </Text>
                      </Link>
                    </>
                  )}

                  {/* companyPhoneNumber2 */}
                  {data?.companyPhoneNumber2 && (
                    <>
                      {data?.companyPhoneNumber && (
                        <View style={styles.borderSeparator}></View>
                      )}
                      <Link
                        src={`tel:${data?.companyPhoneNumber2}`}
                        style={[
                          styles.fdR,
                          styles.jcS,
                          styles.aliC,
                          styles.gap3,
                          styles.textDeco,
                          styles.textBlack,
                          styles.secondaryFont,
                        ]}
                      >
                        <Link src="" style={styles.iconWrapper}>
                          <FontAwesomeIcon
                            faIcon={faPhone}
                            style={{
                              height: 15,
                              width: 15,
                              color: data?.colorCode,
                            }}
                          />
                        </Link>
                        <Text style={[styles.text5, styles.secondaryFont]}>
                          {data?.companyPhoneNumber2}
                        </Text>
                      </Link>
                    </>
                  )}

                  {/* companyEmail */}
                  {data?.companyEmail && (
                    <>
                      {(data?.companyPhoneNumber ||
                        data?.companyPhoneNumber2) && (
                          <View style={styles.borderSeparator}></View>
                        )}
                      <Link
                        src={`mailto:${data?.companyEmail}`}
                        style={[
                          styles.fdR,
                          styles.jcS,
                          styles.aliC,
                          styles.gap3,
                          styles.textDeco,
                          styles.textBlack,
                          styles.secondaryFont,
                        ]}
                      >
                        <Link src="" style={styles.iconWrapper}>
                          <FontAwesomeIcon
                            faIcon={faEnvelope}
                            style={{
                              height: 15,
                              width: 15,
                              color: data?.colorCode,
                            }}
                          />
                        </Link>
                        <Text
                          style={[
                            styles.text5,
                            styles.fdR,
                            styles.fwW,
                            styles.secondaryFont,
                          ]}
                        >
                          {data?.companyEmail}
                        </Text>
                      </Link>
                    </>
                  )}

                  {/* companyEmail2 */}
                  {data?.companyEmail2 && (
                    <>
                      {(data?.companyPhoneNumber ||
                        data?.companyPhoneNumber2 ||
                        data?.companyEmail) && (
                          <View style={styles.borderSeparator}></View>
                        )}
                      <Link
                        src={`mailto:${data?.companyEmail2}`}
                        style={[
                          styles.fdR,
                          styles.jcS,
                          styles.aliC,
                          styles.gap3,
                          styles.textDeco,
                          styles.textBlack,
                          styles.secondaryFont,

                        ]}
                      >
                        <Link src="" style={styles.iconWrapper}>
                          <FontAwesomeIcon
                            faIcon={faEnvelope}
                            style={{
                              height: 15,
                              width: 15,
                              color: data?.colorCode,
                            }}
                          />
                        </Link>
                        <Text
                          style={[
                            styles.text5,
                            styles.fdR,
                            styles.fwW,
                            styles.secondaryFont,
                          ]}
                        >
                          {data?.companyEmail2}
                        </Text>
                      </Link>
                    </>
                  )}

                  {/* website */}
                  {data?.website && (
                    <>
                      {(data?.companyPhoneNumber ||
                        data?.companyPhoneNumber2 ||
                        data?.companyEmail ||
                        data?.companyEmail2) && (
                          <View style={styles.borderSeparator}></View>
                        )}
                      <Link
                        src={`${data?.website}`}
                        style={[
                          styles.fdR,
                          styles.jcS,
                          styles.aliC,
                          styles.gap3,
                          styles.textDeco,
                          styles.textBlack,
                          styles.secondaryFont,
                        ]}
                      >
                        <Link src="" style={styles.iconWrapper}>
                          <FontAwesomeIcon
                            faIcon={faGlobe}
                            style={{
                              height: 15,
                              width: 15,
                              color: data?.colorCode,
                            }}
                          />
                        </Link>
                        <Text style={[styles.text5, styles.secondaryFont]}>
                          {data?.website}
                        </Text>
                      </Link>
                    </>
                  )}

                  {/* businessAddress */}
                  {data?.businessAddress && (
                    <>
                      {(data?.companyPhoneNumber ||
                        data?.companyPhoneNumber2 ||
                        data?.companyEmail ||
                        data?.companyEmail2 ||
                        data?.website) && (
                          <View style={styles.borderSeparator}></View>
                        )}
                      <Link
                        src={`http://maps.google.com/?q=${encodeURIComponent(
                          `${data?.companyName},${data?.businessAddress}`
                        )}`}
                        style={[
                          styles.fdR,
                          styles.jcS,
                          styles.aliC,
                          styles.gap3,
                          styles.textDeco,
                          styles.textBlack,
                        ]}
                      >
                        <Link src="" style={styles.iconWrapper}>
                          <FontAwesomeIcon
                            faIcon={faLocationDot}
                            style={{
                              height: 15,
                              width: 15,
                              color: data?.colorCode,
                            }}
                          />
                        </Link>
                        <Text
                          style={[
                            styles.text5,
                            styles.fdR,
                            styles.fwW,
                            styles.f1,
                            styles.secondaryFont,
                          ]}
                          hyphenationCallback={(e) => breakName(e)}
                        >
                          {data?.businessAddress}
                        </Text>
                      </Link>
                    </>
                  )}
                </View>
              </View>
            )}
          </React.Fragment>
        );
      default:
        break;
    }
  };

  const getButtonStyle: any = (style: string) => {
    switch (style) {
      case "1":
        return [styles.btnFilled, styles.borderRounded];

      case "2":
        return [styles.btnFilled, styles.rounded];

      case "3":
        return [styles.btnOutline, styles.borderRounded];

      case "4":
        return [styles.btnOutline, styles.rounded];

      default:
        break;
    }
  };

  const [ratio, setRatio]: any = useState();

  useEffect(() => {
    getImageAspectRatio(
      "https://images.pexels.com/photos/7692402/pexels-photo-7692402.jpeg",
      (aspectRatio: number) => {
        setRatio(aspectRatio);
      }
    );
  }, [data?.logoURL]);

  const height =
    data?.theme == "1" ? data?.logoSize : ratio * Number(data?.logoSize);

  const marginBottom = Number(height) / 2 - 0.25;

  return (
    <Document>
      <Page size={{ width: 500 }} style={[styles.previewContainer]}>
        {/* Card Header */}
        {data.bannerUrl ? (
          // With Banner
          <View
            style={{
              position: "relative",
              marginBottom: marginBottom * 16 + 10,
            }}
          >
            <Image src={data.bannerUrl} />

            <View
              style={{
                border: `${data?.displayBorder ? `2px solid ${data?.colorCode}` : 0
                  }`,
                borderRadius: borderRadius,
                padding: 10,
                marginBottom: 16,
                position: "absolute",
                left: 250 - (data?.logoSize * 16) / 2 - 10,
                bottom: -(marginBottom * 16 + 10),
              }}
            >
              <Image
                src={data.logoURL}
                style={{
                  aspectRatio: data?.theme == "1" ? 1 : "unset",
                  width: data?.logoSize * 16,
                  borderRadius: borderRadius,
                }}
              />
            </View>
          </View>
        ) : (
          // Only Logo
          <View
            style={{
              border: `${data?.displayBorder ? `2px solid ${data?.colorCode}` : 0
                }`,
              borderRadius: borderRadius,
              marginVertical: 20,
              padding: 10,
              width: data?.logoSize * 16 + 24,
              marginLeft: "auto",
              marginRight: "auto",
            }}
          >
            <Image
              src={data.logoURL}
              style={{
                aspectRatio: data?.theme == "1" ? 1 : "unset",
                width: data?.logoSize * 16,
                borderRadius: borderRadius,
              }}
            />
          </View>
        )}

        {/* Sequence Elements */}
        {data?.sequence.split(",").map((x: string, i: number) => {
          if (!isNaN(Number(x))) {
            return (
              <View style={{ width: 460, margin: "auto" }}>
                {getPdfComponent(x)}
              </View>
            );
          } else {
            const isCustomButton = x[0] == "B";
            const item: any = isCustomButton
              ? data?.customButtons?.find((btn: any) => btn.ref == x)
              : data?.customSection?.find((sec: any) => sec.ref == x);

            if (item) {
              if (isCustomButton) {
                // Custom Button
                return (
                  <View style={{ width: 460, margin: "auto" }}>
                    <Link
                      src={item.type == 1 ? item.link : item.file}
                      style={[
                        styles.textDeco,
                        styles.mb,
                        styles.btnLink,
                        ...getButtonStyle(item.buttonStyle),
                      ]}
                    >
                      <Text style={[styles.secondaryFont]}>{item.name}</Text>
                    </Link>
                  </View>
                );
              } else {
                // Custom Section
                return (
                  <View
                    style={[
                      styles.personalContainer,
                      styles.mb,
                      { width: 460, margin: "auto" },
                    ]}
                    key={i}
                  >
                    <View
                      style={[
                        styles.subHeading,
                        item.images.length > 0 ? styles.mb4 : {},
                      ]}
                    >
                      <Text
                        style={[
                          styles.head3,
                          styles.fonts,
                          item?.description ? styles.mb : {},
                        ]}
                      >
                        {item.title}
                      </Text>
                      {item?.description && (
                        <Text
                          style={[
                            styles.capitalizeText,
                            styles.previewDesignation,
                            styles.secondaryFont,
                            styles.text5,
                            styles.lh4,
                          ]}
                        >
                          {item?.description}
                        </Text>
                      )}
                    </View>
                    {item?.images?.length > 0 && (
                      <View>
                        {item.viewType == 1 ? (
                          <View
                            style={{
                              rowGap: 10,
                            }}
                          >
                            {item?.images?.map((img: any, i: number) => {
                              return (
                                <Image
                                  // src={
                                  //   "https://images.pexels.com/photos/9130877/pexels-photo-9130877.jpeg"
                                  // }
                                  src={img.img}
                                  style={{
                                    borderRadius: 8,
                                  }}
                                  key={i}
                                />
                              );
                            })}
                          </View>
                        ) : (
                          <View
                            style={{
                              display: "flex",
                              flexDirection: "row",
                              flexWrap: "wrap",
                              gap: 10,
                            }}
                          >
                            {item?.images?.map((img: any, i: number) => {
                              return (
                                <Image
                                  src={img.img}
                                  // src={
                                  //   "https://images.pexels.com/photos/9130877/pexels-photo-9130877.jpeg"
                                  // }
                                  style={{
                                    width: 208,
                                    borderRadius: 8,
                                  }}
                                  key={i}
                                />
                              );
                            })}
                          </View>
                        )}
                      </View>
                    )}
                  </View>
                );
              }
            }
          }
        })}
      </Page>
    </Document>
  );
};

const isEmptyObject = (obj:any) => {
  return Object.keys(obj).length === 0 && obj.constructor === Object;
};

const GetUrlForPdf: React.FC<Props> = ({ id, getCardPdfData }) => {
  const [loadId, setLoadId] = useState<number | null>(null);
  const [dataLoaded, setDataLoaded] = useState(false);
  const [pdfFile,setPdfFile] = useState<any>(null)
  const [isLoader,setIsLoader]=useState(false)
  const [cardPdfInfo,setCardPdfInfo]=useState<any>(null);

  useEffect( () => {
    if (loadId == id) {
      getCardPdfData(id, (data:any) => {
        setCardPdfInfo(data);
      });
    }
  }, [loadId]);

  useEffect(() => {
    if (cardPdfInfo && !isEmptyObject(cardPdfInfo.data) && loadId === id) {
      setDataLoaded(true);
    } 
  }, [cardPdfInfo]);

  useEffect(() => {
    if (cardPdfInfo == false) {
      setIsLoader(false)
    } 
  }, [cardPdfInfo]);

  useEffect(() => {

    const generateAndDownloadPDF = async () => {
      if (dataLoaded && cardPdfInfo && cardPdfInfo.data ) {

        const fontFile2 = `${import.meta.env.VITE_REACT_APP_S3_FONT_URL}${getFontFileName(cardPdfInfo.data?.secondaryFont)}-Regular.ttf`;
        const fontFile = `${import.meta.env.VITE_REACT_APP_S3_FONT_URL}${getFontFileName(cardPdfInfo.data?.fonts)}-Regular.ttf`;
      
          document.fonts.load("1rem " + cardPdfInfo.data?.fonts);
          document.fonts.load("1rem " + cardPdfInfo.data?.secondaryFont);
      
          Font.register({
            family: `${cardPdfInfo.data?.secondaryFont}`,
            src: fontFile2,
          });
      
          Font.register({
            family: `${cardPdfInfo.data?.fonts}`,
            src: fontFile,
          });

        const blob = await pdf(
          <GeneratePDF data={cardPdfInfo.data} />
        ).toBlob();
        
        const blobUrl = URL.createObjectURL(blob);
        setPdfFile(blobUrl)

        // setDataLoaded(false);
      }
    };
    generateAndDownloadPDF();

  }, [dataLoaded,cardPdfInfo]);

  useEffect(()=>{

    if(pdfFile != null && loadId === id ){

        // Create an anchor element
        const a = document.createElement('a');
        a.href = pdfFile;
        a.download = `${createCardLink(`${cardPdfInfo.data?.cardName} ${cardPdfInfo.data?.companyName}`)}.pdf`;
        document.body.appendChild(a);
        a.click();  
        document.body.removeChild(a);
        URL.revokeObjectURL(pdfFile);
        
        setPdfFile(null)
        setLoadId(null);
        setIsLoader(false)
    }
  },[pdfFile,cardPdfInfo])

  const handleDownloadClick = () => {
    setLoadId(id);
    setDataLoaded(false); 
    setIsLoader(true)
  };

  return (
    <>  
      {isLoader ? (
        <div
          className="h-100  bg-light-success btn-sm rounded-2 cursor-pointer p-3 d-flex flex-column border border-hover border-gray-300"
          title="PDF"
        >
          <div className="w-100 align-items-center d-flex h-100">
            <Loader width={30} />
          </div>
         
        </div>
      ) : (
        <button
          className="w-100 bg-light-success btn-sm rounded-2 cursor-pointer p-3 d-flex flex-column border border-hover border-gray-300"
          title="PDF"
          onClick={handleDownloadClick}
        >
          <i className="fa-solid fa-download fs-4 text-success mb-1" ></i>
          <span className="fw-semibold text-success fs-7 mt-1">PDF</span>
        </button>
      )}
    </>
  );
};

const mapStateToProps = (state: any) => {
  return {
    cardPdfInfo: state.getCardPdfDataReducer,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    getCardPdfData: (id: number,data:any) => dispatch(getCardPdfData(id,data)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(GetUrlForPdf);