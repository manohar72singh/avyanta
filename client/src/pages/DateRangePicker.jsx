import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";

export default function DateRangePicker({ value, onChange }) {
  return (
    <div className="font-[Arial]">
      <h3 className="text-center mb-4 text-xl font-[Times_New_Roman] uppercase">
        Select Dates
      </h3>

      <DayPicker
        mode="range"
        selected={value}
        onSelect={onChange}
        numberOfMonths={2}
      />
    </div>
  );
}
