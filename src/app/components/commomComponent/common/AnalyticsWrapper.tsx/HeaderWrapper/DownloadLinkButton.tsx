import { KTSVG } from "@src/_metronic/helpers";
import { showToastMessageFailure } from "@src/app/helpers/helperFunction";
import { exportCampaignVisitors } from "@src/app/reducers/campaignReducers/campaignService";
import { useState } from "react";
import LoadingBtn from "../../LoadingBtn";

interface props {
  exportFileLink: any;
  sheetName: string;
}

function DownloadLinkButton({ exportFileLink, sheetName }: props) {
  const [downloading, setDownloading] = useState(false);

  const handleDownload = () => {
    setDownloading(true);
    // Assuming your Excel file is named sample.xlsx and is located in the public directory
    const filePath = exportFileLink;

    // Create an anchor element
    const link = document.createElement("a");
    link.href = filePath;
    link.download = `${sheetName}.xlsx`; // File name to download
    document.body.appendChild(link);

    // Trigger the download
    link.click();

    // Cleanup
    document.body.removeChild(link);
    setDownloading(false);
  };

  return (
    <button
      type="button"
      className="btn btn-light-primary"
      onClick={handleDownload}
      disabled={downloading}
    >
      <KTSVG
        path="/media/icons/duotune/arrows/arr078.svg"
        className="svg-icon-2"
      />
      {downloading ? (
        <>
          <LoadingBtn name="Downloading" />
          {/* Exporting
          <span className="spinner-border spinner-border-sm align-middle ms-2"></span> */}
        </>
      ) : (
        "Get Sample Excel File"
      )}
    </button>
  );
}

export default DownloadLinkButton;
