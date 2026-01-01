// Button types for WhatsApp templates
export type ButtonType =
  | 'QUICK_REPLY'
  | 'URL' // Visit website
  | 'PHONE_NUMBER' // Call phone number
  | 'COPY_CODE'; // Copy offer code

export type UrlType = 'STATIC' | 'DYNAMIC';

export interface Button {
  type: ButtonType;
  text: string;
  // For URL (Visit website)
  urlType?: UrlType; // Only for type: 'URL'
  url?: string; // Only for type: 'URL'
  // For PHONE_NUMBER
  countryCode?: string; // Only for type: 'PHONE_NUMBER'
  phone_number?: string; // Only for type: 'PHONE_NUMBER'
  // For COPY_CODE
  offerCodeSample?: string; // Only for type: 'COPY_CODE'
  example?: string[]
}

export interface Media {
  url: string;
  name?: string;
  type: 'IMAGE' | 'DOCUMENT' | 'VIDEO';
  caption?: string;
}

export interface TemplateFormValues {
  name: string;
  category: "UTILITY" | "MARKETING";
  language: string;

  header: {
    format: 'TEXT' | 'IMAGE' | 'DOCUMENT' | 'VIDEO' | 'LOCATION';
    text?: string;
    media?: Media;
    example?: string[];
  } | null;

  body: {
    text: string;
    data: string;
    example?: string[];
  };

  footer: string

  buttons: Button[];
}

export interface StepProps {
  values: TemplateFormValues;
  errors: { [key: string]: string };
  touched: { [key: string]: boolean };
  setFieldValue: (field: string, value: any) => void;
} 