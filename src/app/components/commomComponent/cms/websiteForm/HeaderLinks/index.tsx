import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import React from "react";
import HeaderLinks from "./HeaderLinks";
import { useFetchPagesAndLinksQuery } from "@src/app/hooks/queries/common";
import Loader from "../../../common/Loader";

type Props = {};

export default function HeaderLinkScreen({}: Props) {
  const { data, isFetching, isLoading, isPending } =
    useFetchPagesAndLinksQuery();
  if (isFetching || isLoading || isPending) {
    return <Loader fullScreen />;
  }
  return <HeaderLinks headerData={data} />;
}
