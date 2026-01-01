import { Plugin } from '@ckeditor/ckeditor5-core';
export default class PdfUploadPlugin extends Plugin {
    static get pluginName(): string;
    init(): void;
}
