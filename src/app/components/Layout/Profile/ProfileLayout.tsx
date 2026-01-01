import { ReactNode } from "react";
import "./styles.scss";

type Props = {
  children: ReactNode | any;
};

function ProfileLayout({ children }: Props) {
  return children;
}

export default ProfileLayout;
