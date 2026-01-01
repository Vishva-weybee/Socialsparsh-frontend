import { getObjectFromLocalStorage } from "@src/app/helpers/helperFunction";
import { useEffect, useState } from "react";

const TempImg = () => {
  const postData = getObjectFromLocalStorage("postData");
  const [selectTemp, setSelectTemp] = useState(postData.templateImage);

  useEffect(() => {
    if (postData?.averageImage) {
      const img = new Image();
      img.src = postData?.averageImage;
      img.onload = () => {
        setTimeout(() => {
          setSelectTemp(img.src);
        }, 1000);
      };
    }
  }, [postData?.averageImage]);

  return <img className="first-image" src={selectTemp} alt="img" />;
};

export default TempImg;
