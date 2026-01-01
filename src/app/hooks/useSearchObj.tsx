import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { getSearchParameter } from "../helpers/helperFunction";

export function useSearchObj() {
  const [searchParams, setSearchParams] = useSearchParams();

  const searchObj: any = useMemo(
    () => getSearchParameter(searchParams),
    [searchParams]
  );

  return { searchObj, searchParams, setSearchParams };
}