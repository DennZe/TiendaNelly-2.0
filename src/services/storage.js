import { v4 as uuidv4 } from 'uuid';

const STORAGE_KEY = 'tienda_nelly_data';

const INITIAL_DATA = {
    products: [
        {
            id: '1',
            code: 'PROD-001',
            name: 'Arroz Costeño 1kg',
            category: 'Alimentos',
            stock: 45,
            buyPrice: 3.50,
            sellPrice: 4.80,
            supplier: 'Distribuidora Central',
            expiry: '2025-06-30'
        },
        {
            id: '2',
            code: 'PROD-002',
            name: 'Coca Cola 1.5L',
            category: 'Bebidas',
            stock: 12,
            buyPrice: 4.00,
            sellPrice: 6.50,
            supplier: 'Coca Cola Company',
            expiry: '2024-12-15'
        },
        {
            id: '3',
            code: 'PROD-003',
            name: 'Detergente Ace 500g',
            category: 'Limpieza',
            stock: 4,
            buyPrice: 2.80,
            sellPrice: 3.90,
            supplier: 'P&G',
            expiry: ''
        },
        {
            id: '4',
            code: 'PROD-004',
            name: 'Galletas Oreo',
            category: 'Snacks',
            stock: 100,
            buyPrice: 0.80,
            sellPrice: 1.50,
            supplier: 'Mondelez',
            expiry: '2025-01-20'
        }
    ],
    sales: [],
    movements: [] // For stock history
};

export const getData = () => {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_DATA));
        return INITIAL_DATA;
    }
    return JSON.parse(data);
};

export const saveData = (data) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

export const resetData = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_DATA));
    return INITIAL_DATA;
};
