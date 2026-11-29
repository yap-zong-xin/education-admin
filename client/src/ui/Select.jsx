import ReactSelect from 'react-select'
import { Controller } from 'react-hook-form'
import { ChevronDownIcon } from '@heroicons/react/24/solid'

import FormRow from './FormRow'

function Select({
    label,
    id,
    name,
    placeholder,
    options,
    error,
    control,
    rules,
    disabled = false,
    emptyMessage = 'No options',
    emptyAction,
}) {
    return (
        <FormRow label={label} id={id} error={error}>
            <Controller
                name={name}
                control={control}
                rules={rules}
                render={({ field }) => (
                    <ReactSelect
                        inputId={id}
                        name={field.name}
                        ref={field.ref}
                        options={options}
                        placeholder={placeholder}
                        value={
                            options.find(
                                (option) => option.value === field.value
                            ) ?? null
                        }
                        onChange={(option) =>
                            field.onChange(option?.value ?? '')
                        }
                        onBlur={field.onBlur}
                        isDisabled={disabled}
                        isSearchable={false}
                        unstyled
                        aria-invalid={Boolean(error)}
                        aria-describedby={error ? `${id}-error` : undefined}
                        components={{
                            DropdownIndicator: () => (
                                <ChevronDownIcon className="size-5 text-gray-500" />
                            ),
                            IndicatorSeparator: null,
                        }}
                        classNames={{
                            control: ({ isFocused, isDisabled }) =>
                                `rounded-md border px-4 py-3 transition-all duration-200 ${
                                    isDisabled
                                        ? 'cursor-not-allowed bg-gray-100 opacity-60'
                                        : 'cursor-pointer bg-white hover:bg-gray-50'
                                } ${
                                    error
                                        ? `border-red-600 ${
                                              isFocused
                                                  ? 'ring-2 ring-red-600/20'
                                                  : ''
                                          }`
                                        : isFocused
                                          ? 'border-primary ring-2 ring-primary/20'
                                          : 'border-gray-300 hover:border-gray-400'
                                }`,
                            placeholder: () => 'text-gray-400',
                            singleValue: () => 'text-black',
                            menu: () =>
                                'z-20 mt-1 overflow-hidden rounded-md border border-gray-200 bg-white shadow-lg',
                            menuList: () => 'max-h-60 overflow-y-auto',
                            option: ({ isFocused, isSelected }) =>
                                `cursor-pointer border-b border-gray-200 px-4 py-3 text-black last:border-b-0 wrap-anywhere whitespace-normal ${
                                    isSelected
                                        ? 'bg-primary/10 font-medium'
                                        : isFocused
                                          ? 'bg-gray-100'
                                          : 'bg-white'
                                }`,
                            noOptionsMessage: () =>
                                'px-4 py-3 text-left! text-sm text-gray-700',
                        }}
                        noOptionsMessage={() => (
                            <div className="flex flex-col items-start gap-1">
                                <p>{emptyMessage}</p>
                                {emptyAction}
                            </div>
                        )}
                    />
                )}
            />
        </FormRow>
    )
}

export default Select
