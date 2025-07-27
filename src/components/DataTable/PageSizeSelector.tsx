import type { ReactElement } from "react";
import type { SelectItem } from "../Select";
import Select from "../Select";


interface PageSizeSelectorProps {
  value: number;
  onChange: (value: number) => void;
  label?: string;
}

export const PageSizeSelector = ({
  value,
  onChange,
  label = 'Per page',
}: PageSizeSelectorProps): ReactElement => {
  const items: SelectItem[] = [
    { label: '5', value: '5' },
    { label: '10', value: '10' },
    { label: '20', value: '20' },
    { label: '50', value: '50' },
    { label: '100', value: '100' },
  ];

  const handleChange = (selectedValue: string | string[] | undefined) => {
    // Since we're not using multiple mode, selectedValue should be a string or undefined
    if (typeof selectedValue === 'string' && !isNaN(Number(selectedValue))) {
      onChange(Number(selectedValue));
    }
  };

  return (
    <div className='flex items-center gap-2'>
      <p className='text-sm font-medium text-neutral-500 text-nowrap whitespace-nowrap'>
        {label}
      </p>
      <Select
        items={items}
        selected={value.toString()}
        onChange={handleChange}
        type='outline'
        classNames={{ trigger: '!rounded-md !py-2' }}
      />
    </div>
  );
};