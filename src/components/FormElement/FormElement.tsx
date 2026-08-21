// FormElement is a component for handle inputs

import { Select, InputLabel, MenuItem, FormControl, TextField } from "@mui/material";

// واسط بین DatePicker , Select , AutoComplete به react hook form
import { Controller, type Control, type FieldValues } from "react-hook-form";

// types
type Option = {
    value: string;
}

// Form Element Type
// FieldValues : base type of all data in form
type FormElementType<T extends FieldValues> = { // معتبر باشد نه غیره 
    type: "select" | "text";
    options?: Array<Option>;
    label: string;
    formClass?: string;
    register?: string;
    name: string;
    control?: Control<T>; // control type ( import from useform )
    error?: boolean;
    helperText?: string;
    fieldKey: string;
}

function FormElement<T extends FieldValues>({
    type,
    options,
    label,
    formClass,
    fieldKey,
    name, // For React Hook Form
    control, // All information About Form
}: FormElementType<T>) {
    return (
        <Controller
            name={name}
            control={control}
            render={({ field, fieldState: { error } /* zod error */ }) => (
                <>
                    {type === "select" && (
                        <FormControl fullWidth key={fieldKey} error={!!error}> {/* error = error || undefind */}
                            <InputLabel id={`${fieldKey}-label`}>{label}</InputLabel>
                            <Select
                                {...field}
                                // managment for value , onChange , onBlur , name , ref
                                label={label}
                                className={formClass}
                                labelId={`${fieldKey}-label`}
                                // وصل کردن به لیبل select
                            >
                                {/* اگر key نگذاریم در ری اکت 
                                Each child in a list should have a unique "key" prop.
                                برمیگردد زیرا نمیداند هر کدام آینم کدام است
                                */}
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
                            // * وصل کردن textfield به فرم
                            key={fieldKey}
                            // key در اینجا کاربردی ندارد و باید حذف شود
                            className={formClass}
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