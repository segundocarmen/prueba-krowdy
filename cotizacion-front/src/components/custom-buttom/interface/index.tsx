/* eslint-disable @typescript-eslint/no-explicit-any */
import type { ReactNode } from 'react';

export interface CustomButtonProps {
    type?: 'default' | 'text' | 'primary' | 'link';
    disabled?: boolean;
    style?: any;
    customClass?: string;
    full?: boolean;
    onClick: any;
    children: ReactNode;
}
