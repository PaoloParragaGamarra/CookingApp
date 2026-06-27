/**
 * ShoppingContext
 * Global shopping list state management
 * Following Single Responsibility Principle
 */

import {
    createContext,
    useContext,
    useCallback,
    useMemo,
    type ReactNode,
} from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { STORAGE_KEYS } from '../../config/constants';

/** Shopping list item */
export interface ShoppingItem {
    id: string;
    name: string;
    measure?: string;
    checked: boolean;
    recipeId?: string;
    recipeName?: string;
    addedAt: number;
}

interface ShoppingContextValue {
    items: ShoppingItem[];
    /** Add item to shopping list */
    addItem: (item: Omit<ShoppingItem, 'id' | 'checked' | 'addedAt'>) => void;
    /** Remove item by ID */
    removeItem: (id: string) => void;
    /** Toggle item checked state */
    toggleItem: (id: string) => void;
    /** Clear all items */
    clearAll: () => void;
    /** Clear only checked items */
    clearChecked: () => void;
    /** Check if ingredient is in list */
    hasItem: (name: string) => boolean;
    /** Get count of items */
    itemCount: number;
    /** Get count of unchecked items */
    uncheckedCount: number;
}

const ShoppingContext = createContext<ShoppingContextValue | undefined>(undefined);

interface ShoppingProviderProps {
    children: ReactNode;
}

/**
 * Generate unique ID for shopping items
 */
function generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

/**
 * Shopping Provider Component
 * Manages shopping list state with localStorage persistence
 */
export function ShoppingProvider({ children }: ShoppingProviderProps) {
    const [items, setItems] = useLocalStorage<ShoppingItem[]>(
        STORAGE_KEYS.SHOPPING_LIST,
        []
    );

    const addItem = useCallback(
        (newItem: Omit<ShoppingItem, 'id' | 'checked' | 'addedAt'>) => {
            setItems(prev => [
                ...prev,
                {
                    ...newItem,
                    id: generateId(),
                    checked: false,
                    addedAt: Date.now(),
                },
            ]);
        },
        [setItems]
    );

    const removeItem = useCallback(
        (id: string) => {
            setItems(prev => prev.filter(item => item.id !== id));
        },
        [setItems]
    );

    const toggleItem = useCallback(
        (id: string) => {
            setItems(prev =>
                prev.map(item =>
                    item.id === id ? { ...item, checked: !item.checked } : item
                )
            );
        },
        [setItems]
    );

    const clearAll = useCallback(() => {
        setItems([]);
    }, [setItems]);

    const clearChecked = useCallback(() => {
        setItems(prev => prev.filter(item => !item.checked));
    }, [setItems]);

    const hasItem = useCallback(
        (name: string) => {
            return items.some(
                item => item.name.toLowerCase() === name.toLowerCase()
            );
        },
        [items]
    );

    const itemCount = items.length;
    const uncheckedCount = items.filter(item => !item.checked).length;

    const value = useMemo<ShoppingContextValue>(
        () => ({
            items,
            addItem,
            removeItem,
            toggleItem,
            clearAll,
            clearChecked,
            hasItem,
            itemCount,
            uncheckedCount,
        }),
        [
            items,
            addItem,
            removeItem,
            toggleItem,
            clearAll,
            clearChecked,
            hasItem,
            itemCount,
            uncheckedCount,
        ]
    );

    return (
        <ShoppingContext.Provider value={value}>
            {children}
        </ShoppingContext.Provider>
    );
}

/**
 * Hook to access shopping context
 * Must be used within ShoppingProvider
 */
export function useShoppingContext(): ShoppingContextValue {
    const context = useContext(ShoppingContext);

    if (context === undefined) {
        throw new Error('useShoppingContext must be used within a ShoppingProvider');
    }

    return context;
}

/**
 * Convenience hook to add ingredient to shopping list
 */
export function useAddToShoppingList() {
    const { addItem, hasItem } = useShoppingContext();

    return useCallback(
        (
            ingredient: { name: string; measure?: string },
            recipe?: { id: string; name: string }
        ) => {
            if (!hasItem(ingredient.name)) {
                addItem({
                    name: ingredient.name,
                    measure: ingredient.measure,
                    recipeId: recipe?.id,
                    recipeName: recipe?.name,
                });
                return true;
            }
            return false;
        },
        [addItem, hasItem]
    );
}
