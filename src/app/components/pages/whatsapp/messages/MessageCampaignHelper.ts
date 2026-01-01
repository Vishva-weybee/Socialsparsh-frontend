export type SectionKey = 'header' | 'body' | 'button';

export interface Variable {
  name: string;
  required: boolean;
  value?: string;
  defaultValue?: string; // Default value when field is blank
  valueType?: string; // e.g., 'text', 'url', etc.
  buttonType?: string; // e.g., 'QUICK_REPLY', 'URL', 'PHONE_NUMBER'
}

export interface FormValues {
  name: string;
  templateId: number | null;
  optOutText?: string; // Optional text for opt-out
  headerType?: string; // e.g., 'text', 'image', 'video', 'document'
  headerMedia?: string; // Media URL for header
  groups: number[];
  minDelayInSeconds?: number | '';
  maxDelayInSeconds?: number | '';
  variables: {
    [key in SectionKey]: Variable[];
  };
}



export const extractVariables = (template: any, setFieldValue?: Function): any => {
  const result: any = {
    header: [],
    body: [],
    button: [],
  };
  template.components?.forEach((component: any) => {

    if (component.type === "HEADER" && component.format === "TEXT") {
      const matches = component.text?.match(/{{(\d+)}}/g);
      const vars: any[] = [];

      if (matches) {
        matches.forEach((match: string) => {
          const variable: any = {
            name: match,
            required: true,
            valueType: 'static', // Initialize with static value type
          };
          vars.push(variable);
        });
        setFieldValue && setFieldValue('headerType' , component.format);
      }

      if (component.example?.header_text) {
        component.example.header_text.forEach((value: string, index: number) => {
          const varName = `{{${index + 1}}}`;
          const variable = vars.find(v => v.name === varName);
          if (variable) {
            variable.value = value;
          }
        });
      }
      result.header.push(...vars);
    }
    if (component.type === "BODY") {
      const matches = component.text?.match(/{{(\d+)}}/g);
      const vars: any[] = [];
      if (matches) {
        matches.forEach((match: string) => {
          const variable: any = {
            name: match,
            required: true,
          };
          vars.push(variable);
        });
      }
      if (component.example?.body_text?.[0]) {
        component.example.body_text[0].forEach((value: string, index: number) => {
          const varName = `{{${index + 1}}}`;
          const variable = vars.find(v => v.name === varName);
          if (variable) {
            variable.value = value;
            variable.valueType = 'static'
          }
        });
      }
      result.body.push(...vars);
    }
    if (component.type === "BUTTONS") {
      component.buttons?.forEach((button: any, buttonIndex: number) => {
        const vars: any[] = [];
        
        // QUICK_REPLY buttons don't have parameters, skip them
        if (button.type === 'QUICK_REPLY') {
          return; // Skip - no variables needed
        }
        
        // Handle URL buttons with variables
        if (button.type === 'URL') {
          const urlMatches = button.url?.match(/{{(\d+)}}/g);
          if (urlMatches) {
            urlMatches.forEach((match: string) => {
              const variable: any = {
                name: match,
                required: true,
                value: button.example?.[0] || '',
                buttonType: button.type,
                buttonIndex: buttonIndex, // Store the actual button position
              };
              vars.push(variable);
            });
          }
        }
        
        // Handle COPY_CODE buttons
        if (button.type === 'COPY_CODE') {
          const variable: any = {
            name: `{{${buttonIndex + 1}}}`, // Generate placeholder name
            required: true,
            value: button.example?.[0] || '',
            buttonType: button.type,
            buttonIndex: buttonIndex, // Store the actual button position
          };
          vars.push(variable);
        }
        
        result.button.push(...vars);
      });
    }
  });
  return result;
};

interface CampaignVariableDto {
  VariableIndex: number;
  HeaderType?: string;
  ButtonType?: string;
  ValueSource?: 'STATIC' | 'CONTACT_FIELD';
  StaticValue?: string;
  ContactFieldName?: string;
  DefaultValue?: string;
}

const parseIndex = (name: string): number => {
  const match = name.match(/\{\{(\d+)\}\}/);
  return match ? parseInt(match[1], 10) : 0;
};

export function convertHeaderComponentVariables(form: FormValues): CampaignVariableDto[] {
  const result: CampaignVariableDto[] = [];

  // HEADER variables
  form.variables.header.forEach((v) => {
    result.push({
      VariableIndex: parseIndex(v.name)-1,
      HeaderType: 'TEXT',
      ValueSource: v.valueType === 'field' ? 'CONTACT_FIELD' : 'STATIC',
      StaticValue: v.valueType !== 'field' ? v.value : undefined,
      ContactFieldName: v.valueType === 'field' ? v.value : undefined,
      DefaultValue: v.valueType === 'field' && v.defaultValue ? v.defaultValue : undefined,
    });
  });

  return result;
}

export function convertBodyComponentVariables(form: FormValues): CampaignVariableDto[] {
  const result: CampaignVariableDto[] = [];

  // BODY variables
  form.variables.body.forEach((v) => {
    result.push({
      VariableIndex: parseIndex(v.name)-1,
      ValueSource: v.valueType === 'field' ? 'CONTACT_FIELD' : 'STATIC',
      StaticValue: v.valueType !== 'field' ? v.value : undefined,
      ContactFieldName: v.valueType === 'field' ? v.value : undefined,
      DefaultValue: v.valueType === 'field' && v.defaultValue ? v.defaultValue : undefined,
    });
  });

  return result;
}

export function convertButtonComponentVariables(form: FormValues): CampaignVariableDto[] {
  const result: CampaignVariableDto[] = [];

  // BUTTON variables
  form.variables.button.forEach((v: any) => {
    result.push({
      VariableIndex: v.buttonIndex ?? (parseIndex(v.name) - 1), // Use actual button position
      ButtonType: v.buttonType,
      ValueSource: v.valueType === 'field' ? 'CONTACT_FIELD' : 'STATIC',
      StaticValue: v.valueType !== 'field' ? v.value : undefined,
      ContactFieldName: v.valueType === 'field' ? v.value : undefined,
      DefaultValue: v.valueType === 'field' && v.defaultValue ? v.defaultValue : undefined,
    });
  });

  return result;
}

export function convertPreview(form: FormValues , template : any): any {
  const result : any = {
    name : template.name,
  }

  template.components?.forEach((component: any) => {
    if (component.type === "HEADER") {
      if (component.format === "TEXT") {
        result.header = {
          format: component.format,
          text: component.text,
        };
      }
      else{
        result.header = {
          format: component.format,
          example: form.headerMedia ? [form.headerMedia] : [],
          media : form.headerMedia,
        };
      }
    }
    if (component.type === "BODY") {
      result.body = {
        text: component.text,
        example: (() => {
          const orderedValues: string[] = [];
          form.variables.body.forEach((v: Variable) => {
            const index = parseInt(v.name.replace(/[^\d]/g, ""), 10) - 1;
            orderedValues[index] = v.value || "";
          });
          return orderedValues;
        })(),
      };
    }
    if (component.type === "FOOTER") {
      result.footer = component.text;
    }
    if (component.type === "BUTTONS") {
      result.buttons = component.buttons.map((button: any) => {
        const buttonText = button.text;
        return {
          type: button.type,
          text: buttonText,
          url: button.url,
        };
      });
    }
  });

  return result;
}

export function ResetTemplateValues(setFieldValue: Function): void {
  setFieldValue('templateId', null);
  setFieldValue('headerType', 'NONE');
  setFieldValue('headerMedia', '');
  setFieldValue('variables', {
    header: [],
    body: [], 
    button: [],
  });

}
