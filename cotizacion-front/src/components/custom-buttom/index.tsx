import type { CustomButtonProps } from './interface';
import './style.scss';

const CustomButton = ({
    onClick,
    children,
    disabled = false,
    type = 'default',
    customClass = '',
    full = false,
    style,
}: CustomButtonProps) => {
    return (
        <button
            style={style}
            disabled={disabled}
            onClick={onClick}
            className={`${type} ${disabled ? 'disabled' : 'enabled'} ${
                full ? 'w-full' : ''
            } ${customClass}`}
        >
            {children}
        </button>
    );
};

export default CustomButton;
