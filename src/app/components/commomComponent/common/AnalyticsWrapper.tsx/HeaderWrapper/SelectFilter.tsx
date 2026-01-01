import Select from "react-select";
import { useEffect, useState } from "react";
import { useSearchObj } from "@src/app/hooks/useSearchObj";

type OptionType = {
  label: string;
  value: string | number;
};

type SelectFilterProps = {
  paramKey: string;
  options: OptionType[];
  isMulti?: boolean;
  placeholder?: string;
  className?: string;
  style?: React.CSSProperties;
  isClearable?: boolean;
};

const SelectFilter = ({
  paramKey,
  options,
  isMulti = false,
  placeholder = "Select",
  className,
  style = {},
  isClearable = false,
}: SelectFilterProps) => {
  const { searchObj, searchParams, setSearchParams } = useSearchObj();
  const [selectedValue, setSelectedValue] = useState<any>(isMulti ? [] : null);

  useEffect(() => {
  if (!options) return; // wait for options to be available

  if (isMulti) {
    const paramValues = searchParams.getAll(paramKey);
    const selected = options.filter((opt) =>
      paramValues.includes(String(opt.value))
    );
    setSelectedValue(selected);
  } else {
    const paramValue = searchParams.get(paramKey);
    const selected = options.find(
      (opt) => String(opt.value) === String(paramValue)
    );
    setSelectedValue(selected || null);
  }
}, [searchParams, options, paramKey, isMulti]);


  const handleChange = (selected: any) => {
    const newParams = new URLSearchParams(searchParams.toString());

    newParams.delete(paramKey);

    if (isMulti) {
      if (selected && selected.length > 0) {
        selected.forEach((item: OptionType) =>
          newParams.append(paramKey, String(item.value))
        );
      }
    } else {
      if (selected) {
        newParams.set(paramKey, String(selected.value));
      }
    }

    newParams.set("PageNumber", "1"); // Reset page
    setSearchParams(newParams);
    setSelectedValue(selected);
  };

  return (
    <Select
      className={className}
      classNamePrefix="react-select"
      options={options}
      isMulti={isMulti}
      placeholder={placeholder}
      value={selectedValue}
      onChange={handleChange}
      isClearable={isClearable}
      styles={{
        control: (base) => ({
          ...base,
          ...style,
        }),
        menu: (base) => ({
          ...base,
          zIndex: 9999,
        }),
      }}
    />
  );
};

export default SelectFilter;
