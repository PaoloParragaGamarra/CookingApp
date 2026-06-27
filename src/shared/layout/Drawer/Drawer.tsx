/**
 * Drawer Component
 * Slide-out panel for shopping cart, menus
 */

import { useEffect, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import styles from './Drawer.module.css';

export type DrawerPosition = 'left' | 'right';

export interface DrawerProps {
    /** Drawer visibility */
    isOpen: boolean;
    /** Close handler */
    onClose: () => void;
    /** Drawer content */
    children: ReactNode;
    /** Position */
    position?: DrawerPosition;
    /** Title */
    title?: string;
    /** Show backdrop */
    backdrop?: boolean;
    /** Width */
    width?: string | number;
}

export function Drawer({
    isOpen,
    onClose,
    children,
    position = 'right',
    title,
    backdrop = true,
    width = 380,
}: DrawerProps) {
    // Lock body scroll
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    // Handle escape
    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        if (isOpen) {
            document.addEventListener('keydown', handleEscape);
        }
        return () => document.removeEventListener('keydown', handleEscape);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const drawer = (
        <>
            {backdrop && (
                <div
                    className={styles.backdrop}
                    onClick={onClose}
                    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onClose() }}
                    role="presentation"
                    tabIndex={-1}
                />
            )}
            <aside
                className={`${styles.drawer} ${styles[position]}`}
                style={{ width: typeof width === 'number' ? `${width}px` : width }}
                role="dialog"
                aria-modal="true"
                aria-label={title}
            >
                {title && (
                    <div className={styles.header}>
                        <h2 className={styles.title}>{title}</h2>
                        <button
                            className={styles.closeButton}
                            onClick={onClose}
                            aria-label="Close drawer"
                        >
                            ×
                        </button>
                    </div>
                )}
                <div className={styles.content}>{children}</div>
            </aside>
        </>
    );

    return createPortal(drawer, document.body);
}

export default Drawer;
