import axios, { CancelTokenSource } from "axios";
import { CMS_USER_IMG } from "../helpers/config";

class MyUploadAdapter {
  loader: any;
  cancelTokenSource: CancelTokenSource | null;
  constructor(loader: any) {
    // CKEditor 5's FileLoader instance.
    this.loader = loader;

    // Create a CancelTokenSource to allow cancelling the request
    this.cancelTokenSource = axios.CancelToken.source();
  }

  // Starts the upload process.
  upload() {
    return new Promise((resolve, reject) => {
      this._sendRequest(resolve, reject);
    });
  }

  // Aborts the upload process.
  abort() {
    if (this.cancelTokenSource) {
      this.cancelTokenSource.cancel();
    }
  }

  // Prepares the data and sends the request.
  async _sendRequest(resolve: any, reject: any) {
    try {
      const data = new FormData();
      const file = await this.loader.file;
      data.append("file", file);

      const response = await axios.post(CMS_USER_IMG, data, {
        cancelToken: this.cancelTokenSource?.token,
        headers: {
          "Content-Type": "multipart/form-data",
        },
        onUploadProgress: (progressEvent) => {
          if (progressEvent.lengthComputable) {
            this.loader.uploadTotal = progressEvent.total;
            this.loader.uploaded = progressEvent.loaded;
          }
        },
      });

      // If the upload is successful, resolve the upload promise with an object containing
      // at least the "default" URL, pointing to the image on the server.
      resolve({
        default: response.data.data,
      });
    } catch (error: any) {
      if (axios.isCancel(error)) {
        reject();
      } else {
        const genericErrorText = "Couldn't upload file:" + ` ${this.loader.file.name}.`;
        reject(
          error.response && error.response.data && error.response.data.error
            ? error.response.data.error.message
            : genericErrorText
        );
      }
    }
  }
}

export function MyCustomUploadAdapterPlugin(editor: {
  plugins: {
    get: (arg0: string) => {
      (): any;
      new (): any;
      createUploadAdapter: (loader: any) => MyUploadAdapter;
    };
  };
}) {
  editor.plugins.get("FileRepository").createUploadAdapter = (loader: any) => {
    return new MyUploadAdapter(loader);
  };
}
