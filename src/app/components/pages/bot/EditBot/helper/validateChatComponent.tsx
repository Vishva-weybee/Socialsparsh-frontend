export const questionValidation = (props: any) => {
  const { chat, setCustomeMessageIsValid, setCompoId, setIsCustom } = props;
  if (!(chat.question.trim().length > 0)) {
    setCustomeMessageIsValid({
      componentTypeId: chat.componentTypeId,
      frontendId: chat.frontendId,
      isValid: false,
      message: "Message is required",
    });
    setCompoId(chat.frontendId);
    setIsCustom(true);
    return chat.question.length > 0;
  }
  return chat.question.length > 0;
};

export const singleChoiceValidation = (props: any) => {
  const { chat, setCustomeMessageIsValid, setCompoId, setIsCustom } = props;
  const options = chat.options;

  if (options?.length > 0) {
    const invalidOptionArray: any = [];
    options.map((option: any) => {
      if (option.value?.trim().length <= 0) {
        return invalidOptionArray.push({
          opt_id: option.id ? option.id : option.optionNo,
          message: "Options are required",
        });
      } else if (option.target == "0") {
        return invalidOptionArray.push({
          opt_id: option.id ? option.id : option.optionNo,
          message: "Next Message is required",
        });
      }
    });

    const isValid = invalidOptionArray.length === 0;
    const notValid = !isValid;
    setCustomeMessageIsValid({
      componentTypeId: chat.componentTypeId,
      frontendId: chat.frontendId,
      isValid: isValid,
      message: "",
      invalidOptionArray: invalidOptionArray,
    });

    notValid && setCompoId && setCompoId(chat.frontendId);
    notValid && setIsCustom && setIsCustom(true);
    return isValid;
  } else {
    setCustomeMessageIsValid({
      componentTypeId: chat.componentTypeId,
      frontendId: chat.frontendId,
      isValid: false,
      message: "Add Options",
      invalidOptionArray: [],
    });
    setCompoId(chat.frontendId);
    setIsCustom(true);
    return options.length > 0;
  }
};

export const imageOrFileValidation = (props: any) => {
  const { chat, setCustomeMessageIsValid, setCompoId, setIsCustom } = props;
  const image = chat.imageOrFilePath;
  let isValidFile = false;
  if (image) {
    if (typeof image === "object") {
      isValidFile = image.name.length > 0;
    } else if (typeof image === "string") {
      isValidFile = image.length > 0;
    } else {
      isValidFile = false;
    }
  } else {
    isValidFile = false;
  }

  if (!isValidFile) {
    setCustomeMessageIsValid({
      componentTypeId: chat.componentTypeId,
      frontendId: chat.frontendId,
      isValid: false,
      message: "File is required",
    });
    setCompoId(chat.frontendId);
    setIsCustom(true);
  }

  return isValidFile;
};

export const errorMessageValidation = (props: any) => {
  const { chat, setCustomeMessageIsValid, setCompoId, setIsCustom } = props;
  if (!(chat.errorMessage && chat.errorMessage.trim().length > 0)) {
    setCustomeMessageIsValid({
      componentTypeId: chat.componentTypeId,
      frontendId: chat.frontendId,
      isValid: false,
      message: "Error Message is required",
    });
    setCompoId(chat.frontendId);
    setIsCustom(true);
    return false;
  }
  return chat.errorMessage.length > 0;
};

function isValidUrl(url: string) {
  try {
    new URL(url);
    return true;
  } catch (err) {
    return false;
  }
}

export const linkValidation = (props: any) => {
  const { chat, setCompoId, setIsCustom, setCustomeMessageIsValid } = props;

  const links = chat.links;

  if (links?.length > 0) {
    const invalidLinkArray: any = [];
    links.map((link: any) => {
      if (link.linkTitle?.length <= 0 || !isValidUrl(link.linkUrl)) {
        return invalidLinkArray.push({
          opt_id: link.id ? link.id : link.LinkNo,
          message: "Link Title and Link URL is required",
        });
      }
    });
    const isValid = invalidLinkArray.length === 0;
    const notValid = !isValid;
    setCustomeMessageIsValid({
      componentTypeId: chat.componentTypeId,
      frontendId: chat.frontendId,
      isValid: isValid,
      message: "",
      invalidLinkArray: invalidLinkArray,
    });

    notValid && setCompoId(chat.frontendId);
    notValid && setIsCustom(true);
    return isValid;
  } else {
    setCustomeMessageIsValid({
      componentTypeId: chat.componentTypeId,
      frontendId: chat.frontendId,
      isValid: false,
      message: "Links are required",
      invalidLinkArray: [],
    });
    setCompoId(chat.frontendId);
    setIsCustom(true);
    return links.length > 0;
  }
};
