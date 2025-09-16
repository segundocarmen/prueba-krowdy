import type { FormFieldInterface } from "../../components/custom-form/form-interface"

interface FormStructureInterface {
    fields: FormFieldInterface[]
}

export const AddOperationFormStructure: FormStructureInterface = {
    fields: [
        {
            indetifier: 'name',
            type: 'text',
            placeholder: 'Nombre'
        },
        {
            indetifier: 'description',
            type: 'text',
            placeholder: 'Descripción'
        }
    ]
}