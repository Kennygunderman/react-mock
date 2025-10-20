import type { Product } from "../types/Product.js";

const initialState: Product[] = [
    {
        id: 1,
        title: 'Acme Wonder Serum',
        description: 'The Acme Wonder Serum rejuvenates your skin and boosts glow instantly. Dermatologist tested and celebrity endorsed.',
        category: 'skincare',
        price: 29.99,
        discountPercentage: 15.00,
        rating: 4.85,
        stock: 120,
        tags: ['skincare', 'serum', 'anti-aging'],
        brand: 'Acme Beauty',
        sku: 'SKN-ACM-WS-001',
        weight: 8,
        dimensions: { width: 5.2, height: 13.6, depth: 4.8 },
        warrantyInformation: '30 day money back guarantee',
        shippingInformation: 'Ships next business day',
        availabilityStatus: 'In Stock',
        reviews: [
            {
                rating: 5,
                comment: 'Life-changing results! My skin has never looked better.',
                date: '2025-05-01T08:00:00.000Z',
                reviewerName: 'Taylor Swift',
                reviewerEmail: 'taylor@popmail.com'
            },
            {
                rating: 4,
                comment: 'Really good results but a bit pricey.',
                date: '2025-05-02T09:30:00.000Z',
                reviewerName: 'Alex Jordan',
                reviewerEmail: 'alex.jordan@email.com'
            }
        ],
        returnPolicy: 'Satisfaction guaranteed or your money back',
        minimumOrderQuantity: 1,
        meta: {
            createdAt: '2025-04-29T10:00:00.000Z',
            updatedAt: '2025-05-01T12:34:00.000Z',
            barcode: '1111222233334',
            qrCode: 'https://cdn.dummyjson.com/public/qr-code.png',
        },
        images: ['https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/1.webp'],
        thumbnail: 'https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp',
    }
];

export default initialState;
