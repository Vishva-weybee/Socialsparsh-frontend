import React from "react";

interface props {
  fontStyle: string;
}

const DemoFonts = ({ fontStyle }: props) => {
  return (
    <div
      className="mt-2 fs-3 text-muted"
      style={{ fontFamily: `${fontStyle}` }}
    >
      This is sample font
    </div>
  );
};

export default DemoFonts;
