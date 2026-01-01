import { ReactNode } from "react";
import { BackBtn } from "./BackBtn";
import { Breadcrumbs } from "./Breadcrumbs";

export interface Props {
  titleName: string;
  classname?: string;
  backbtnClass?: string;
  breadcrumbClass?: string;
  path?: any;
  children?: ReactNode;
  styleDiv?:string;
}

export const Title: React.FC<Props> = ({
  titleName,
  classname = "",
  backbtnClass = "",
  breadcrumbClass = "d-none",
  path,
  children,
  styleDiv,
}) => {
  return (
    <div className={`${styleDiv} d-flex justify-content-between align-items-center pb-md-4 pb-0 title-wrapper w-100`}>
      <div
        className={`card-title d-flex justify-content-left align-items-center head-3`}
      >
        <BackBtn classname={backbtnClass} path={path} />
        <div className="d-flex py-4">
          <span
            className={`head4 ${classname}`}
            style={{
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {titleName}
          </span>
          <Breadcrumbs breadcrumbClass={breadcrumbClass} />
        </div>
      </div>
      {children && children}
    </div>
  );
};
