import { ChevronDownIcon } from '@/components/icons';
import './Select.css';

interface SelectProps {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
  placeholder?: string;
}

// Labeled dropdown with a custom chevron. Native <select> under the hood, so
// keyboard and accessibility behaviour come for free.
const Select = ({
  label,
  value,
  options,
  onChange,
  placeholder = 'All',
}: SelectProps) => {
  return (
    <label className="select-field">
      <span className="select-label">{label}</span>
      <span className="select-control">
        <select value={value} onChange={(e) => onChange(e.target.value)}>
          <option value="">{placeholder}</option>
          {options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        <ChevronDownIcon size={16} className="select-chevron" />
      </span>
    </label>
  );
};

export default Select;
