import React from "react";

const ImportUserTitle = () => {
  return (
    <>
      <div className="d-flex gap-4 justify-content-between pb-4 align-items-center table-header-parent">
        <div className="d-flex justify-content-between align-items-center pb-0 title-wrapper w-100">
          <div className="card-title d-flex justify-content-left align-items-center head-3">
            <div className="d-flex py-4">
              <span
                className="head4"
                style={{
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                Import Users
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ImportUserTitle;
