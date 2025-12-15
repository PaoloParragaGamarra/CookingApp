/**
 * KeyboardShortcutsModal Component
 * Shows available keyboard shortcuts
 */

import { Modal, ModalHeader, ModalBody } from '../../../../components/ui/Modal';
import styles from './KeyboardShortcutsModal.module.css';

interface Shortcut {
    key: string;
    modifier?: string;
    description: string;
}

const SHORTCUTS: Shortcut[] = [
    { key: '/', description: 'Focus search bar' },
    { key: 'H', description: 'Go to home page' },
    { key: 'C', description: 'Open shopping cart' },
    { key: 'T', description: 'Toggle dark/light theme' },
    { key: 'Esc', description: 'Close modal or drawer' },
    { key: '?', modifier: 'Shift', description: 'Show this help' },
    { key: '←', description: 'Previous slide (carousel)' },
    { key: '→', description: 'Next slide (carousel)' },
];

export interface KeyboardShortcutsModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function KeyboardShortcutsModal({ isOpen, onClose }: KeyboardShortcutsModalProps) {
    return (
        <Modal isOpen={isOpen} onClose={onClose} size="sm">
            <ModalHeader onClose={onClose}>Keyboard Shortcuts</ModalHeader>
            <ModalBody>
                <div className={styles.shortcuts}>
                    {SHORTCUTS.map((shortcut, index) => (
                        <div key={index} className={styles.shortcut}>
                            <span className={styles.description}>{shortcut.description}</span>
                            <div className={styles.keys}>
                                {shortcut.modifier && (
                                    <>
                                        <kbd className={styles.key}>{shortcut.modifier}</kbd>
                                        <span className={styles.plus}>+</span>
                                    </>
                                )}
                                <kbd className={styles.key}>{shortcut.key}</kbd>
                            </div>
                        </div>
                    ))}
                </div>
                <p className={styles.hint}>
                    Press <kbd>?</kbd> anytime to show this help
                </p>
            </ModalBody>
        </Modal>
    );
}

export default KeyboardShortcutsModal;
