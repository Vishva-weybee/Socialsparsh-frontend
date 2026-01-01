import { useEffect, useRef } from "react";
import flatpickr from "flatpickr";
import "flatpickr/dist/flatpickr.min.css";

interface props {
  onChange: Function;
  defaultDate: Date;
  setDateClose: any;
}

const Flatpickr = ({ onChange, defaultDate, setDateClose }: props) => {
  const datePickerRef: any = useRef(null);
  const getNextHour = (currDate: Date) => {
    return currDate.getHours() + 1;
  };
  useEffect(() => {
    const datePicker = flatpickr(datePickerRef.current, {
      dateFormat: "d-m-Y h:i K",
      enableTime: true,
      time_24hr: false,
      defaultHour: getNextHour(new Date()),
      defaultMinute: 0,
      defaultSeconds: 0,
      defaultDate: defaultDate,

      onChange: ([date]: any) => onChange(date),
      onClose: () => setDateClose(false),
      onOpen: () => setDateClose(true),
      minDate: new Date(),
    });

    return () => {
      datePicker.destroy();
    };
  }, []);

  return (
    <div style={{ position: 'relative' }}>
      <input
        className="form-control form-control-solid flatpickr-input"
        placeholder="Select Date Time"
        id="kt_datepicker_3"
        ref={datePickerRef}
        style={{ paddingRight: '40px' }}
      ></input>
      <i 
        className="fa-regular fa-calendar" 
        style={{
          position: 'absolute',
          right: '12px',
          top: '50%',
          transform: 'translateY(-50%)',
          pointerEvents: 'none',
          color: '#7E8299',
          fontSize: '16px'
        }}
      ></i>
    </div>
  );
};

export default Flatpickr;
