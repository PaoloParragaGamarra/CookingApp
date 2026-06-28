import {
    useCallback,
    useMemo,
    type ReactNode,
} from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { STORAGE_KEYS } from '../../config/constants';
import {
    ShoppingContext,
    type ShoppingItem,
    type ShoppingContextValue,
} from './ShoppingContextDef';

function generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

interface ShoppingProviderProps {
    children: ReactNode;
}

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

    const { itemCount, uncheckedCount } = useMemo(() => {
        let unchecked = 0;
        for (const item of items) {
            if (!item.checked) unchecked++;
        }
        return { itemCount: items.length, uncheckedCount: unchecked };
    }, [items]);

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
