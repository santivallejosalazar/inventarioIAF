import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { AppState } from '../types';

export const useStore = create<AppState>()(
    persist(
        (set) => ({
            assets: [],
            employees: [],
            addAsset: (asset) =>
                set((state) => ({
                    assets: [...state.assets, { ...asset, id: crypto.randomUUID() }],
                })),
            updateAsset: (id, updatedAsset) =>
                set((state) => ({
                    assets: state.assets.map((a) => (a.id === id ? { ...a, ...updatedAsset } : a)),
                })),
            deleteAsset: (id) =>
                set((state) => ({
                    assets: state.assets.filter((a) => a.id !== id),
                })),
            assignAsset: (assetId, employeeId) =>
                set((state) => ({
                    assets: state.assets.map((a) =>
                        a.id === assetId ? { ...a, assignedTo: employeeId } : a
                    ),
                })),
            addEmployee: (employee) =>
                set((state) => ({
                    employees: [...state.employees, { ...employee, id: crypto.randomUUID() }],
                })),
            deleteEmployee: (id) =>
                set((state) => ({
                    employees: state.employees.filter((e) => e.id !== id),
                    assets: state.assets.map((a) =>
                        a.assignedTo === id ? { ...a, assignedTo: undefined } : a
                    ),
                })),
        }),
        {
            name: 'asset-manager-storage', // name of the item in the storage (must be unique)
            storage: createJSONStorage(() => localStorage), // (optional) by default, 'localStorage' is used
        }
    )
);
