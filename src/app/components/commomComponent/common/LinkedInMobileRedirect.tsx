import React, { useEffect } from "react";

type Props = {};
type ParamsType = {
  state: string;
  code?: string;
  error?: string;
  error_description?: string;
};
export function parse(search: string) {
  const query = search.substring(1);
  const vars = query.split("&");
  const parsed: any = {};
  for (let i = 0; i < vars.length; i++) {
    const pair = vars[i].split("=");
    if (pair.length > 1) {
      parsed[decodeURIComponent(pair[0])] = decodeURIComponent(pair[1]);
    }
  }
  return parsed;
}
function LinkedInMobileRedirect({}: Props) {
  useEffect(() => {
    const params = parse(window.location.search) as ParamsType;
    if (params.code) {
      window.location.replace(`socialsparsh://linkedinCode=${params.code}`);
    }
  }, []);
  return <div></div>;
}

export default LinkedInMobileRedirect;
