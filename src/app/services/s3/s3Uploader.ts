import axios from "axios";
import { CMS_USER_PRESIGNEDURL } from "@src/app/helpers/config";

// S3 Upload Response Interface
export interface S3UploadResponse {
  url: string;
  uploadUrl: string;
}

export const uploadFileToS3 = async (
  file: File,
  onProgress?: (progress: number) => void
): Promise<S3UploadResponse> => {
  try {
    const presignedRes = await axios.get(CMS_USER_PRESIGNEDURL, {
      params: {
        fileName: file.name,
        contentType: file.type,
      },
    });

    const { url, uploadUrl } = presignedRes.data.data;

    if (!uploadUrl || !url) {
      throw new Error("Invalid response from backend");
    }

    const xhr = new XMLHttpRequest();

    const promise = new Promise<S3UploadResponse>((resolve, reject) => {
      xhr.upload.addEventListener("progress", (event) => {
        if (event.lengthComputable && onProgress) {
          const percent = Math.round((event.loaded / event.total) * 100);
          onProgress(percent);
        }
      });

      xhr.addEventListener("load", () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          resolve({ url, uploadUrl });
        } else {
          reject(new Error(`Upload failed with status ${xhr.status}`));
        }
      });

      xhr.addEventListener("error", () => {
        reject(new Error("Upload error"));
      });

      xhr.open("PUT", uploadUrl);
      xhr.setRequestHeader("Content-Type", file.type);
      xhr.setRequestHeader("x-amz-acl", "public-read");
      xhr.send(file);
    });

    return await promise;
  } catch (error: any) {
    console.error("S3 upload failed:", error?.response?.data || error.message);
    throw error;
  }
};
