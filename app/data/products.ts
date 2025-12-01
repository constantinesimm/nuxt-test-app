import type { IProduct } from '~/types';

export const mockProducts: IProduct[] = [
    {
        id: 1,
        title: 'Apple MacBook Pro 14"',
        price: 1999,
        image: 'https://placehold.co/400x400/png?text=MacBook',
        inStock: true,
        tags: ['Electronics', 'Laptops']
    },
    {
        id: 2,
        title: 'Mechanical Keyboard Keychron',
        price: 120,
        image: 'https://placehold.co/400x400/png?text=Keyboard',
        inStock: false,
        tags: ['Accessories', 'Peripherals']
    },
    {
        id: 3,
        title: 'Nike Air Force 1',
        price: 110,
        image: 'https://placehold.co/400x400/png?text=Sneakers',
        inStock: true,
        tags: ['Fashion', 'Shoes']
    },
    {
        id: 4,
        title: 'Sony WH-1000XM5',
        price: 348,
        image: 'https://placehold.co/400x400/png?text=Headphones',
        inStock: true,
        tags: ['Electronics', 'Audio']
    }
];