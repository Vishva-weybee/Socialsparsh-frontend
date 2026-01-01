export interface CustomArrowModel {
  type: "left" | "right";
  onClick: Function;
  isSubCat?: boolean;
  diff?: string;
}

export const CustomArrow: React.FC<CustomArrowModel> = ({
  type,
  onClick,
  isSubCat,
  diff = "9",
}) => {
  return (
    <div
      className={`d-flex justify-content-center align-items-center w-40px h-40px bg-white bg-hover-light border border-gray-300 rounded-circle cursor-pointer custom-arrow-${type}`}
      onClick={() => onClick()}
      style={{
        top: isSubCat ? `calc(50% - 47.5px)` : `calc(50% - 20px)`,
        right: type == "right" ? `-${diff}px` : "",
        left: type == "left" ? `-${diff}px` : "",
      }}
    >
      <i className={`fa-solid fa-angle-${type} text-dark`}></i>
    </div>
  );
};
