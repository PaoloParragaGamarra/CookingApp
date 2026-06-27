/**
 * Navbar Component
 * App header with logo, search, and actions
 */

import { memo, type ReactNode } from 'react';
import styles from './Navbar.module.css';

export interface NavbarProps {
    /** App logo/title */
    logo?: ReactNode;
    /** Search component */
    search?: ReactNode;
    /** Right side actions */
    actions?: ReactNode;
    /** Sticky navbar */
    sticky?: boolean;
}

export const Navbar = memo(function Navbar({
    logo,
    search,
    actions,
    sticky = true,
}: NavbarProps) {
    return (
        <header className={`${styles.navbar} ${sticky ? styles.sticky : ''}`}>
            <div className={styles.container}>
                <div className={styles.logo}>{logo}</div>
                {search && <div className={styles.search}>{search}</div>}
                {actions && <div className={styles.actions}>{actions}</div>}
            </div>
        </header>
    );
});

export default Navbar;
