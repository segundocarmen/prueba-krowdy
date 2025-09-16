import type { FormFieldInterface } from "../../components/custom-form/form-interface"

interface FormStructureInterface {
    fields: FormFieldInterface[]
}

export const AddVolumeFormStructure: FormStructureInterface = {
    fields: [
        {
            indetifier: 'name',
            type: 'text',
            placeholder: 'Nombre'
        },
        {
            indetifier: 'code',
            type: 'text',
            placeholder: 'Código'
        },
        {
            indetifier: 'count_kg',
            type: 'number',
            placeholder: 'Cantidad en kg'
        },
    ]
}