import Select from "react-select";

type props = {
  field: any;
  form: any;
  options: any;
  isMulti: any;
  placeholder: any;
  onChange?: any;
  isClearable ?: boolean;
};

const MultiSelect = ({ field, form, options, isMulti = false, placeholder = "Select", onChange , isClearable }: props) => {
  function onChangee(option: any) {
    form.setFieldValue(field.name, option ? option.map((item: any) => item.value) : []);
  }

  const getValue = () => {
    if (options) {
      var ab = isMulti
        ? options.filter((option: any) => field?.value?.indexOf(option.value) >= 0)
        : options.find((option: any) => option?.value === field?.value);
      return ab;
    } else {
      return isMulti ? [] : "";
    }
  };

  if (!isMulti) {
    return (
      <Select
        options={options}
        name={field.name}
        value={options ? options.find((option: any) => option.value === field.value) ? options.find((option: any) => option.value === field.value) :  null : ""}
        onChange={onChange ? onChange : (option) => {option ? form.setFieldValue(field.name, option.value) : form.setFieldValue(field.name, null)}}
        onBlur={field.onBlur}
        placeholder={placeholder}
        isClearable={isClearable}
      />
    );
  } else {
    return (
      <Select
        className="react-select-container"
        classNamePrefix="react-select"
        name={field.name}
        value={getValue()}
        onChange={onChange}
        options={options}
        isMulti={true}
        placeholder={placeholder}
        isClearable={isClearable}
      />
    );
  }
};

export default MultiSelect;
