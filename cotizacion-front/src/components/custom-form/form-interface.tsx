/* eslint-disable @typescript-eslint/no-explicit-any */
interface FieldLabelInterface {
    show: false;
    text: string;
}

interface ElementsCombobox {
    id: string;
    value: string;
}

interface DetailValidations {
    state: boolean;
    message: string;
}

interface DetailValidationsNumber {
    length: number;
    state: boolean;
    message: string;
}

interface Validations {
    type: 'string' | 'number';
    required: DetailValidations;
    min?: DetailValidationsNumber;
    max?: DetailValidationsNumber;
    email?: DetailValidations;
}

export interface FormControlsInterface {
    text: string;
    controller: any;
    customClass?: string;
}

export interface FormIntermediateElementInterface {
    show: boolean;
    text: string;
    link: string;
}

export interface FormFieldInterface {
    type: 'text' | 'password' | 'number' | 'email' | 'textarea' | 'combobox';
    indetifier: string;
    label?: FieldLabelInterface;
    placeholder?: string;
    defaultValue?: string;
    autoComplete?: string;
    required?: boolean;
    disabled?: boolean;
    elements?: ElementsCombobox[];
    validations?: Validations;
}

export interface CustomFormInterface {
    fields: FormFieldInterface[];
    controlsOrientation?: 'col' | 'row';
    intermediateElement?: FormIntermediateElementInterface;
    okControl: FormControlsInterface;
    cancelControl?: FormControlsInterface;
    addControls?: FormControlsInterface[];
    controller?: (data: any) => void;
}

export interface FormValuesInterface {
    id: string;
    value: string;
}
