/**
 * ShoppingDrawer Component - Premium Redesign
 * High-fidelity shopping list with progress tracking, recipe grouping, and premium UI
 */

import { useState, useMemo, memo } from 'react';
import { useShoppingContext } from '@/shared/context';
import styles from './ShoppingDrawer.module.css';

// Icons
const ArrowRightIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
);

const TrashIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polyline points="3 6 5 6 21 6" />
        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    </svg>
);

const PlusIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 5v14M5 12h14" />
    </svg>
);

const CheckIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4">
        <polyline points="20 6 9 17 4 12" />
    </svg>
);

const ShoppingBagIcon = () => (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
);

export interface ShoppingDrawerProps {
    isOpen: boolean;
    onClose: () => void;
}

export const ShoppingDrawer = memo(function ShoppingDrawer({ isOpen, onClose }: ShoppingDrawerProps) {
    const {
        items,
        addItem,
        removeItem,
        toggleItem,
        clearAll,
        clearChecked,
        uncheckedCount,
        itemCount
    } = useShoppingContext();

    const [isAdding, setIsAdding] = useState(false);
    const [newItemName, setNewItemName] = useState('');
    const [newItemMeasure, setNewItemMeasure] = useState('');

    // Calculate progress
    const checkedCount = itemCount - uncheckedCount;
    const progress = itemCount === 0 ? 0 : Math.round((checkedCount / itemCount) * 100);

    // Group items by recipe
    const groupedItems = useMemo(() => {
        return items.reduce((acc, item) => {
            const key = item.recipeName || 'Manual Items';
            if (!acc[key]) acc[key] = [];
            acc[key].push(item);
            return acc;
        }, {} as Record<string, typeof items>);
    }, [items]);

    const handleAddItem = (e: React.FormEvent) => {
        e.preventDefault();
        if (newItemName.trim()) {
            addItem({
                name: newItemName.trim(),
                measure: newItemMeasure.trim() || undefined,
            });
            setNewItemName('');
            setNewItemMeasure('');
            setIsAdding(false);
        }
    };

    const handleClearAll = () => {
        if (window.confirm('Are you sure you want to clear your entire list?')) {
            clearAll();
        }
    };

    return (
        <>
            {/* Backdrop */}
            <div
                className={`${styles.backdrop} ${isOpen ? styles.backdropVisible : ''}`}
                onClick={onClose}
                aria-hidden="true"
            />

            {/* Drawer */}
            <aside className={`${styles.drawer} ${isOpen ? styles.drawerOpen : ''}`}>
                <div className={styles.drawerContent}>
                    {/* Header */}
                    <div className={styles.header}>
                        <div className={styles.headerTop}>
                            <button
                                className={styles.closeButton}
                                onClick={onClose}
                                aria-label="Close shopping list"
                            >
                                <ArrowRightIcon />
                            </button>

                            <div className={styles.headerActions}>
                                <button
                                    className={styles.clearCheckedBtn}
                                    onClick={clearChecked}
                                    disabled={checkedCount === 0}
                                >
                                    Clear Checked
                                </button>
                                <button
                                    className={styles.clearAllBtn}
                                    onClick={handleClearAll}
                                    disabled={itemCount === 0}
                                    aria-label="Clear all items"
                                >
                                    <TrashIcon />
                                </button>
                            </div>
                        </div>

                        {/* Progress Section */}
                        <div className={styles.progressSection}>
                            <div className={styles.progressHeader}>
                                <div>
                                    <h2 className={styles.title}>Your List</h2>
                                    <p className={styles.subtitle}>
                                        {checkedCount} of {itemCount} items collected
                                    </p>
                                </div>
                                <span className={styles.progressPercent}>{progress}%</span>
                            </div>
                            <div className={styles.progressTrack}>
                                <div
                                    className={styles.progressBar}
                                    style={{ width: `${progress}%` }}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Items List */}
                    <div className={styles.itemsList}>
                        {itemCount === 0 ? (
                            <div className={styles.emptyState}>
                                <div className={styles.emptyIcon}>
                                    <ShoppingBagIcon />
                                </div>
                                <h3 className={styles.emptyTitle}>Your cart is empty</h3>
                                <p className={styles.emptyText}>
                                    Add items from recipes or create a manual list to get started.
                                </p>
                            </div>
                        ) : (
                            <div className={styles.groups}>
                                {Object.entries(groupedItems).map(([source, groupItems]) => (
                                    <div key={source} className={styles.group}>
                                        {/* Group Header */}
                                        <div className={styles.groupHeader}>
                                            <div
                                                className={styles.groupIndicator}
                                                data-source={source === 'Manual Items' ? 'manual' : 'recipe'}
                                            />
                                            <h4 className={styles.groupTitle}>{source}</h4>
                                            <span className={styles.groupCount}>{groupItems.length}</span>
                                        </div>

                                        {/* Items */}
                                        <div className={styles.groupItems}>
                                            {groupItems.map((item) => (
                                                <div
                                                    key={item.id}
                                                    className={`${styles.item} ${item.checked ? styles.itemChecked : ''}`}
                                                >
                                                    <button
                                                        className={`${styles.checkbox} ${item.checked ? styles.checkboxChecked : ''}`}
                                                        onClick={() => toggleItem(item.id)}
                                                        aria-label={item.checked ? 'Uncheck item' : 'Check item'}
                                                    >
                                                        {item.checked && <CheckIcon />}
                                                    </button>

                                                    <div
                                                        className={styles.itemContent}
                                                        onClick={() => toggleItem(item.id)}
                                                        role="button"
                                                        tabIndex={0}
                                                        onKeyDown={(e) => {
                                                            if (e.key === 'Enter' || e.key === ' ') {
                                                                e.preventDefault();
                                                                toggleItem(item.id);
                                                            }
                                                        }}
                                                    >
                                                        <span className={styles.itemName}>{item.name}</span>
                                                        {item.measure && (
                                                            <span className={styles.itemMeasure}>{item.measure}</span>
                                                        )}
                                                    </div>

                                                    <button
                                                        className={styles.deleteBtn}
                                                        onClick={() => removeItem(item.id)}
                                                        aria-label={`Remove ${item.name}`}
                                                    >
                                                        <TrashIcon />
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Footer - Add Item */}
                    <div className={styles.footer}>
                        {isAdding ? (
                            <form onSubmit={handleAddItem} className={styles.addForm}>
                                <div className={styles.addInputs}>
                                    <input
                                        type="text"
                                        placeholder="Item name (e.g. Milk)"
                                        value={newItemName}
                                        onChange={(e) => setNewItemName(e.target.value)}
                                        className={styles.addInput}
                                    />
                                    <input
                                        type="text"
                                        placeholder="Qty"
                                        value={newItemMeasure}
                                        onChange={(e) => setNewItemMeasure(e.target.value)}
                                        className={styles.addInputSmall}
                                    />
                                </div>
                                <div className={styles.addActions}>
                                    <button
                                        type="button"
                                        className={styles.cancelBtn}
                                        onClick={() => setIsAdding(false)}
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className={styles.submitBtn}
                                        disabled={!newItemName.trim()}
                                    >
                                        Add Item
                                    </button>
                                </div>
                            </form>
                        ) : (
                            <button
                                className={styles.addButton}
                                onClick={() => setIsAdding(true)}
                            >
                                <div className={styles.addButtonIcon}>
                                    <PlusIcon />
                                </div>
                                <span>Add Item Manually</span>
                            </button>
                        )}
                    </div>
                </div>
            </aside>
        </>
    );
});

export default ShoppingDrawer;
