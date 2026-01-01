import { ErrorMessage, Field, Formik } from "formik";
import { connect } from "react-redux";
import * as Yup from "yup";
import { Modal } from "react-bootstrap";
import { Title } from "../../common/Title";
import { useLocation, useNavigate } from "react-router";
import { cmsRelativePath, socialRelativePath } from "@helpers/relativePath";
import { CMS_LATEST_UPDATES, SOCIAL_VIEW_POST } from "@helpers/RoutesConstant";
import {
  gcd,
  getHashTagFromCaption,
  showToastMessageFailure,
} from "@helpers/helperFunction";
import Ai from "../../common/Ai";
import {
  getBrandInfoAction,
  getUserLocationAction,
} from "@src/app/reducers/onBoardingReducers/onboardingAction";
import { useEffect, useRef, useState } from "react";
import { CMS_USER_IMAGES, CMS_USER_IMG, GENERATE_WEB_UPDATE, AI_URL } from "@helpers/config";
import TextArea from "../../common/TextArea";
import {
  addPostToSocialChannels,
  addScheduleToSocialChannels,
} from "@src/app/reducers/socialReducers/connectAccount/connectAccountAction";
import { GoogleOAuthProvider } from "@react-oauth/google";
import Slider from "react-slick";
import { getFramesbyUserId } from "@src/app/reducers/adminReducers/frameByUserId/framesByUserIdAction";
import "slick-carousel/slick/slick.scss";
import "slick-carousel/slick/slick-theme.scss";
import TransparentFrame from "@assets/images/transparent-frame.png";
import CropperModal from "../../common/Modals/CropperModal";
import SocialAccount from "../../common/SocialAccount";
import { isEmpty } from "lodash";
import FixedHeader from "../../common/FixedHeader";
import PostTime from "../../common/PostTime";
import {
  postOptions,
  postOptionsModel,
} from "@src/app/helpers/globalVariables";
import LoadingModal from "../../common/Modals/LoadingModal";
import axios, { AxiosError } from "axios";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import { platform } from "os";
import { VALIDATE_ASCII } from "@src/app/helpers/GlobalConstants";
import Loader from "../../common/Loader";
import { toast } from "react-toastify";
import { Sortable } from "@shopify/draggable";
import { KTSVG } from "@src/_metronic/helpers";
import { FilterFilesBasedOnSize, ImageCompressor, validateAspectRatio } from "./socialMediaHelperService";
import { uploadFileToS3 } from "@src/app/services/s3/s3Uploader";

interface props {
  brandInfo: any;
  getBrandInfo: Function;
  getLocations: Function;
  LocationList: any;
  framesData: any;
  getAllFrames: Function;
  postUpdate: Function;
  posting: boolean;
  scheduleUpdate: Function;
}
interface MediaDimension {
  postHeight: number;
  postWidth: number;
  frameHeight: number;
  frameWidth: number;
}
interface otherMedia {
  MediaUrl: string;
  PostMediaType: string;
  Sequence?: number;
  id?: number;
}
const AddUpdates = ({
  postUpdate,
  brandInfo,
  getBrandInfo,
  getLocations,
  framesData,
  getAllFrames,
  posting,
  scheduleUpdate,
}: props) => {
  const navigate = useNavigate();
  const location = useLocation();
  const defaultFrame = { id: 0, framePath: TransparentFrame };
  const isPost = location.pathname === "/post/add-post-update";

  const [image, setImage] = useState<Blob | null>();
  const [imagePreview, setImagePreview] = useState<string>();
  const [imageName, setImageName] = useState<string>("");
  const [frames, setFrames] = useState(
    framesData ? [defaultFrame, ...framesData] : [defaultFrame]
  );
  const [otherMedia, setOtherMedia] = useState<otherMedia[]>([]);
  const [sequence, setSequence] = useState<number[]>([]);
  const [uploaded, setUploaded] = useState<number>(0);
  const [isMediaLoading, setIsMediaLoading] = useState<boolean>(false);
  const [mediaDuration, setMediaDuration] = useState<number>(0);
  const [mediaDimension, setMediaDimension] = useState<MediaDimension>({
    postHeight: 0,
    postWidth: 0,
    frameHeight: 0,
    frameWidth: 0,
  });
  const [err, setErr] = useState("");
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [description, setDescription] = useState<string>("");
  const [loadingText, setLoadingText] = useState<string>("");
  const [showGenerateImageModal, setShowGenerateImageModal] = useState<boolean>(false);
  const [imageTitle, setImageTitle] = useState<string>("");
  const [isGeneratingImage, setIsGeneratingImage] = useState<boolean>(false);
  const [inputImageFile, setInputImageFile] = useState<File | null>(null);
  const [inputImagePreview, setInputImagePreview] = useState<string>("");
  // Generate Image options
  const [colorToneMode, setColorToneMode] = useState<"any" | "picker">("any");
  const [colorToneColor, setColorToneColor] = useState<string>("");
  const [bgMode, setBgMode] = useState<"any" | "light" | "dark" | "picker">("any");
  const [bgColor, setBgColor] = useState<string>("#FFFFFF");
  const [aspectRatio, setAspectRatio] = useState<"auto" | "1:1" | "1.91:1">("1:1");
  const [imageType, setImageType] = useState<string>("Professional");
  const [captionOnImage, setCaptionOnImage] = useState<boolean>(false);
  const formikSetFieldValueRef = useRef<Function | null>(null);
  const formikSetFieldErrorRef = useRef<Function | null>(null);
  const formikSetTouchedRef = useRef<Function | null>(null);
  const formikSetFieldTouchedRef = useRef<Function | null>(null);
  const formikTouchedRef = useRef<any>(null);
  const [selectedFrameIndex, setSelectedFrameIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedFrameIndex !== null && frames[selectedFrameIndex] && formikSetFieldValueRef.current) {
      formikSetFieldValueRef.current("FrameId", frames[selectedFrameIndex].id);
    }
  }, [selectedFrameIndex, frames]);

  useEffect(() => {
    getAllFrames();
    getBrandInfo();
    getLocations();
    
    // Set default color if not already set
    if (!colorToneColor) {
      setColorToneColor("#000000");
    }
  }, []);

  // Additional useEffect to handle brand color when component first loads
  useEffect(() => {
    if (brandInfo && brandInfo.brandColor) {
      // Ensure the color has a # prefix
      const formattedColor = brandInfo.brandColor.startsWith('#') ? brandInfo.brandColor : `#${brandInfo.brandColor}`;
      setColorToneColor(formattedColor);
      setColorToneMode("picker");
    }
  }, []);

  // Initialize defaults based on brand info when brand info is available
  useEffect(() => {
    if (brandInfo) {
      // Get brand color from brandInfo.brandColor
      const brandColor = brandInfo?.brandColor || brandInfo?.data?.brandColor;
      
      if (brandColor && typeof brandColor === "string" && brandColor.trim()) {
        // Ensure the color has a # prefix
        const formattedColor = brandColor.trim().startsWith('#') ? brandColor.trim() : `#${brandColor.trim()}`;
        setColorToneColor(formattedColor);
        setColorToneMode("picker"); // Set to picker mode when brand color is found
      } else {
        // If no brand color found, set a default color
        setColorToneColor("#000000");
      }
    }
  }, [brandInfo]);

  useEffect(() => {
    if (framesData) setFrames([defaultFrame, ...framesData]);
  }, [framesData]);

  const onSubmit = async (values: any) => {
    const { Caption, hashTags } = getHashTagFromCaption(description != "" ? description : values.Caption);
    const media = sequence.map((seq, index) => { return { ...otherMedia[seq], Sequence: index } });
    values.CustomImage = media[0]?.MediaUrl;

    if (values.Platform.some((x: any) => x.socialPlatformId === 2)) {
      const aspectRatioError = await validateAspectRatio(media, 0.8, 1.91);
      if (aspectRatioError) {
        toast.error(aspectRatioError);
        return;
      }
    }

    const newFormData: any = {
      ...values,
      Caption,
      HashTags: hashTags,
      Platform: JSON.stringify(
        values.mediaType === "IMAGE"
          ? values.Platform.filter((x: any) => {
            if (media.length > 1 && (x.socialPlatformId === 6 || x.socialPlatformId === 5)) {
              return false;
            }
            if (media.length > 4 && x.socialPlatformId === 3) {
              return false;
            }
            if (x.socialPlatformId == 7) {
              return false;
            }
            return true;
          })
          : values.Platform.filter((x: any) => x.socialPlatformId !== 6 && (x.socialPlatformId !== 3 || mediaDuration <= 140))
      ),
      CustomMedia:
        values.mediaType == "IMAGE" ? values.CustomImage : values.CustomVideo,
      App: isPost ? "post" : "web",
    };
    if (otherMedia.length > 0) {
      newFormData.OtherMedia = media.slice(1, otherMedia.length);
    }
    if (values?.scheduleDate && values.postMode == 102) {
      setLoadingText("Scheduling...");
      scheduleUpdate(
        { ...newFormData, scheduleDate: values.scheduleDate },
        () =>
          navigate(
            isPost
              ? socialRelativePath(SOCIAL_VIEW_POST)
              : cmsRelativePath(CMS_LATEST_UPDATES)
          )
      );
    } else {
      setLoadingText("Posting...");
      postUpdate(newFormData, () =>
        navigate(
          isPost
            ? socialRelativePath(SOCIAL_VIEW_POST)
            : cmsRelativePath(CMS_LATEST_UPDATES)
        )
      );
    }
  };

  const validationSchema = Yup.object().shape({
    CustomImage: Yup.string().test(
      "check",
      "Image / Video is required",
      function (value) {
        if (this.parent.mediaType == "IMAGE") {
          if (!value) {
            return false;
          } else {
            return true;
          }
        }
        return true;
      }
    ),
    CustomVideo: Yup.string().test(
      "validateVideo",
      "Image / Video is required",
      function (value) {
        if (this.parent.mediaType === "VIDEO") {
          if (!value) {
            return false;
          } else {
            return true;
          }
        }
        return true;
      }
    ),
    Title: Yup.string().required(`Title is required`),
    Caption: Yup.string().required(`Description is required`),
    Platform: Yup.array().min(1, "At least one platform is required"),
  });

  type IAccounts = {
    socialPlatformId: number;
    firstName?: string;
    lastName?: string;
    pageName?: string;
    userName?: string;
  };

  const sliderSettings = {
    slidesToShow: 1,
    slidesToScroll: 1,
    infinite: false,
    dots: true,
    focusOnSelect: false,
    arrows: false,
    initialSlide: 0,
    className: "carousel-container",

    draggable: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 1,
        },
      },

      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  const initialValues: {
    Id: number;
    CustomImage: string | null;
    Caption: string;
    Title: string;
    TemplateId: number;
    HashTags: never[];
    FrameId: string;
    UserId?: string;
    Platform: IAccounts[];
    CategoryId: string;
    SubCategoryId: string;
    tempTag: string;
    postMode: postOptionsModel;
    CustomVideo: string | null;
    mediaType: string;
    PostOriginMode: string;
  } = {
    Id: 0,
    CustomImage: "",
    Caption: "",
    Title: "",
    TemplateId: 0,
    HashTags: [],
    FrameId: "0",
    Platform: [],
    CategoryId: "0",
    SubCategoryId: "0",
    tempTag: "",
    postMode: postOptions[0],
    CustomVideo: "",
    mediaType: "IMAGE",
    PostOriginMode: "CUSTOMPOST"
  };

  const onFileDelete = (setFieldValue: Function) => {
    setImageName("");
    setImage(null);
    setImagePreview("");
    const fileInput: any = document.getElementsByName("CustomImageFile")[0];
    fileInput.value = null;
    setFieldValue("CustomImage", "");
    setFieldValue("CustomVideo", "");
    setFieldValue("OtherMedia", []);
    setOtherMedia([]);
    setSequence([]);
    setUploaded(0);
    if (framesData) {
      setFrames([defaultFrame, ...framesData]);
    }
    setFieldValue("mediaType", "IMAGE");
  };

  const onFileUploadValidation = async (e: any) => {
    const files = e.target.files;
    if (!files) return false;
    const fileList = Array.from(files) as File[];
    // 1. Check if more than 10 files are uploaded
    if (fileList.length > 10 || otherMedia.length + fileList.length > 10) {
      toast.error("You can upload maximum 10 files.");
      return false;
    }
    // 2. Check if more than one video file is uploaded
    const videoFiles = fileList.filter((file: File) => file.type.startsWith('video/'));
    if (videoFiles.length > 1) {
      toast.error("You can only upload one video file.");
      return false;
    }
    // 3. Check if both video and image files are uploaded together
    const imageFiles = fileList.filter((file: File) => file.type.startsWith('image/'));
    if ((imageFiles.length > 0 && videoFiles.length > 0) || (otherMedia.length > 0 && videoFiles.length > 0)) {
      toast.error("You can upload either image or video");
      return false;
    }
    // 4. Check if any GIF file is uploaded
    const gifFiles = fileList.filter((file: File) => file.type === 'image/gif');
    if (gifFiles.length > 0) {
      toast.error("GIF files are not allowed.");
      return false;
    }
    return true;
  }

  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;
    const isPrevented = (element: any, classesToPrevent: any) => {
      let currentElem = element;
      let isParent = false;

      while (currentElem) {
        const hasClass = Array.from(currentElem.classList).some((cls) =>
          classesToPrevent.includes(cls)
        );
        if (hasClass) {
          isParent = true;
          currentElem = undefined;
        } else {
          currentElem = currentElem.parentElement;
        }
      }
      return isParent;
    };

    const sortable = new Sortable(container, {
      draggable: ".draggable",
      handle: ".draggable-handle",
      mirror: {
        appendTo: "body",
        constrainDimensions: true,
      },
    });

    sortable.on("drag:start", (event) => {
      const currentTarget = event.originalEvent.target;

      if (isPrevented(currentTarget, ["no-drag"])) {
        event.cancel();
      }
    });

    sortable.on("drag:stop", (event) => {
      const items = Array.from(
        event.sourceContainer.querySelectorAll(".draggable")
      );

      const updatedSequence = items.reduce((acc: any, item: any) => {
        if (!item.classList.contains("draggable--original")) {
          return [...acc, parseInt(item.getAttribute("data-id"))];
        }
        return acc;
      }, []);
      setSequence(updatedSequence);
    });
    return () => {
      sortable.destroy();
    };
  }, [containerRef.current, otherMedia]);


  const onMediaDelete = (index: number, url: string, setFieldValue: Function) => {
    const newMediaWithSequence = sequence.filter((seq) => seq !== index).map((seq) => {
      return otherMedia[seq];
    })
    if (url === imagePreview) {
      setImagePreview(newMediaWithSequence[sequence.indexOf(index) - 1]?.MediaUrl || newMediaWithSequence[0]?.MediaUrl);
    }
    setSequence(newMediaWithSequence.map((media, index) => index));
    setOtherMedia(newMediaWithSequence);
  }

  const handleGenerateImage = async (setFieldValue: Function) => {
    if (!imageTitle.trim()) {
      toast.error("Please enter an image title");
      return;
    }

    setIsGeneratingImage(true);
    try {
      let inputImageBase64 = "";
      
      // If user uploaded an input image, convert it to base64
      if (inputImageFile) {
        inputImageBase64 = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => {
            const result = reader.result as string;
            // Remove the data:image/...;base64, prefix
            const base64 = result.split(',')[1];
            resolve(base64);
          };
          reader.onerror = reject;
          reader.readAsDataURL(inputImageFile);
        });
      }

      const imageFor = location.pathname.includes("/web/") ? "Website" : "Social Media Post";
      const response = await axios.post(`${AI_URL}/GenerateCustomImage`, {
        context: imageTitle,
        inputImageBase64: inputImageBase64,
        options: {
          colorTone:
            colorToneMode === "any" ? "any" : { type: "picker", value: colorToneColor },
          background:
            bgMode === "any" || bgMode === "light" || bgMode === "dark"
              ? bgMode
              : { type: "picker", value: bgColor },
          aspectRatio: aspectRatio,
          imageType: imageType,
          captionOnImage: captionOnImage,
          imageFor: imageFor,
        },
      });

      if (response.data?.success && response.data?.data?.imageUrl) {
        const imageUrl = response.data.data.imageUrl;
        
        // Add generated image while preserving existing images
        const newMediaItem: otherMedia = {
          MediaUrl: imageUrl,
          PostMediaType: "IMAGE",
          id: Date.now()
        };
        setOtherMedia((prev) => {
          const updated = [...prev, newMediaItem];
          return updated;
        });
        
        // Wait for image to load before setting as preview
        const img = new Image();
        img.onload = () => {
          setImagePreview(imageUrl);
          setFieldValue("CustomImage", imageUrl);
        };
        img.onerror = () => {
          // If image fails to load, still set it but show error
          setImagePreview(imageUrl);
          setFieldValue("CustomImage", imageUrl);
          toast.error("Image generated but may not display properly");
        };
        img.src = imageUrl;
        // Ensure mediaType is IMAGE
        setFieldValue("mediaType", "IMAGE");
        // Clear validation error and touched for media fields if any
        if (formikSetFieldErrorRef.current) {
          formikSetFieldErrorRef.current("CustomImage", undefined);
          formikSetFieldErrorRef.current("CustomVideo", undefined);
        }
        if (formikSetFieldTouchedRef.current) {
          formikSetFieldTouchedRef.current("CustomImage", false);
          formikSetFieldTouchedRef.current("CustomVideo", false);
        }
        
        // Update sequence by appending
        setSequence((prev) => [...prev, prev.length]);
        
        // Close modal and reset title
        setShowGenerateImageModal(false);
        setImageTitle("");
        setInputImageFile(null);
        setInputImagePreview("");
        setImageType("Professional");
        setCaptionOnImage(false);
        
        toast.success("Image generated successfully!");
      } else {
        toast.error("Failed to generate image");
      }
    } catch (error: any) {
      console.error("Error generating image:", error);
      toast.error(error?.response?.data?.message || "Failed to generate image");
    } finally {
      setIsGeneratingImage(false);
    }
  };

  return (
    <>
      <div className="app-container container-xxl pt-3 pt-lg-0">
        <Formik
          initialValues={initialValues}
          onSubmit={onSubmit}
          validationSchema={validationSchema}
        >
          {({
            values,
            setFieldValue,
            errors,
            touched,
            setFieldError,
            setTouched,
            setFieldTouched,
            handleSubmit,
          }) => {
            // Store setFieldValue for use in modal
            formikSetFieldValueRef.current = setFieldValue;
            formikSetFieldErrorRef.current = setFieldError;
            formikSetTouchedRef.current = setTouched;
            formikSetFieldTouchedRef.current = setFieldTouched;
            formikTouchedRef.current = touched;
            
            return (
              <form onSubmit={handleSubmit}>
                <FixedHeader>
                  <Title
                    titleName={`Add ${isPost ? "Post" : "Update"}`}
                    breadcrumbClass="d-none"
                  >
                    <PostTime />
                  </Title>
                </FixedHeader>
                <div className="row add-update">
                  <div className="col-md-5">
                    <div className="col-md-12">
                      <Field
                        type="file"
                        name="CustomImageFile"
                        id="CustomImageFile"
                        style={{ display: "none" }}
                        onChange={async (e: any) => {
                          // File upload validation
                          if (!(await onFileUploadValidation(e)))
                            return;
                          if (e.target.files[0].type.includes("image")) {
                            let files: any;
                            e.preventDefault();
                            if (e.dataTransfer) {
                              files = e.dataTransfer.files;
                            } else if (e.target) {
                              files = e.target.files;
                            }
                            const reader = new FileReader();
                            reader.onload = async () => {
                              setImage(reader.result as any);
                              const fileList = Array.from(files) as File[];
                              const compressImage = await ImageCompressor(fileList, undefined, 1200, undefined);
                              const formData = new FormData();
                              compressImage.forEach((file: File) => {
                                formData.append('files', file);
                              });
                              try {
                                setIsMediaLoading(true);
                                const { data } = await axios.post(`${CMS_USER_IMAGES}?isWeb=${isPost ? "false" : "true"}`, formData, {
                                  onUploadProgress: (data) => {
                                    setUploaded(Math.round((data.loaded / data.total) * 100));
                                  },
                                });
                                setIsMediaLoading(false);
                                // console.log("API Response Of Data", data);
                                setImagePreview(otherMedia.length > 0 ? otherMedia[0].MediaUrl : data?.data[0]);
                                setImage(otherMedia.length > 0 ? otherMedia[0].MediaUrl : files[0]);
                                setFieldValue("CustomImage", otherMedia.length > 0 ? otherMedia[0].MediaUrl : data?.data[0]);
                                setFieldValue("mediaType", "IMAGE");
                                // Clear validation state for media fields on successful image upload
                                if (formikSetFieldErrorRef.current) {
                                    formikSetFieldErrorRef.current("CustomImage", undefined);
                                    formikSetFieldErrorRef.current("CustomVideo", undefined);
                                }
                                // Reset touched state only for media fields to hide validation errors
                                if (formikSetFieldTouchedRef.current) {
                                    formikSetFieldTouchedRef.current("CustomImage", false);
                                    formikSetFieldTouchedRef.current("CustomVideo", false);
                                }
                                const newOtherMedia: otherMedia[] = data?.data.map((media: string, index: number) => {
                                  return { "MediaUrl": `${media}`, "PostMediaType": "IMAGE", id: Date.now() + index };
                                });
                                setOtherMedia((prevOtherMedia) => [...prevOtherMedia, ...newOtherMedia]);
                                setSequence((prevSequence) => [...prevSequence, ...newOtherMedia.map((media, index) => prevSequence.length + index)]);

                              } catch (e) {
                                setImage(null);
                                setImagePreview("");
                                setFieldValue("CustomImage", "");
                                setIsMediaLoading(false);
                              }
                            };
                            reader.readAsDataURL(files[0]);
                          } else {
                            const file = e.target.files[0];

                            // Check validations of video
                            // Size
                            const maxSize = 100 * 1024 * 1024; // 100MB in bytes
                            const size = file.size; // bytes
                            const fileType = file.type; // MIME type
                            const extension = file.name //extension
                              .split(".")[1]
                              .toLowerCase();

                            if (size >= maxSize) {
                              setErr("Upload video of size 100MB or less");
                            } else if (
                              !(extension === "mp4" || extension === "mov" || fileType == "video/mp4" || fileType == "video/quicktime")
                            ) {
                              setErr(
                                "Upload video in .MP4 or .MOV formats only"
                              );
                            } else {
                              let video = document.createElement("video");
                              video.setAttribute(
                                "src",
                                window.URL.createObjectURL(file)
                              );

                              video.onloadedmetadata = async function (
                                event: any
                              ) {
                                // Duration
                                const maxDuration = 15 * 60; //15 mins in secs
                                const duration = event?.currentTarget?.duration; //secs
                                setMediaDuration(duration);

                                // Aspect Ratio
                                const aspectRatio =
                                  event?.currentTarget?.videoWidth /
                                  event?.currentTarget?.videoHeight;
                                const maxRatio =
                                  aspectRatio >= 0.01 && aspectRatio <= 10;

                                if (duration > maxDuration) {
                                  setErr(
                                    "Upload video of duration 15 mins or less"
                                  );
                                } else if (!maxRatio) {
                                  setErr(
                                    "Aspect ratio should be between 0.01:1 and 10:1, we recommend 9:16 to avoid cropping or blank space."
                                  );
                                } else {
                                  setErr("");
                                  setImageName(file.name);
                                  setFieldValue("mediaType", "VIDEO");

                                  const formData = new FormData();
                                  formData.append("file", file);
                                  setIsMediaLoading(true);
                                  
                                  try {
                                    const { url } = await uploadFileToS3(file, (progress) => {
                                      setUploaded(progress);
                                    });
                                    setFieldValue("CustomVideo", url);
                                    setIsMediaLoading(false);
                                    // Clear validation state for media fields on successful video upload
                                    if (formikSetFieldErrorRef.current) {
                                        formikSetFieldErrorRef.current("CustomImage", undefined);
                                        formikSetFieldErrorRef.current("CustomVideo", undefined);
                                    }
                                    // Reset touched state only for media fields to hide validation errors
                                    if (formikSetFieldTouchedRef.current) {
                                        formikSetFieldTouchedRef.current("CustomImage", false);
                                        formikSetFieldTouchedRef.current("CustomVideo", false);
                                    }
                                  } catch (error: any) {
                                    setImageName("");
                                    setFieldValue("mediaType", "IMAGE");
                                    setIsMediaLoading(false);

                                    showToastMessageFailure(
                                      error?.response?.data?.errors?.[""]?.[0] || "Something went wrong"
                                    );
                                  }
                                }
                              };
                            }
                          }
                        }}
                        accept={otherMedia.length > 0 ? "image/*" : "video/*,image/*"}
                        multiple
                      />

                      {/* Upload, Generate, and Remove Buttons - All in Same Row */}
                      <div className="d-flex gap-2 mb-3 align-items-center">
                        {/* Upload Image/Video Button */}
                        <div className={`${otherMedia.length > 0 ? "flex-fill" : "flex-fill"}`}>
                          <label
                            htmlFor="CustomImageFile"
                            className={`w-100 form-control form-control-lg d-flex align-items-center justify-content-center ${touched["CustomImage"] &&
                              errors["CustomImage"] &&
                              "is-invalid inValidBorder"
                              } ${imageName !== "" && "d-none"}`}
                            style={{ cursor: 'pointer' }}
                          >
                            <i className="fa-solid fa-cloud-arrow-up me-2" />
                            {`${otherMedia.length > 0 ? "Add Image" : "Upload Image / Video"}`}
                          </label>
                        </div>

                        {/* Generate Image Button */}
                        <div className={`${otherMedia.length > 0 ? "flex-fill" : "flex-fill"}`}>
                          <button
                            type="button"
                            className="w-100 form-control form-control-lg d-flex align-items-center justify-content-center"
                            onClick={() => {
                              // Prefill popup title with current Title value
                              setImageTitle(values?.Title || "");
                              setShowGenerateImageModal(true);
                            }}
                            disabled={isMediaLoading || values.mediaType === "VIDEO"}
                            style={{ cursor: 'pointer' }}
                          >
                            <i className="fa-solid fa-magic-wand-sparkles me-2" />
                            Generate Image
                          </button>
                        </div>

                        {/* Remove Media Button - Small square button */}
                        {otherMedia.length > 0 && (
                          <div className="d-flex">
                            <button
                              type="button"
                              className="form-control form-control-lg d-flex align-items-center justify-content-center"
                              style={{ cursor: 'pointer' }}
                              onClick={() => onFileDelete(setFieldValue)}
                            >
                              <i className="fa-solid fa-trash" />
                            </button>
                          </div>
                        )}
                      </div>


                      {imageName !== "" && (
                        <div className="d-flex gap-3 align-items-center justify-content-between p-4 shadow-sm rounded-2">
                          <div className="fs-6 fw-semibold text-dark text-hover-primary upload-file-name text-truncate">
                            {imageName}
                          </div>
                          {!values.CustomImage && uploaded !== 100 ? (
                            <div className="w-25px">
                              <CircularProgressbar
                                value={uploaded}
                                styles={buildStyles({
                                  strokeLinecap: "butt",
                                  pathColor: "var(--kt-primary)",
                                })}
                              />
                            </div>
                          ) : (
                            <button
                              className="btn p-0"
                              onClick={() => onFileDelete(setFieldValue)}
                            >
                              <i className="text-hover-primary fa fa-solid fa-trash fs-6" />
                            </button>
                          )}
                        </div>
                      )}
                      <div className="fv-plugins-message-container">
                        <ErrorMessage
                          name={`CustomImage`}
                          component="div"
                          className="fv-help-block"
                        />
                        {err && <div className="fv-help-block">{err}</div>}
                      </div>
                    </div>

                    {(otherMedia.length > 0 || values.CustomVideo || isMediaLoading) && (
                      <div className="row mx-auto mb-8 mt-2 mt-md-5">
                        <div className="card p-1 p-md-5 mx-auto">
                          {(isMediaLoading && otherMedia.length == 0) && (<Loader />)}
                          <div className={`image-container`}>
                            <Slider
                              {...sliderSettings}
                              afterChange={(index: number) => setSelectedFrameIndex(index)}
                            >
                              {frames?.map((frameInfo: any, i: any) => {
                                return (

                                  <div
                                    className="position-relative"
                                    style={{ outline: "none" }}
                                    data-id={frameInfo.id}
                                    key={frameInfo.id}
                                  >
                                    {(values.CustomImage || values.CustomVideo) && (
                                      <>

                                        <div style={{ ...(mediaDimension.postHeight > mediaDimension.frameHeight ? { height: mediaDimension.frameHeight / 2 } : { height: `${mediaDimension.postHeight / 2}px` }) }} className="upper-frame-container">
                                          <img src={frameInfo.framePath} alt="Upper Frame" style={{ width: '100%' }}
                                            onLoad={(e) => {
                                              const imageElement = e.currentTarget as HTMLImageElement;
                                              setMediaDimension((prev: any) => ({
                                                ...prev,
                                                frameHeight: imageElement.height,
                                                frameWidth: imageElement.width,
                                              }));
                                            }} />
                                        </div>

                                        {values.mediaType === "IMAGE" ? (
                                          <img
                                            src={imagePreview}
                                            alt="Uploaded"
                                            className="media-element"
                                            onLoad={(e) => {
                                              const imageElement = e.currentTarget as HTMLImageElement;
                                              setMediaDimension((prev: any) => ({
                                                ...prev,
                                                postHeight: imageElement.height,
                                                postWidth: imageElement.width,
                                              }));
                                            }}
                                            style={{
                                              objectFit: 'cover',
                                              width: '100%',
                                              height: '100%',
                                            }}
                                          />
                                        ) : (
                                          <video
                                            src={values.CustomVideo as string}
                                            className="media-element"
                                            autoPlay
                                            loop
                                            muted
                                            onLoadedMetadata={(e) => {
                                              const videoElement = e.currentTarget;
                                              const parentRect = e.currentTarget?.parentElement?.getBoundingClientRect();
                                              setMediaDimension((prev: any) => ({
                                                ...prev,
                                                postHeight: parentRect?.height || videoElement.videoHeight,
                                                postWidth: parentRect?.width || videoElement.videoWidth,
                                              }));
                                            }}
                                            style={{
                                              objectFit: 'contain',
                                              height: '100%',
                                            }}
                                          />
                                        )}
                                        <div style={{ ...(mediaDimension.postHeight > mediaDimension.frameHeight ? { height: mediaDimension.frameHeight / 2 } : { height: `${mediaDimension.postHeight / 2}px` }) }} className="lower-frame-container">
                                          <img src={frameInfo.framePath} alt="Lower Frame" style={{ width: '100%' }} />
                                        </div>

                                      </>
                                    )}
                                    <noscript />
                                  </div>
                                );
                              })}
                            </Slider>
                          </div>
                        </div>
                      </div>)
                    }

                    {/*Draggable div here*/}
                    {(otherMedia.length > 1 || (isMediaLoading && otherMedia.length == 1)) &&
                      <div className="row mx-auto mt-8 mt-md-9" >
                        <div className="card p-2 p-md-5 mx-auto">
                          <div className={` image-list row g-3 g-lg-6`} ref={containerRef}>
                            {otherMedia.length > 0 && otherMedia.map((media: otherMedia, i: number) => {
                              return (
                                <div
                                  key={media.id}
                                  className="col-lg-3 col-md-4 col-sm-4 col-4 draggable"
                                  data-id={i}
                                >

                                  <div className={`card border-0`}>
                                    <div className="border-0 flex-nowrap">
                                      <div className="card-toolbar d-flex flex-nowrap justify-content-between align-items-start ps-1">
                                        <div className="draggable-handle ">
                                          <KTSVG
                                            path="/media/icons/duotune/arrows/arr033.svg"
                                            className="w-10px"
                                            svgClassName="svg-icon-drag"
                                          />
                                        </div>
                                        <button
                                          type="button"
                                          className="btn btn-sm btn-color-muted text-hover-danger p-0 no-drag"
                                          onClick={() => onMediaDelete(i, media.MediaUrl, setFieldValue)}
                                          title="Delete"
                                        >
                                          <KTSVG
                                            path="/media/icons/duotune/arrows/arr015.svg"
                                            className="me-0"
                                            svgClassName="svg-icon-drag"
                                          />
                                        </button>
                                      </div>
                                    </div>

                                    <div className={`d-flex flex-column`}>
                                      <div className={`d-flex justify-content-center align-items-center cursor-pointer `}>
                                        <div className={`${imagePreview === media.MediaUrl ? "border rounded border-primary" : ""}`}>
                                          <img
                                            alt={`${media.MediaUrl}`}
                                            src={`${media.MediaUrl}`}
                                            className="object-fit-contain product-img rounded hover-pointer"
                                            style={{ width: '100%' }}
                                            onClick={media.PostMediaType === "IMAGE" ? () => setImagePreview(media.MediaUrl) : undefined}
                                          />
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              );
                            })}
                            {(isMediaLoading && otherMedia.length != 0) && (
                              <div className="col-lg-3 col-md-4 col-sm-6 col-4 d-flex justify-content-center align-items-center"><Loader width={70} /> </div>)}
                          </div>
                        </div>
                      </div>}
                  </div>

                  <div className="col-md-7 pt-3 mt-md-0 pt-md-0">
                    <div className="row gy-3 gy-md-5">
                      <div className={`col-md-12 mt-md-5 `}>
                        <Field
                          type="text"
                          name={`Title`}
                          className={`form-control form-control-lg input-focus-border-line ${touched["Title"] &&
                            errors["Title"] &&
                            "is-invalid inValidBorder"
                            }`}
                          onChange={(e: any) => {
                            if (!VALIDATE_ASCII.test(e.target.value)) {
                              setFieldValue("Title", "");
                            } else {
                              setFieldValue("Title", e.target.value);
                            }
                          }}
                          placeholder={`Enter Title (Example: Independence Day Offer)`}
                        />
                        <div className="fv-plugins-message-container">
                          <ErrorMessage
                            name={`Title`}
                            component="div"
                            className="fv-help-block"
                          />
                        </div>
                      </div>
                      <div
                        className="col-md-12 mt-2 mt-md-4"
                        style={{ position: "relative" }}
                      >
                        <TextArea
                          id="web_update"
                          name="Caption"
                          placeholder="Click on AI to generate description"
                          className={`${touched["Caption"] && errors["Caption"] ? "is-invalid inValidBorder" : ""} form-control form-control-lg input-focus-border-line`}
                          style={{ minHeight: "190px", background: "white" }}
                        />
                        <div className="fv-plugins-message-container">
                          <ErrorMessage
                            name={`Caption`}
                            component="div"
                            className="fv-help-block"
                          />
                        </div>

                        <Ai
                          targetId="web_update"
                          callback={(e: string, aiTags: string[], caption: string) => {
                            if (caption) {
                              setDescription(caption);
                            }

                            if (e.length === (description != "" && description.length)) {
                              setDescription("");
                            }
                            setFieldValue("Caption", e);
                            // Clear validation error and reset touched state for Caption field
                            if (formikSetFieldErrorRef.current) {
                                formikSetFieldErrorRef.current("Caption", undefined);
                            }
                            if (formikSetTouchedRef.current) {
                                formikSetTouchedRef.current({ Caption: false }, false);
                            }
                          }}
                          dataLossConfirm={!isEmpty(values?.Caption)}
                          style={{
                            bottom: 0,
                            right: 10,
                            position: "absolute",
                          }}
                          data={{
                            context_key: "web_update",
                            context: values?.Title,
                            // one_line_explain:
                            //   brandInfo?.data?.siteOneLineDescription,
                            // category: brandInfo?.data?.businessType,
                            // company_type: brandInfo?.data?.businessType,
                            // company_name: brandInfo?.data?.companyName,
                            total_number_of_words: isPost ? 100 : 450,
                            // number_of_words: isPost ? 100 : 450,
                            // keywords: "",
                            // p_keywords:
                            //   brandInfo?.data?.primary_keyword.join(", "),
                            // s_keywords:
                            //   brandInfo?.data?.secondary_keyword.join(", "),
                            number_of_paragraphs: isPost ? 1 : 3,
                            number_of_keywords: 10,
                            // location: getCommaSeparatedString(
                            //   LocationList.data,
                            //   "name"
                            // ),
                            custom_page: isPost ? 0 : 1,
                          }}
                          field={
                            isPost
                              ? []
                              : [
                                {
                                  name: "extra_details",
                                  type: "textarea",
                                  placeholder: `Add more details`,
                                  rows: 4,
                                },
                              ]
                          }
                          dataUrl={GENERATE_WEB_UPDATE}
                          // previewEdit={true}
                          isValidationNeeded={values?.Title === ""}
                          validateCallback={() => {
                            setTouched({ Title: true }, true);
                          }}
                        />
                      </div>
                      <div className="col-md-12 mt-3 mt-md-4">
                        <div className="card">
                          <div className="card-body p-3 p-md-5">
                            <h5 className="card-title">
                              <div className="d-flex justify-content-between align-items-center flex-wrap-reverse">
                                <div className="d-flex justify-content-start align-items-center">
                                  <span className="pe-1">
                                    <img
                                      src="/media/others/selectedimg.png"
                                      style={{
                                        height: "25px",
                                        width: "25px",
                                      }}
                                      alt="img"
                                    ></img>
                                  </span>
                                  <span className="text5 fw-semibold mx-2">
                                    Select Platforms
                                  </span>
                                </div>
                              </div>
                            </h5>
                            <GoogleOAuthProvider
                              clientId={
                                import.meta.env.VITE_REACT_APP_GOOGLE_ID
                              }
                            >
                              <SocialAccount
                                onSelectionChange={(data: IAccounts[]) =>
                                  setFieldValue("Platform", data)
                                }
                                selectable
                                isWebUpdate={!isPost}
                                isVideo={values.CustomVideo != ""}
                                mediaCount={values.CustomImage || values.CustomVideo ? otherMedia.length : 0}
                                mediaDuration={mediaDuration}
                              />
                            </GoogleOAuthProvider>
                          </div>
                        </div>
                        <div className="fv-plugins-message-container">
                          <ErrorMessage
                            name={`Platform`}
                            component="div"
                            className="fv-help-block"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </form>
            );
          }}
        </Formik>

        <LoadingModal show={posting} loadingText={loadingText} />

        {/* Generate Image Modal */}
        <Modal 
          show={showGenerateImageModal} 
          centered 
          onHide={() => {
            if (!isGeneratingImage) {
              setShowGenerateImageModal(false);
              setImageTitle("");
              setInputImageFile(null);
              setInputImagePreview("");
              setImageType("Professional");
              setCaptionOnImage(false);
            }
          }}
        >
          <Modal.Header closeButton>
            <Modal.Title>Generate Image</Modal.Title>
          </Modal.Header>
          <Modal.Body>
                  <div className="mb-3">
                    <label htmlFor="imageTitle" className="form-label">
                      Image Title / Prompt
                    </label>
                    <textarea
                      className="form-control"
                      id="imageTitle"
                      rows={3}
                      value={imageTitle}
                      onChange={(e) => setImageTitle(e.target.value)}
                      placeholder="Enter a title or prompt for the image you want to generate"
                      disabled={isGeneratingImage}
                    />
                    <div className="form-text">
                      Describe what kind of image you want to generate.
                    </div>
                  </div>
                  
                  {/* Theme Color */}
                  <div className="mb-3">
                    <label className="form-label">Theme Color</label>
                    <div className="d-flex align-items-center gap-3 flex-wrap">
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          name="colorToneMode"
                          id="toneAny"
                          checked={colorToneMode === "any"}
                          onChange={() => setColorToneMode("any")}
                          disabled={isGeneratingImage}
                        />
                        <label className="form-check-label" htmlFor="toneAny">
                          Any
                        </label>
                      </div>
                      <div className="d-flex align-items-center gap-2">
                        <div className="form-check">
                          <input
                            className="form-check-input"
                            type="radio"
                            name="colorToneMode"
                            id="tonePicker"
                            checked={colorToneMode === "picker"}
                            onChange={() => setColorToneMode("picker")}
                            disabled={isGeneratingImage}
                          />
                          <label className="form-check-label" htmlFor="tonePicker">
                            Custom
                          </label>
                        </div>
                        <input
                          type="color"
                          className="form-control form-control-color"
                          value={colorToneColor || "#000000"}
                          onChange={(e) => setColorToneColor(e.target.value)}
                          disabled={isGeneratingImage || colorToneMode !== "picker"}
                          title="Choose Theme Color"
                          style={{
                            height: 'calc(1.7em)',
                            padding: '0',
                            marginTop: '-4px'
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Background Color */}
                  <div className="mb-3">
                    <label className="form-label">Background Color</label>
                    <div className="d-flex align-items-center gap-3 flex-wrap">
                      {[
                        { id: "bgAny", label: "Any", value: "any" },
                        { id: "bgLight", label: "Light", value: "light" },
                        { id: "bgDark", label: "Dark", value: "dark" },
                      ].map((opt) => (
                        <div className="form-check" key={opt.id}>
                          <input
                            className="form-check-input"
                            type="radio"
                            name="bgMode"
                            id={opt.id}
                            checked={bgMode === (opt.value as any)}
                            onChange={() => setBgMode(opt.value as any)}
                            disabled={isGeneratingImage}
                          />
                          <label className="form-check-label" htmlFor={opt.id}>
                            {opt.label}
                          </label>
                        </div>
                      ))}
                      <div className="d-flex align-items-center gap-2">
                        <div className="form-check">
                          <input
                            className="form-check-input"
                            type="radio"
                            name="bgMode"
                            id="bgPicker"
                            checked={bgMode === "picker"}
                            onChange={() => setBgMode("picker")}
                            disabled={isGeneratingImage}
                          />
                          <label className="form-check-label" htmlFor="bgPicker">
                            Custom
                          </label>
                        </div>
                        <input
                          type="color"
                          className="form-control form-control-color"
                          value={bgColor}
                          onChange={(e) => setBgColor(e.target.value)}
                          disabled={isGeneratingImage || bgMode !== "picker"}
                          title="Choose Background Color"
                          style={{
                            height: 'calc(1.7em)',
                            padding: '0',
                            marginTop: '-4px'
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Aspect Ratio */}
                  <div className="mb-3">
                    <label className="form-label">Aspect Ratio</label>
                    <div className="d-flex align-items-center gap-3 flex-wrap">
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          name="aspectRatio"
                          id="arAuto"
                          checked={aspectRatio === "auto"}
                          onChange={() => setAspectRatio("auto")}
                          disabled={isGeneratingImage}
                        />
                        <label className="form-check-label" htmlFor="arAuto">
                          Auto
                        </label>
                      </div>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          name="aspectRatio"
                          id="ar11"
                          checked={aspectRatio === "1:1"}
                          onChange={() => setAspectRatio("1:1")}
                          disabled={isGeneratingImage}
                        />
                        <label className="form-check-label" htmlFor="ar11">
                          Square
                        </label>
                      </div>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          name="aspectRatio"
                          id="ar191"
                          checked={aspectRatio === "1.91:1"}
                          onChange={() => setAspectRatio("1.91:1")}
                          disabled={isGeneratingImage}
                        />
                        <label className="form-check-label" htmlFor="ar191">
                          Portrait
                        </label>
                      </div>
                    </div>
                  </div>

                  {/* Image Type */}
                  <div className="mb-3">
                    <label htmlFor="imageType" className="form-label">Image Type</label>
                    <select
                      className="form-select"
                      id="imageType"
                      value={imageType}
                      onChange={(e) => setImageType(e.target.value)}
                      disabled={isGeneratingImage}
                    >
                      <option value="Professional">Professional</option>
                      <option value="Minimalist">Minimalist</option>
                      <option value="Modern">Modern</option>
                      <option value="Vintage">Vintage</option>
                      <option value="Futuristic">Futuristic</option>
                      <option value="Corporate">Corporate</option>
                      <option value="Festive">Festive</option>
                      <option value="Colorful">Colorful</option>
                      <option value="Product">Product</option>
                      <option value="Service">Service</option>
                    </select>
                  </div>

                  {/* Caption on Image */}
                  <div className="mb-3">
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="captionOnImage"
                        checked={captionOnImage}
                        onChange={(e) => setCaptionOnImage(e.target.checked)}
                        disabled={isGeneratingImage}
                      />
                      <label className="form-check-label" htmlFor="captionOnImage">
                        Caption on Image
                      </label>
                    </div>
                  </div>

                  <div className="mb-3">
                    <label htmlFor="inputImage" className="form-label">
                      Upload Image (Optional)
                    </label>
                    <p className="text-muted small mb-2">
                      Upload a product or custom image to generate AI image based on it
                    </p>
                    <div className="d-flex align-items-center gap-2">
                      <input
                        type="file"
                        className="form-control"
                        id="inputImage"
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            setInputImageFile(file);
                          }
                        }}
                        disabled={isGeneratingImage}
                      />
                      {inputImageFile && (
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-danger d-flex align-items-center justify-content-center"
                          style={{ width: '32px', height: '32px', padding: '0' }}
                          onClick={() => {
                            setInputImageFile(null);
                            setInputImagePreview("");
                          }}
                          disabled={isGeneratingImage}
                          title="Remove file"
                        >
                          <i className="fas fa-times" style={{ paddingRight: '0' }}></i>
                        </button>
                      )}
                    </div>
                  </div>
          </Modal.Body>
          <Modal.Footer>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setShowGenerateImageModal(false);
                setImageTitle("");
                setInputImageFile(null);
                setInputImagePreview("");
                setImageType("Professional");
                setCaptionOnImage(false);
              }}
              disabled={isGeneratingImage}
            >
              Cancel
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                if (formikSetFieldValueRef.current) {
                  handleGenerateImage(formikSetFieldValueRef.current);
                }
              }}
              disabled={isGeneratingImage || !imageTitle.trim()}
            >
              {isGeneratingImage ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  Generating...
                </>
              ) : (
                <>
                  <i className="fa-solid fa-magic-wand-sparkles me-2" />
                  Generate Image
                </>
              )}
            </button>
          </Modal.Footer>
        </Modal>
      </div>
    </>
  );
};

const mapStateToProps = (state: any) => {
  return {
    brandInfo: state.addBrandInfoReducer.res,
    LocationList: state.getUserLocationReducer.userLocationList,
    framesData: state.framesByUserIDReducer.frames.data,
    posting: state.postToSocialChannelReducer.loading,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    getBrandInfo: () => dispatch(getBrandInfoAction()),
    getLocations: () => dispatch(getUserLocationAction()),
    getAllFrames: () => dispatch(getFramesbyUserId()),
    scheduleUpdate: (data: object, callback: Function) =>
      dispatch(addScheduleToSocialChannels(data, callback)),
    postUpdate: (data: object, callback: Function) =>
      dispatch(addPostToSocialChannels(data, callback)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(AddUpdates);
