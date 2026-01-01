import { useEffect, useLayoutEffect, useState } from "react";
import { toast } from "react-toastify";
import defaultImage from "@assets/images/blank-image.svg";
import placeholderImage from "@assets/images/placeholder.jpg";
import { appsInfo } from "./globalVariables";
import { cmsRelativePath } from "./relativePath";
import { CMS_ANALYTICS } from "./RoutesConstant";

export interface searchparam {
  PageNumber?: any;
  pagesize?: any;
  orderby?: string;
  search?: string;
  sortby?: string;
  isActive?: string;
  StartDate?: string;
  EndDate?: string;
}

export function convert(str: string): string {
  let date = new Date(str),
    mnth = ("0" + (date.getMonth() + 1)).slice(-2),
    day = ("0" + date.getDate()).slice(-2);
  return [date.getFullYear(), mnth, day].join("-");
}

export function convertToLocalTime(str: string): string {
  let date = new Date(str),
    mnth = ("0" + (date.getMonth() + 1)).slice(-2),
    day = ("0" + date.getDate()).slice(-2);
  return [day, mnth, date.getFullYear()].join("-");
}

export function getTime(date: any, withSeconds?: boolean) {
  date = typeof date == "string" ? new Date(date) : date;
  const hours = date.getHours().toString().padStart(2, "0");
  const minutes = date.getMinutes().toString().padStart(2, "0");
  const seconds = date.getSeconds().toString().padStart(2, "0");
  if (withSeconds) {
    return `${hours}:${minutes}:${seconds}`;
  }
  return `${hours}:${minutes}`;
}

export function getFormData(values: object): object {
  const bodyFormData = new FormData();
  for (const [key, value] of Object.entries(values)) {
    bodyFormData?.append(key, value);
  }
  return bodyFormData;
}

export function getCurrentTimePlusOneDay() {
  const currentTime = new Date();
  const expiryTime = new Date(currentTime.getTime() + 24 * 60 * 60 * 1000);

  return expiryTime;
}

interface searchObj {
  [key: string]: any;
}

export function getSearchParameter(search: URLSearchParams): Record<string, any> {
  const params: Record<string, any> = {};

  search.forEach((value, key) => {
    if (params[key]) {
      if (Array.isArray(params[key])) {
        params[key].push(value);
      } else {
        params[key] = [params[key], value];
      }
    } else {
      params[key] = value;
    }
  });

  return { ...params };
}


export function getSearchQueryString(searchObj: searchparam) {
  let queryString = "";
  for (const [key, value] of Object.entries(searchObj)) {
    queryString = queryString.concat(`${key}=${value}&`);
  }
  return queryString;
}

export function createCookie(name: any, value: any, minutes: any) {
  var expires;
  if (minutes) {
    var date = new Date();
    date.setTime(date.getTime() + minutes * 60 * 1000);
    expires = "; expires=" + date.toUTCString();
  } else {
    expires = "";
  }
  
  // Set domain to allow cookie sharing across subdomains (app.socialsparsh.com and api.socialsparsh.com)
  var domain = "";
  if (window.location.hostname.includes("socialsparsh.com")) {
    domain = "; domain=.socialsparsh.com"; // Leading dot allows all subdomains
  }
  
  document.cookie = name + "=" + value + expires + "; path=/" + domain;
}

export function deleteCookie(name: string) {
  const base = `${name}=; expires=Thu, 01 Jan 1970 00:00:01 GMT; path=/`;
  const hostname = ((globalThis as any)?.location?.hostname ?? "") as string;

  if (hostname.includes("socialsparsh.com")) {
    document.cookie = base + "; domain=.socialsparsh.com";
  }

  // Always attempt without domain as a fallback (for localhost / other environments)
  document.cookie = base;
}

export function getCookie(cname: any) {
  let name = cname + "=";
  let decodedCookie = decodeURIComponent(document.cookie);
  let ca = decodedCookie.split(";");
  for (let i = 0; i < ca.length; i++) {
    let c = ca[i];
    while (c.charAt(0) == " ") {
      c = c.substring(1);
    }
    if (c.indexOf(name) == 0) {
      return c.substring(name.length, c.length);
    }
  }
  return "";
}
export const showToastMessageSuccess = (mess?: string) => {
  toast.success(mess || "Details Submitted Successfully!", {});
};
export const showToastMessageFailure = (mess?: string) => {
  toast.error(mess || "Something went wrong", {});
};
export const customizeShowToastMessageSuccess = (message: any) => {
  toast.success(message);
};
export const customizeShowToastMessageError = (message: any) => {
  toast.error(message);
};

export const PLACEHOLDER_IMAGE = placeholderImage;

export const SUPPORTED_FORMATS = ["image/jpg", "image/png", "image/jpeg"];

export const validateInputBox = (value: any | null) => {
  if (value === null) return;
  let error;
  if (value === undefined) {
    error = "Required";
  }
  if (typeof value == "object" && value.type) {
    if (!SUPPORTED_FORMATS.includes(value?.type)) {
      return "Image should be in 1:1 aspect ratio and in jpeg,png or jpg format. ";
    }
  }
  // else if (typeof value == "string" && value.length > 0 && SUPPORTED_FORMATS.includes(value)) {
  //   return "Required image";
  // }
  return error;
};

export const replaceImage = (err: any) => {
  err.target.src = defaultImage;
};

export const preloadImages = (data: any) => {
  const images: string[] = [data.templateImageURL];
  // Preload the images
  images.forEach((imageUrl) => {
    const img = new Image();
    img.src = imageUrl;
  });
};

// get width for responsiveness
export function useScreenWidth() {
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);
  useLayoutEffect(() => {
    function updateScreenWidth() {
      setScreenWidth(window.innerWidth);
    }
    window.addEventListener("resize", updateScreenWidth);
    return () => window.removeEventListener("resize", updateScreenWidth);
  }, []);
  return screenWidth;
}

export function useWindowSize() {
  const [windowSize, setWindowSize] = useState({
    width: 1920,
    height: 1080,
  });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Handler to call on window resize
    function handleResize() {
      if (window.innerWidth < 992) {
        setIsMobile(true);
      } else {
        setIsMobile(false);
      }
      // Set window width/height to state
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    }
    if (typeof window !== "undefined") {
      // Add event listener
      window.addEventListener("resize", handleResize);
      // Call handler right away so state gets updated with initial window size
      handleResize();
    }

    // Remove event listener on cleanup
    return () => {
      if (typeof window !== "undefined") {
        window.removeEventListener("resize", handleResize);
      }
    };
  }, []); // Empty array ensures that effect is only run on mount
  return { windowSize, isMobile };
}

// block +,- and e in Number Input
export const blockInvalidChar = (e: any) =>
  ["e", "E", "+", "-"].includes(e.key) && e.preventDefault();

//set item to localstorage
export function setObjectInLocalStorage(key: any, value: any) {
  localStorage.setItem(key, JSON.stringify(value));
}

//get item from localstorage
export function getObjectFromLocalStorage(key: any) {
  const storedData = localStorage.getItem(key);
  return storedData ? JSON.parse(storedData) : {};
}

//remove item from localstorage
export function removeObjectFromLocalStorage(key: any) {
  localStorage.removeItem(key);
}
/**
 *  handleKeyDown is only called for number input to prevent other keys
 */
export const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
  const keyList: any = [
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "0",
    "Backspace",
    "Delete",
    "Tab",
    "Enter",
    "ArrowRight",
    "ArrowLeft",
  ];
  if (!keyList.includes(e.key) && !e.ctrlKey) {
    e.preventDefault();
  }
};

export const generateSlug = (e: React.KeyboardEvent<HTMLInputElement>) => {
  if (
    e.key === "ArrowUp" ||
    e.key === "ArrowDown" ||
    [" ", "."].includes(e.key)
  ) {
    e.preventDefault();
  }
};

export interface postStatusModal {
  class: string;
  display: string;
}

export const getPostStatus = (status: string): postStatusModal => {
  if (status == "PENDING") {
    return { class: "warning", display: "Pending" };
  } else {
    if (status === "SUCCESS") {
      return { class: "success", display: "Success" };
    } else if (status === "DELETED") {
      return { class: "danger", display: "Deleted" };
    } else {
      return { class: "danger", display: "Failed" };
    }
  }
};

export const getCurrentAppName = (location: any) => {
  // Extract the first segment of the pathname (the app name)
  // e.g., /whatsapp/campaigns -> "whatsapp", /post/add -> "post"
  const pathname = location.pathname;
  const pathSegments = pathname.split('/').filter((segment: string) => segment.length > 0);
  const appName = pathSegments[0];
  
  // Match the app name directly with the app property
  return appsInfo.find((x: any) => x.app === appName);
};

export function useOutsideAlerter(
  ref: any,
  datePickerOpen: boolean,
  callback: Function
) {
  useEffect(() => {
    /**
     * Alert if clicked on outside of element
     */
    function handleClickOutside(event: any) {
      if (
        ref.current &&
        !ref.current.contains(event.target) &&
        !datePickerOpen
      ) {
        callback();
      }
    }
    // Bind the event listener
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      // Unbind the event listener on clean up
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [ref, datePickerOpen]);
}

export function validateImage(value: string | null, msg?: string) {
  let error;
  if (!value) {
    error = `${msg} is required`;
  }
  return error;
}

export const findBotName = (botId: any, allBots: any[]) => {
  return allBots[allBots.findIndex((bot: any) => bot.id == botId)]?.name;
};

export const getCorrectLinkUrl = (link: any) => {
  try {
    new URL(link);
    return true;
  } catch (err) {
    return false;
  }
};

export const sanitizeArray = (arrays: []) => {
  return arrays.map((item: any) => {
    if (typeof item === "function") {
      return item.toString();
    }
    if (typeof item === "undefined") {
      return "";
    }
    return item;
  });
};

export const getFieldWidth = (
  fontfamily: string,
  size: any,
  fieldName: string = ""
) => {
  let font = size + "px " + fontfamily;
  // Create a canvas element
  let canvas = document.createElement("canvas");
  // Get the canvas 2D context
  let context: any = canvas.getContext("2d");
  // Set the font
  context.font = font;
  let fieldWidth = context.measureText(fieldName).width;
  let fieldHeight = context.measureText(fieldName);

  return fieldWidth;
};

export const getUserSelectedLocation = (values: any) => {
  let result: any = { countries: [], cities: [], states: [] };
  const userSelectedLocation = JSON.parse(JSON.stringify(values.location));
  userSelectedLocation.map((loc: any) => {
    delete loc.label;
    delete loc.value;
    if (loc.hasOwnProperty("state") && loc.hasOwnProperty("country")) {
      result.cities = [...result.cities, loc];
    } else if (loc.hasOwnProperty("country")) {
      result.states = [...result.states, loc];
    } else {
      result.countries = [...result.countries, loc];
    }
  });

  return result;
};

// get comma separated string from data object
export const getCommaSeparatedString = (data: any, selectKey: string) => {
  let result = "";
  for (let key in data) {
    result += data[key].map((item: any) => item[selectKey]).join(", ") + ", ";
  }
  return result.slice(0, -2);
};
// output: India, USA, UK, Gujarat, Rajasthan, Maharashtra, Rajkot, Ajmer, Mumbai

// get sentences before 160 characters from string
export const get160Characters = (str: string) => {
  // regular expression to split string into sentences
  // this assumes that a sentence ends with . or ! or ? followed by a space or newline
  const sentenceRegex = /[^.!?]+[.!?](?:\s|$)/g;

  let sentenceMatch;
  let remainingChars = 160;
  let resultSentences = [];

  //loop through all the sentences and add them to resultSentences until character limit is reached
  while ((sentenceMatch = sentenceRegex.exec(str)) !== null) {
    const sentence = sentenceMatch[0];
    if (sentence.length > remainingChars) {
      break;
    }
    resultSentences.push(sentence);
    remainingChars -= sentence.length;
  }

  return resultSentences.join("");
};

// get first x number of words from string which are complete sentences
export const getCompleteSentences = (string: string, maxWords: number) => {
  // split the string into sentences
  const sentences = string.split(/(?<!\w\.\w.)(?<![A-Z][a-z]\.)(?<=\.|\?)\s/);

  const outputSentences = [];
  let totalWords = 0;

  for (const sentence of sentences) {
    const words = sentence.split(" ");
    const sentenceWordCount = words.length;

    if (totalWords + sentenceWordCount <= maxWords) {
      outputSentences.push(sentence);
      totalWords += sentenceWordCount;
    } else {
      break;
    }
  }

  return outputSentences.join(" ");
};

// Get n characters from string which are complete words
export const getNCharacters = (string: string, characters: number) => {
  let array = string.split(" ");
  let combinedString = "";

  for (const str of array) {
    if (combinedString.length + str.length <= characters) {
      combinedString += str + " ";
    } else {
      break;
    }
  }

  return combinedString.trim();
};

export const scrollToTarget = async (
  targetRef: any,
  block?: string,
  inline?: string
) => {
  if (targetRef.current) {
    await targetRef.current?.scrollIntoView({
      behavior: "smooth",
      block: block ? block : "center",
      inline: inline ? inline : "nearest",
    });
  }
};

export const getSocialMediaById = (id: number) => {
  const platform: { [x: number]: string } = {
    1: "facebook",
    2: "instagram",
    3: "X",
    4: "linkedin",
    5: "web",
    6: "google",
    7: "youtube",
  };
  return {
    image: "/media/svg/brand-logos/" + platform[id] + ".svg",
    name: platform[id].charAt(0).toUpperCase() + platform[id].slice(1),
  };
};

export const getSocialMedia = (id: number) => {
  const platform: { [x: number]: string } = {
    1: "facebook",
    2: "instagram",
    3: "X",
    4: "linkedin",
    5: "web",
    6: "google",
    7: "youtube",
  };
  return {
    image: "/media/svg/brand-logos/" + platform[id] + ".svg",
    name: platform[id].charAt(0).toUpperCase() + platform[id].slice(1),
  };
};

export function slugifyy(input: string) {
  if (!input) return "";

  // make lower case and trim
  var slug = input.toLowerCase().trim();

  // remove accents from charaters
  slug = slug.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  // replace invalid chars with spaces
  slug = slug.replace(/[^a-z0-9\s-]/g, " ").trim();

  // replace multiple spaces or hyphens with a single hyphen
  slug = slug.replace(/[\s-]+/g, "-");
  return slug;
}

export const getHashTagFromCaption = (caption: string) => {
  const tags: string[] | null = caption.match(/(\#\w+[\w-]*)\s*(?=\#|$)/gim);

  const hashTags = tags
    ? [...tags, "#SocialSparsh"].map((item) => item.replace("-", "").trim())
    : [];
  const Caption =
    caption.replace(/(\#\w+[\w-]*)\s*(?=\#|$)/gim, "").trim() +
    (tags ? "\n\n" + hashTags.join(" ") : "");
  return { hashTags: hashTags.join(","), Caption };
};

export const getRoute = (info: any, isHosted: boolean) => {
  if (info.name == "Web" && isHosted) {
    return cmsRelativePath(CMS_ANALYTICS);
  } else {
    return info.route;
  }
};

export function setSlug(input: string) {
  if (!input) return "";

  // make lower case and trim
  var slug = input.toLowerCase().trim();

  // remove accents from charaters
  slug = slug.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  // replace invalid chars with spaces
  slug = slug.replace(/[^a-z0-9\s-]/g, " ").trim();

  // replace multiple spaces or hyphens with a single hyphen
  slug = slug.replace(/[\s-]+/g, "-");

  //  remove dash from start and end or both
  if (slug.charAt(slug.length - 1) == "-" && slug.charAt(0) == "-") {
    return slug.slice(1, -1);
  } else if (slug.charAt(0) === "-") {
    return slug.substr(1);
  } else if (slug.charAt(slug.length - 1) === "-") {
    return slug.slice(0, -1);
  }

  return slug;
}

export function stripHtml(html: any) {
  let tmp = document.createElement("DIV");
  tmp.innerHTML = html;
  return getNCharacters(tmp.textContent || tmp.innerText || "", 160);
}

export const postToReactNative = (data: any) => {
  let parsedData = typeof data === "object" ? JSON.stringify(data) : data;

  if ((window as any)?.ReactNativeWebView) {
    (window as any)?.ReactNativeWebView?.postMessage(parsedData);
  }
};

export const getCachedImage = (image: string) => {
  return `${image}?v=${Math.random()}`;
};

export const filterDataOnId = (id: string | Number, data: any) => {
  return data?.find((det: any, i: number) => {
    return det.id == id;
  });
};

export const getAccNameById = (item: any) => {
  const id = item?.socialPlatformId;

  switch (Number(id)) {
    case 1:
      return item["pageName"];
    case 2:
    case 3:
      return item["userName"];
    case 4:
      return item["localizedName"];
    case 5:
      return item["Website"];
    case 6:
      return item["title"];
    case 7:
      return item["channelName"];
    default:
      return "";
  }
};

export const ensureHttpPrefix = (url: string) => {
  if (!url.startsWith("http://") && !url.startsWith("https://")) {
    url = "http://" + url;
  }
  return url;
};

export const getImage = (imgData: any) => {
  if (typeof imgData === "string") return imgData;
  const imgUrl = imgData && URL.createObjectURL(imgData);
  return imgUrl;
};

export const objectToFormData = (obj: Object) => {
  const formData = new FormData();
  Object.entries(obj).forEach(([key, value]) => {
    if (value !== null) {
      typeof value == "object"
        ? formData.append(key, JSON.stringify(value))
        : formData.append(key, value);
    }
  });
  return formData;
};

export const trimObjectStrings = (object: any) => {
  for (const key in object) {
    if (typeof object[key] === "string") {
      object[key] = object[key].trim();
    }
  }
};

export const getValidityUnit = (validityType: string) => {
  switch (validityType) {
    case "Yearly":
      return "year";
    case "Monthly":
      return "month";
    case "Daily":
      return "day";
    default:
      break;
  }
};

export const searchArr = (value: string, records: [], field: string) => {
  const searchTerm = value.toLowerCase();
  return records?.filter((item: any) =>
    item[`${field}`]?.toLowerCase().includes(searchTerm)
  );
};

export const gcd: any = (a: any, b: any) => {
  return b === 0 ? a : gcd(b, a % b);
};

export const capitalizeFirstLetter = (str: string) => {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

export const getTextColor = (color: string , isDefault: boolean , brandColor : string) => {
  return isDefault && brandColor && color == "#000000" ? `#${brandColor}FF` : `#${color?.substring(1, color.length)}FF`
}

const hexToRgb = (hex : string) => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null;
};


export const replaceImageColor = async (
  imageUrl: string,
  color: string
): Promise<string> => {
  return new Promise((resolve, reject) => {
    const imageElement = new Image();
    imageElement.crossOrigin = "Anonymous"; // Allow cross-origin image processing

    imageElement.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      if (!ctx) {
        reject("Failed to get canvas context.");
        return;
      }
      canvas.width = imageElement.width;
      canvas.height = imageElement.height;
      ctx.drawImage(imageElement, 0, 0);
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;
      const brandRgb = hexToRgb(color);

      // Process pixels
      const tolerance = 0;
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        const a = data[i + 3];

        // Replace black pixels (based on tolerance) with the target color
        if (r <= tolerance && g <= tolerance && b <= tolerance && a > 0) {
          data[i] = brandRgb?.r || 0; // R
          data[i + 1] = brandRgb?.g || 0; // G
          data[i + 2] = brandRgb?.b || 0; // B
          // Alpha remains unchanged
        }
      }
      ctx.putImageData(imageData, 0, 0);
      const modifiedImageUrl = canvas.toDataURL("image/png");
      resolve(modifiedImageUrl);
    };

    imageElement.onerror = (error) => {
      reject(`Failed to load image: ${error}`);
    };
    imageElement.src = imageUrl;
  });
};
