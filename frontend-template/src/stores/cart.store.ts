import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Product } from "@type/product.type";

export interface CartState {
    items: Product[];
    addItem: (item: Product) => void;
    removeItem: (index: number) => void;  
    clearCart: () => void;
    updateQuantity: (index: number, newQuantity: number) => void;
    incrementQuantity: (index: number) => void;
    decrementQuantity: (index: number) => void;
    updateCart: (quantities: Record<string, number>) => void;
}

const useCartStore = create<CartState>()(
    persist(
        (set) => ({
            items: [],
            addItem: (item: Product) =>
                set((state) => ({ 
                    items: [...state.items, { ...item, quantity: 1 }] 
                })),
            removeItem: (index: number) =>
                set((state) => {
                    console.log('Store: Removing item at index:', index);
                    console.log('Store: Items before removal:', state.items.length);
                    const newItems = state.items.filter((_, i) => i !== index);
                    console.log('Store: Items after removal:', newItems.length);
                    return { items: newItems };
                }),
            clearCart: () => set({ items: [] }),
            updateQuantity: (index: number, newQuantity: number) =>
                set((state) => ({
                    items: state.items.map((item, i) => {
                        if (i === index) {
                            return {
                                ...item,
                                quantity: newQuantity
                            };
                        }
                        return item;
                    })
                })),
            incrementQuantity: (index: number) =>
                set((state) => {
                    console.log('Store: Incrementing item at index:', index);
                    return {
                        items: state.items.map((item, i) => {
                            if (i === index) {
                                const currentQuantity = typeof item.quantity === 'number' ? item.quantity : 1;
                                console.log(`Store: Item ${index} quantity from ${currentQuantity} to ${currentQuantity + 1}`);
                                return {
                                    ...item,
                                    quantity: currentQuantity + 1
                                };
                            }
                            return item;
                        })
                    };
                }),
            decrementQuantity: (index: number) =>
                set((state) => {
                    console.log('Store: Decrementing item at index:', index);
                    return {
                        items: state.items.map((item, i) => {
                            if (i === index) {
                                const currentQuantity = typeof item.quantity === 'number' ? item.quantity : 1;
                                const newQuantity = Math.max(1, currentQuantity - 1);
                                console.log(`Store: Item ${index} quantity from ${currentQuantity} to ${newQuantity}`);
                                return {
                                    ...item,
                                    quantity: newQuantity
                                };
                            }
                            return item;
                        })
                    };
                }),
            updateCart: (quantities: Record<string, number>) =>
                set((state) => ({
                    items: state.items.map((item, index) => {
                        const itemKey = item.id || `item-${index}`;
                        if (quantities[itemKey] !== undefined) {
                            return {
                                ...item,
                                quantity: quantities[itemKey]
                            };
                        }
                        return item;
                    })
                })),
        }),
        {
            name: "cart-store",
            storage: createJSONStorage(() => localStorage),
        }
    )
);

export default useCartStore;