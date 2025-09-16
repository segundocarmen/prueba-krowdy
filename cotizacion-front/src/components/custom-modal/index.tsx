/* eslint-disable @typescript-eslint/no-explicit-any */
import type { CustomModalProps } from './interface';
import './style.scss';

const CustomModal = ({
    open,
    onClose,
    title,
    children,
    onOk,
    size = 'xs',
    footer,
    cancelButtonProps = {
        disabled: false,
        text: 'Cancelar',
    },
    okButtonProps = {
        disabled: false,
        text: 'Aceptar',
    },
    noFooter = false,
}: CustomModalProps) => {
    const ClickBackdrop = (e: any) => {
        e.stopPropagation();
    };

    return (
        open && (
            <div className='customModal__backdrop' onClick={onClose}>
                <div className={`customModal ${size}`} onClick={ClickBackdrop}>
                    <div className='customModal__wrapper'>
                        <div className='customModal__header'>
                            <span> {title} </span>
                            <button
                                className='close_button'
                                onClick={onClose}
                            ></button>
                        </div>
                        <div className='customModal__body'>{children}</div>
                        <div className='customModal__footer'>
                            {footer ? (
                                footer
                            ) : !noFooter ? (
                                <>
                                    <div className='footer_content'>
                                        <button
                                            disabled={
                                                cancelButtonProps?.disabled
                                            }
                                            onClick={onClose}
                                            className={`${
                                                cancelButtonProps?.disabled
                                                    ? 'disabled'
                                                    : 'enabled'
                                            } `}
                                        >
                                            {cancelButtonProps?.text}
                                        </button>
                                        <button
                                            disabled={okButtonProps?.disabled}
                                            className={`accept_button ${
                                                okButtonProps?.disabled
                                                    ? 'disabled'
                                                    : 'enabled'
                                            } `}
                                            onClick={onOk}
                                        >
                                            {okButtonProps?.text}
                                        </button>
                                    </div>
                                </>
                            ) : (
                                <></>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        )
    );
};

export default CustomModal;
