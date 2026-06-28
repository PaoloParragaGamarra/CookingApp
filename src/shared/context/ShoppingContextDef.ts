import { createContext } from 'react';

export interface ShoppingItem {
    id: string;
    name: string;
    measure?: string;
    checked: boolean;
    recipeId?: string;
    recipeName?: string;
    addedAt: number;
}

export interface ShoppingContextValue {
    items: ShoppingItem[];
    addItem: (item: Omit<ShoppingItem, 'id' | 'checked' | 'addedAt'>) => void;
    removeItem: (id: string) => void;
    toggleItem: (id: string) => void;
    clearAll: () => void;
    clearChecked: () => void;
    hasItem: (name: string) => boolean;
    itemCount: number;
    uncheckedCount: number;
}

export const ShoppingContext = createContext<ShoppingContextValue | undefined>(undefined);
