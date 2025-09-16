/* eslint-disable @typescript-eslint/no-explicit-any */
import { Input } from '../custom-input';
import type { CustomFormInterface } from './form-interface';
import { useState } from 'react';
import CustomButton from '../custom-buttom';

const CustomForm = ({
    fields,
    controlsOrientation = 'col',
    okControl,
    cancelControl,
    addControls,
    intermediateElement,
}: CustomFormInterface) => {
    const values = fields.reduce((acc: any, item) => {
        acc[item.indetifier] = item.defaultValue || '';
        return acc;
    }, {});

    const [formdata, setFormData] = useState<any>(values);

    const setValues = (param: string, element: string) => {
        setFormData({ ...formdata, [element]: param });
    };

    const OnOk = (event: React.FormEvent) => {
        event.preventDefault();
        okControl.controller(formdata);
    };

    const OnClear = () => {
        const keys = Object.keys(values);
        const clearFields = keys.reduce((acc: any, item) => {
            acc[item] = '';
            return acc;
        }, {});
        setFormData(clearFields);
        if (cancelControl) cancelControl.controller();
    };

    return (
        <>
            <div className='space-y-4'>
                {fields.map(item => {
                    return (
                        <div key={item.indetifier}>
                            <Input
                                id={item.indetifier}
                                type={item.type}
                                placeholder={item.placeholder}
                                value={formdata[item.indetifier]}
                                onChange={e =>
                                    setValues(e.target.value, e.target.id)
                                }
                                autoComplete={
                                    item.autoComplete
                                        ? item.autoComplete
                                        : 'false'
                                }
                                disabled={item.disabled}
                                required={item.required}
                                className='w-full h-12 px-4 bg-gray-100 dark:bg-gray-700 border-0 rounded-lg text-gray-700 dark:text-gray-200 placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:bg-gray-100 dark:focus:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-0'
                            />
                        </div>
                    );
                })}
            </div>

            {intermediateElement && intermediateElement.show && (
                <div className='text-right'>
                    <a
                        href={intermediateElement.link}
                        className='text-blue-500 text-sm hover:text-blue-600 transition-colors'
                    >
                        {intermediateElement.text}
                    </a>
                </div>
            )}

            <div className={`flex flex-${controlsOrientation} space-y-3`}>
                {okControl && (
                    <CustomButton
                        onClick={OnOk}
                        type='default'
                        full={true}
                        customClass={okControl.customClass}
                    >
                        {okControl.text}
                    </CustomButton>
                )}
                {cancelControl && (
                    <CustomButton
                        onClick={OnClear}
                        type='default'
                        full={true}
                        customClass={cancelControl.customClass}
                    >
                        {cancelControl.text}
                    </CustomButton>
                )}
                {addControls?.map((item, index) => {
                    return (
                        <CustomButton
                            key={index}
                            onClick={item.controller}
                            type='default'
                            full={true}
                        >
                            {item.text}
                        </CustomButton>
                    );
                })}
            </div>
        </>
    );
};

export default CustomForm;
