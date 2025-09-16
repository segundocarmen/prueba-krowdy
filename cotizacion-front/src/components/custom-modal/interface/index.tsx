import { ReactNode } from 'react';

interface ModalButtonProps {
    disabled?: boolean;
    text?: string;
}

export interface CustomModalProps {
    title?: string;
    size?: 'xs' | 'sm' | 'lg' | 'xl';
    footer?: ReactNode;
    okButtonProps?: ModalButtonProps;
    cancelButtonProps?: ModalButtonProps;
    noFooter?: boolean;
    open: boolean;
    onClose: () => void;
    onOk: () => void;
    children: ReactNode;
}
