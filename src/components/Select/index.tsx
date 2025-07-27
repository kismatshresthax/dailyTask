import { memo, useState, useRef, useEffect, type ReactElement } from 'react';
import * as ReactSelect from '@radix-ui/react-select';
import { Check, ChevronDown, X} from 'lucide-react';
export type SelectItem = { value: string | undefined; label: string };
type SelectType = 'filled' | 'outline';
interface SelectProps {
  items: SelectItem[];
  defaultValue?: string | string[];
  selected?: string | string[];
  onChange: (value: string | undefined | string[]) => void;
  type?: SelectType;
  placeholder?: string;
  disabled?: boolean;
  multiple?: boolean;
  classNames?: {
    trigger?: string;
  };
  leftIcon?: any;
}

const undefinedValue = 'undefined';

const Select = ({
  items,
  onChange,
  defaultValue,
  selected,
  type = 'filled',
  placeholder = 'Select',
  disabled,
  multiple = false,
  classNames,
  leftIcon: LeftIcon,
}: SelectProps): ReactElement => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedValues, setSelectedValues] = useState<string[]>(() => {
    if (multiple) {
      const initialSelected = selected || defaultValue || [];
      return Array.isArray(initialSelected)
        ? initialSelected.filter(Boolean)
        : [initialSelected].filter(Boolean);
    }
    return [];
  });

  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const typeClass =
    type === 'outline' ? 'bg-white border-2 border-neutral-200' : 'bg-neutral-75 !border-0';
  const triggerClass = `${typeClass} ${classNames?.trigger || ''}`;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        triggerRef.current &&
        !triggerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    if (multiple && isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [multiple, isOpen]);

  const handleSingleSelect = (value: string) => {
    const selectedValue = value === undefinedValue ? undefined : value;
    onChange(selectedValue);
    setIsOpen(false);
  };

  const handleMultiSelect = (value: string) => {
    let newSelectedValues: string[];

    if (selectedValues.includes(value)) {
      newSelectedValues = selectedValues.filter((v) => v !== value);
    } else {
      newSelectedValues = [...selectedValues, value];
    }

    setSelectedValues(newSelectedValues);

    const actualValues = newSelectedValues
      .map((v) => (v === undefinedValue ? undefined : v))
      .filter((v): v is string => v !== undefined);
    onChange(actualValues);
  };

  const handleItemClick = (value: string) => {
    if (multiple) {
      handleMultiSelect(value);
    } else {
      handleSingleSelect(value);
    }
  };

  const clearAllSelections = (event: React.MouseEvent) => {
    event.stopPropagation();
    if (multiple) {
      setSelectedValues([]);
      onChange([]);
    } else {
      onChange(undefined);
    }
  };

  const hasSelections = () => {
    if (multiple) {
      return selectedValues.length > 0;
    } else {
      return typeof selected === 'string' && selected !== '';
    }
  };

  const getDisplayValue = () => {
    if (multiple) {
      if (selectedValues.length === 0) return placeholder;
      if (selectedValues.length === 1) {
        const item = items.find((item) => (item.value ?? undefinedValue) === selectedValues[0]);
        return item?.label || '';
      }
      return `${selectedValues.length} items selected`;
    } else {
      const currentValue = typeof selected === 'string' ? selected : undefined;
      const safeValue = currentValue === undefined ? undefinedValue : currentValue;
      const item = items.find((item) => (item.value ?? undefinedValue) === safeValue);
      return item?.label || placeholder;
    }
  };

  const isSelected = (value: string) => {
    if (multiple) {
      return selectedValues.includes(value);
    } else {
      const currentValue = typeof selected === 'string' ? selected : undefined;
      const safeValue = currentValue === undefined ? undefinedValue : currentValue;
      return safeValue === value;
    }
  };

  const singleSelectedValue =
    !multiple && typeof selected === 'string'
      ? selected === undefined
        ? undefinedValue
        : selected
      : undefined;

  const singleDefaultValue =
    !multiple && typeof defaultValue === 'string'
      ? defaultValue === undefined
        ? undefinedValue
        : defaultValue
      : undefined;

  return (
    <div className='relative' ref={dropdownRef}>
      {!multiple ? (
        <ReactSelect.Root
          value={singleSelectedValue}
          onValueChange={(val) => onChange(val === undefinedValue ? undefined : val)}
          disabled={disabled}
          defaultValue={singleDefaultValue}>
          <ReactSelect.Trigger
            className={`flex gap-2 px-2 w-full justify-between items-center text-sm font-medium brand-input ${triggerClass}`}>
            {LeftIcon && (
              <ReactSelect.Icon>
                <LeftIcon />
              </ReactSelect.Icon>
            )}
            <ReactSelect.Value placeholder={placeholder} />
            <ReactSelect.Icon>
              <ChevronDown className='h-5 w-5 text-gray-700' />
            </ReactSelect.Icon>
          </ReactSelect.Trigger>

          <ReactSelect.Portal>
            <ReactSelect.Content
              position='popper'
              align='start'
              sticky='partial'
              style={{ maxHeight: '22em' }}
              className='z-[500] bg-white border p-2 rounded-lg min-w-[var(--radix-select-trigger-width)] shadow-lg mt-1'>
              <ReactSelect.Viewport>
                {items.map((item, index) => (
                  <ReactSelect.Item
                    key={index}
                    value={item.value ?? undefinedValue}
                    className='min-w-max cursor-pointer flex items-center justify-between gap-5 px-2 py-3 hover:bg-[#FCF1EA] text-sm font-medium outline-none data-[state=checked]:text-[#E37429] data-[state=checked]:bg-[#FCF1EA]'>
                    <ReactSelect.ItemText>{item.label}</ReactSelect.ItemText>
                    <ReactSelect.ItemIndicator>
                      <Check className='h-6 w-6' />
                    </ReactSelect.ItemIndicator>
                  </ReactSelect.Item>
                ))}
              </ReactSelect.Viewport>
            </ReactSelect.Content>
          </ReactSelect.Portal>
        </ReactSelect.Root>
      ) : (
        <>
          <button
            ref={triggerRef}
            type='button'
            className={`flex gap-2 justify-between items-center text-sm font-medium brand-input ${triggerClass}`}
            onClick={() => setIsOpen(!isOpen)}
            disabled={disabled}>
            <div className='flex items-center gap-2 flex-1 min-w-0'>
              {LeftIcon && <LeftIcon className='h-4 w-4 flex-shrink-0' />}
              {selectedValues.length > 0 ? (
                <div className='flex items-center gap-1 flex-wrap flex-1 min-w-0'>
                  <span className='text-sm text-[#E37429] flex gap-1'>
                    <span className='flex items-center justify-center rounded-full bg-primary-400 text-sm text-white w-5 h-5'>
                      {selectedValues.length}
                    </span>{' '}
                    items selected
                  </span>
                </div>
              ) : (
                <div className={` ${hasSelections() ? 'font-medium' : ''}`}>
                  {getDisplayValue()}
                </div>
              )}
            </div>

            <div className='flex items-center gap-1'>
              {hasSelections() && (
                <X className='h-4 w-4 text-[#E37429] cursor-pointer' onClick={clearAllSelections} />
              )}
              <ChevronDown
                className={`h-5 w-5 text-gray-700 transition-transform ${isOpen ? 'rotate-180' : ''}`}
              />
            </div>
          </button>
          {isOpen && (
            <div
              className='absolute z-[500] bg-white border p-2 rounded-lg shadow-lg mt-1 max-h-60 overflow-y-auto'
              style={{ width: triggerRef.current?.offsetWidth }}>
              {items.map((item, index) => {
                const value = item.value ?? undefinedValue;
                const selected = isSelected(value);

                return (
                  <div
                    key={index}
                    className={`cursor-pointer flex items-center justify-between gap-5 px-2 py-3 hover:bg-[#FCF1EA] text-sm font-medium outline-none ${
                      selected ? 'text-[#E37429] bg-[#FCF1EA]' : 'text-gray-700'
                    }`}
                    onClick={() => handleItemClick(value)}>
                    <span className='truncate'>{item.label}</span>
                    {selected && <Check className='h-6 w-6 flex-shrink-0' />}
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default memo(Select);
