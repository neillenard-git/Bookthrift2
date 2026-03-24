import React from 'react';
import { DayPicker, DateRange } from 'react-day-picker';
import 'react-day-picker/dist/style.css';
import { format } from 'date-fns';

interface DateRangePickerProps {
  selected: DateRange | undefined;
  onSelect: (range: DateRange | undefined) => void;
  onClose: () => void;
  activeField?: 'depart' | 'return';
}

export const DateRangePicker: React.FC<DateRangePickerProps> = ({ selected, onSelect, onClose, activeField }) => {
  const handleSelect = (range: DateRange | undefined, selectedDay: Date) => {
    if (activeField === 'depart') {
      if (selected?.to && selectedDay > selected.to) {
        onSelect({ from: selectedDay, to: undefined });
      } else {
        onSelect({ from: selectedDay, to: selected?.to });
      }
    } else if (activeField === 'return') {
      if (selected?.from && selectedDay < selected.from) {
        onSelect({ from: selectedDay, to: undefined });
      } else {
        onSelect({ from: selected?.from || selectedDay, to: selectedDay });
      }
    } else {
      onSelect(range);
    }
  };

  return (
    <div className="bg-white">
      <DayPicker
        mode="range"
        selected={selected}
        onSelect={handleSelect as any}
        numberOfMonths={1}
        fromYear={new Date().getFullYear()}
        toYear={new Date().getFullYear() + 10}
        disabled={{ before: new Date() }}
        className="p-0 m-0"
        classNames={{
          months: "flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0",
          month: "space-y-4",
          month_caption: "flex justify-center pt-1 relative items-center mb-4",
          caption_label: "text-sm font-bold text-slate-900",
          nav: "space-x-1 flex items-center",
          button_previous: "h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100 transition-opacity absolute left-1 z-10",
          button_next: "h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100 transition-opacity absolute right-1 z-10",
          month_grid: "w-full border-collapse space-y-1",
          weekdays: "flex",
          weekday: "text-slate-400 rounded-md w-9 font-bold text-[10px] uppercase tracking-wider text-center",
          week: "flex w-full mt-2",
          day: "h-9 w-9 text-center text-sm p-0 relative focus-within:relative focus-within:z-20",
          day_button: "h-9 w-9 p-0 font-medium aria-selected:opacity-100 hover:bg-emerald-50 hover:text-emerald-600 rounded-lg transition-all flex items-center justify-center w-full h-full",
          range_start: "bg-emerald-600 text-white hover:bg-emerald-600 hover:text-white rounded-l-lg rounded-r-none",
          range_end: "bg-emerald-600 text-white hover:bg-emerald-600 hover:text-white rounded-r-lg rounded-l-none",
          selected: "bg-emerald-600 text-white hover:bg-emerald-600 hover:text-white focus:bg-emerald-600 focus:text-white",
          today: "bg-slate-100 text-slate-900",
          outside: "text-slate-300 opacity-50",
          disabled: "text-slate-300 opacity-50 cursor-not-allowed",
          range_middle: "aria-selected:bg-emerald-50 aria-selected:text-emerald-700 rounded-none",
          hidden: "invisible",
        }}
      />
      <div className="flex justify-end mt-4 pt-4 border-t border-slate-100">
        <button 
          onClick={onClose}
          className="px-6 py-2 bg-emerald-600 text-white rounded-xl font-semibold hover:bg-emerald-700 transition-colors"
        >
          Done
        </button>
      </div>
    </div>
  );
};
