/**
 * Modal Component
 * Accessible modal dialog with backdrop
 */

import { useEffect, useCallback, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import styles from './Modal.module.css';

export interface ModalProps {
    /** Modal visibility */
    isOpen: boolean;
    /** Close handler */
    onClose: () => void;
    /** Modal content */
    children: ReactNode;
    /** Modal title (for accessibility) */
    title?: string;
    /** Close on backdrop click */
    closeOnBackdrop?: boolean;
    /** Close on escape key */
    closeOnEscape?: boolean;
    /** Size */
    size?: 'sm' | 'md' | 'lg' | 'full';
}

export function Modal({
    isOpen,
    onClose,
    children,
    title,
    closeOnBackdrop = true,
    closeOnEscape = true,
    size = 'md',
}: ModalProps) {
    // Handle escape key
    const handleEscape = useCallback(
        (e: KeyboardEvent) => {
            if (e.key === 'Escape' && closeOnEscape) {
                onClose();
            }
        },
        [closeOnEscape, onClose]
    );

    // Lock body scroll when open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
            document.addEventListener('keydown', handleEscape);
        }
        return () => {
            document.body.style.overflow = '';
            document.removeEventListener('keydown', handleEscape);
        };
    }, [isOpen, handleEscape]);

    if (!isOpen) return null;

    const handleBackdropClick = (e: React.MouseEvent) => {
        if (e.target === e.currentTarget && closeOnBackdrop) {
            onClose();
        }
    };

    const modal = (
        <div
            className={styles.backdrop}
            onClick={handleBackdropClick}
            role="presentation"
        >
            <div
                className={`${styles.modal} ${styles[size]}`}
                role="dialog"
                aria-modal="true"
                aria-label={title}
            >
                {children}
            </div>
        </div>
    );

    return createPortal(modal, document.body);
}

/** Modal Header */
export function ModalHeader({
    children,
    onClose,
}: {
    children: ReactNode;
    onClose?: () => void;
}) {
    return (
        <div className={styles.header}>
            <h2 className={styles.title}>{children}</h2>
            {onClose && (
                <button
                    className={styles.closeButton}
                    onClick={onClose}
                    aria-label="Close modal"
                >
                    ×
                </button>
            )}
        </div>
    );
}

/** Modal Body */
export function ModalBody({ children }: { children: ReactNode }) {
    return <div className={styles.body}>{children}</div>;
}

/** Modal Footer */
export function ModalFooter({ children }: { children: ReactNode }) {
    return <div className={styles.footer}>{children}</div>;
}

export default Modal;
