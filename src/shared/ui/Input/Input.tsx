/**
 * Input Component
 * Search/text input with icon support
 */

import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';
import styles from './Input.module.css';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    /** Left icon */
    leftIcon?: ReactNode;
    /** Right icon */
    rightIcon?: ReactNode;
    /** Error state */
    error?: boolean;
    /** Full width */
    fullWidth?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
    (
        {
            leftIcon,
            rightIcon,
            error = false,
            fullWidth = false,
            className = '',
            ...props
        },
        ref
    ) => {
        const wrapperClasses = [
            styles.wrapper,
            error && styles.error,
            fullWidth && styles.fullWidth,
            props.disabled && styles.disabled,
            className,
        ]
            .filter(Boolean)
            .join(' ');

        return (
            <div className={wrapperClasses}>
                {leftIcon && <span className={styles.icon}>{leftIcon}</span>}
                <input ref={ref} className={styles.input} {...props} />
                {rightIcon && <span className={styles.icon}>{rightIcon}</span>}
            </div>
        );
    }
);

Input.displayName = 'Input';

export default Input;
