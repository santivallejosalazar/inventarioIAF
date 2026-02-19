export interface Asset {
    id: string;
    name: string;
    sku: string;
    acquisitionDate: string; // ISO date string
    purchaseValue: number;
    usefulLifeMonths: number;
    residualValue: number;
    assignedTo?: string; // ID of the employee
}

export interface Employee {
    id: string;
    name: string;
    role: string;
    department: string;
}

export interface AppState {
    assets: Asset[];
    employees: Employee[];
    addAsset: (asset: Omit<Asset, 'id'>) => void;
    updateAsset: (id: string, asset: Partial<Asset>) => void;
    deleteAsset: (id: string) => void;
    assignAsset: (assetId: string, employeeId: string | undefined) => void;
    addEmployee: (employee: Omit<Employee, 'id'>) => void;
    deleteEmployee: (id: string) => void;
}
