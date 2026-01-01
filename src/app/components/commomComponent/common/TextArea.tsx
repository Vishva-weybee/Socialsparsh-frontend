import React, { useEffect } from "react";
import { useField } from "formik";

interface TextAreaProps {
  name: string;
  placeholder: string;
  id: string;
  className?: string;
  style?: React.CSSProperties;
}

const TextArea: React.FC<TextAreaProps> = ({
  name,
  placeholder,
  id,
  className,
  style,
}) => {
  const [field, meta, helper] = useField(name);
  const textAreaRef = React.useRef<HTMLDivElement>(null);

  const dataString = field.value || "";

  return (
    <div
      ref={textAreaRef}
      style={{ whiteSpace: "pre-wrap", ...(style || {}) }}
      className={
        className
          ? className
          : `form-control editable form-control-solid ${
              meta.touched && meta.error ? "is-invalid inValidBorder" : ""
            }`
      }
      data-placeholder={placeholder}
      id={id}
      contentEditable={true}
      suppressContentEditableWarning={true}
      onBlur={(e) => {
        helper.setValue(e.currentTarget.innerText);
      }}
      onInput={(e) => {
        if (e.currentTarget.innerText === "") {
          helper.setValue(e.currentTarget.innerText);
        }
      }}
      onPaste={(e) => {
        e.preventDefault();
        const text = e.clipboardData?.getData("text/plain");
        if (text) {
          document.execCommand("insertText", false, text);
        }
      }}
      spellCheck={true}
    >
      {dataString !== "" ? dataString.replace(/(?:\r\n|\r|\n)/g, "\n") : ""}
    </div>
  );
};

export default TextArea;
