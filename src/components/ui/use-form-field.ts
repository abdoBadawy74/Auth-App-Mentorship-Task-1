import * as React from "react"
import { useFormContext } from "react-hook-form"

type FormFieldContextValue = {
    name: string
}

type FormItemContextValue = {
    id: string
}

export const FormFieldContext = React.createContext<FormFieldContextValue>(
    {} as FormFieldContextValue
)

export const FormItemContext = React.createContext<FormItemContextValue>(
    {} as FormItemContextValue
)

export const useFormField = () => {
    const fieldContext = React.useContext(FormFieldContext)
    const itemContext = React.useContext(FormItemContext)
    const { getFieldState, formState } = useFormContext()

    if (!fieldContext) {
        throw new Error("useFormField must be used within <FormField>")
    }

    const fieldState = getFieldState(fieldContext.name, formState)
    const { id } = itemContext

    return {
        id,
        name: fieldContext.name,
        formItemId: `${id}-form-item`,
        formDescriptionId: `${id}-form-item-description`,
        formMessageId: `${id}-form-item-message`,
        ...fieldState,
    }
}
