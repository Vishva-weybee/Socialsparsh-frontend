import React from "react";
import { ReactNode } from "react";
import "./styles.scss";
type Props = {
  children: ReactNode;
};

function PostLayout({ children }: Props) {
  return <>{children}</>;
}

export default PostLayout;
