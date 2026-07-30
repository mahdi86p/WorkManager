// FormElement is a component for handle inputs

import { Select, InputLabel, MenuItem, FormControl, TextField } from "@mui/material";

// واسط بین DatePicker , Select , AutoComplete به فرم
import { Controller, type Control } from "react-hook-form";

// types
type FormValues = {
    name: string;
}

type Option = {
    value: string;
}

type FormElementType = {
    type: "select" | "text";
    options?: Array<Option>;
    defaultValue?: string;
    label: string;
    formClass?: string;
    register?: string;
    name?: string;
    control: Control<FormValues>;
    error?: boolean;
    helperText?: string;
    fieldKey: string;
}

function FormElement({ type, options, label, formClass, fieldKey, name, control , defaultValue }: FormElementType) {
    return (
        <Controller
            name={name}
            control={control}
            render={({ field, fieldState: { error } }) => (
                <>
                    {type === "select" && (
                        <FormControl fullWidth key={fieldKey} error={!!error}>
                            <InputLabel id={`${fieldKey}-lable`}>{label}</InputLabel>
                            <Select
                                {...field}
                                // وصل کردن select به form
                                label={label}
                                className={formClass}
                                labelId={`${fieldKey}-label`}
                                defaultValue={defaultValue}
                                // وصل کردن به لیبل select
                            >
                                {options?.map((option: Option) => (
                                    <MenuItem
                                        key={option.value}
                                        value={option.value}>
                                        {option.value}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    )}

                    {type === "text" && (
                        <TextField
                            {...field}
                            // وصل کردن textfield به فرم
                            key={fieldKey}
                            className={formClass}
                            value={field.value || defaultValue}
                            fullWidth
                            label={label}
                            error={!!error}
                            helperText={error?.message}
                            slotProps={{
                                htmlInput: {
                                    style: { textAlign: "right", direction: "rtl" },
                                },
                            }}
                        />
                    )}
                </>

            )}
        >
        </Controller>
    )
}

export default FormElement;