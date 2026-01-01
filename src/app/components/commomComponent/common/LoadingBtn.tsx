import React from "react";

interface props {
  name: string;
}

export default function LoadingBtn({ name }: props) {
  return (
    <>
      {name}{" "}
      <span className="spinner-border spinner-border-sm align-middle ms-2" />
    </>
  );
}
