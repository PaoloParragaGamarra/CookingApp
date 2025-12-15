/**
 * ShoppingDrawer Component
 * Dedicated shopping list drawer with full management
 */

import { useState } from 'react';
import { useShoppingContext } from '../../../../context';
import { Drawer } from '../../../../components/layout/Drawer';
import { Button } from '../../../../components/ui/Button';
import { Input } from '../../../../components/ui/Input';
import styles from './ShoppingDrawer.module.css';

// Icons
const TrashIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polyline points="3 6 5 6 21 6" />
        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    </svg>
);

const PlusIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 5v14M5 12h14" />
    </svg>
);

export interface ShoppingDrawerProps {
    isOpen: boolean;
    onClose: () => void;
}

export function ShoppingDrawer({ isOpen, onClose }: ShoppingDrawerProps) {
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

    const [newItemName, setNewItemName] = useState('');
    const [newItemMeasure, setNewItemMeasure] = useState('');

    const handleAddItem = (e: React.FormEvent) => {
        e.preventDefault();
        if (newItemName.trim()) {
            addItem({
                name: newItemName.trim(),
                measure: newItemMeasure.trim() || undefined,
            });
            setNewItemName('');
            setNewItemMeasure('');
        }
    };

    // Group items by recipe
    const groupedItems = items.reduce((acc, item) => {
        const key = item.recipeName || 'Manual Items';
        if (!acc[key]) acc[key] = [];
        acc[key].push(item);
        return acc;
    }, {} as Record<string, typeof items>);

    return (
        <Drawer
            isOpen={isOpen}
            onClose={onClose}
            title={`Shopping List (${itemCount})`}
            position="right"
            width={400}
        >
            <div className={styles.container}>
                {/* Add Item Form */}
                <form className={styles.addForm} onSubmit={handleAddItem}>
                    <div className={styles.addInputs}>
                        <Input
                            placeholder="Item name"
                            value={newItemName}
                            onChange={(e) => setNewItemName(e.target.value)}
                            fullWidth
                        />
                        <Input
                            placeholder="Amount"
                            value={newItemMeasure}
                            onChange={(e) => setNewItemMeasure(e.target.value)}
                            className={styles.measureInput}
                        />
                    </div>
                    <Button
                        type="submit"
                        variant="primary"
                        size="sm"
                        disabled={!newItemName.trim()}
                        leftIcon={<PlusIcon />}
                    >
                        Add
                    </Button>
                </form>

                {/* Items List */}
                {itemCount === 0 ? (
                    <div className={styles.empty}>
                        <span className={styles.emptyIcon}>🛒</span>
                        <p className={styles.emptyTitle}>Your shopping list is empty</p>
                        <p className={styles.emptyHint}>
                            Add items manually or click + on recipe ingredients
                        </p>
                    </div>
                ) : (
                    <div className={styles.itemsList}>
                        {Object.entries(groupedItems).map(([groupName, groupItems]) => (
                            <div key={groupName} className={styles.group}>
                                <h4 className={styles.groupTitle}>{groupName}</h4>
                                {groupItems.map((item) => (
                                    <div
                                        key={item.id}
                                        className={`${styles.item} ${item.checked ? styles.checked : ''}`}
                                        onClick={() => toggleItem(item.id)}
                                    >
                                        <div className={styles.checkbox}>
                                            {item.checked && '✓'}
                                        </div>
                                        <div className={styles.itemInfo}>
                                            <span className={styles.itemName}>{item.name}</span>
                                            {item.measure && (
                                                <span className={styles.itemMeasure}>{item.measure}</span>
                                            )}
                                        </div>
                                        <button
                                            className={styles.removeBtn}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                removeItem(item.id);
                                            }}
                                            aria-label={`Remove ${item.name}`}
                                        >
                                            <TrashIcon />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                )}

                {/* Actions */}
                {itemCount > 0 && (
                    <div className={styles.actions}>
                        <div className={styles.progress}>
                            <div
                                className={styles.progressBar}
                                style={{
                                    width: `${((itemCount - uncheckedCount) / itemCount) * 100}%`
                                }}
                            />
                        </div>
                        <p className={styles.progressText}>
                            {itemCount - uncheckedCount} of {itemCount} items checked
                        </p>
                        <div className={styles.actionButtons}>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={clearChecked}
                                disabled={uncheckedCount === itemCount}
                            >
                                Clear Checked
                            </Button>
                            <Button
                                variant="danger"
                                size="sm"
                                onClick={clearAll}
                            >
                                Clear All
                            </Button>
                        </div>
                    </div>
                )}
            </div>
        </Drawer>
    );
}

export default ShoppingDrawer;
