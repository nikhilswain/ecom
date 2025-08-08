import type { AppState } from "../types";

export const initialState: AppState = {
  cart: [],
  currentPage: "dashboard",
  user: {
    name: "John Doe",
    email: "john@example.com",
    addresses: [
      {
        id: 1,
        type: "Home",
        street: "123 Main St",
        city: "New York",
        state: "NY",
        zip: "10001",
        isDefault: true,
      },
    ],
    orders: [
      {
        id: "ORD-001",
        orderDate: "2024-01-15T10:30:00Z",
        status: "delivered",
        subtotal: 389.98,
        tax: 39.0,
        shipping: 15.0,
        total: 443.98,
        shippingAddress: {
          id: 1,
          type: "Home",
          street: "123 Main St",
          city: "New York",
          state: "NY",
          zip: "10001",
          isDefault: true,
        },
        items: [
          {
            productId: 1,
            id: 1,
            name: "Premium Wireless Headphones",
            price: 299.99,
            image:
              "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
            quantity: 1,
            variantId: 1,
            variantName: "Black",
          },
          {
            productId: 4,
            id: 4,
            name: "Gaming Mouse Elite",
            price: 89.99,
            image:
              "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop",
            quantity: 1,
            variantId: 1,
            variantName: "RGB",
          },
        ],
      },
    ],
  },
  products: [
    {
      id: 1,
      name: "Premium Wireless Headphones",
      price: 299.99,
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
      variants: [
        { id: 1, name: "Black", stock: 15 },
        { id: 2, name: "White", stock: 8 },
        { id: 3, name: "Blue", stock: 0 },
      ],
      inStock: true,
      category: "Audio",
      rating: 4.8,
      reviewCount: 245,
    },
    {
      id: 2,
      name: "Smart Watch Series X",
      price: 399.99,
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
      variants: [
        { id: 1, name: "42mm", stock: 12 },
        { id: 2, name: "46mm", stock: 7 },
      ],
      inStock: true,
      category: "Wearables",
      rating: 4.6,
      reviewCount: 189,
    },
    {
      id: 3,
      name: "Bluetooth Speaker Pro",
      price: 149.99,
      image:
        "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop",
      variants: [
        { id: 1, name: "Black", stock: 0 },
        { id: 2, name: "Red", stock: 0 },
      ],
      inStock: false,
      category: "Audio",
      rating: 4.4,
      reviewCount: 156,
    },
    {
      id: 4,
      name: "Gaming Mouse Elite",
      price: 89.99,
      image:
        "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop",
      variants: [
        { id: 1, name: "RGB", stock: 20 },
        { id: 2, name: "White", stock: 15 },
      ],
      inStock: true,
      category: "Gaming",
      rating: 4.7,
      reviewCount: 312,
    },
    {
      id: 5,
      name: "USB-C Hub",
      price: 79.99,
      image:
        "https://unsplash.com/photos/black-and-silver-laptop-computer-on-brown-wooden-table-QirgO8svCBI?w=400&h=400&fit=crop",
      variants: [{ id: 1, name: "7-in-1", stock: 25 }],
      inStock: true,
      category: "Accessories",
      rating: 4.5,
      reviewCount: 98,
    },
    {
      id: 6,
      name: "Mechanical Keyboard",
      price: 179.99,
      image:
        "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400&h=400&fit=crop",
      variants: [
        { id: 1, name: "Cherry MX Blue", stock: 10 },
        { id: 2, name: "Cherry MX Red", stock: 8 },
      ],
      inStock: true,
      category: "Gaming",
      rating: 4.9,
      reviewCount: 287,
    },
    {
      id: 7,
      name: "Wireless Charging Pad",
      price: 49.99,
      image:
        "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=400&fit=crop",
      variants: [
        { id: 1, name: "Black", stock: 30 },
        { id: 2, name: "White", stock: 25 },
      ],
      inStock: true,
      category: "Accessories",
      rating: 4.3,
      reviewCount: 67,
    },
    {
      id: 8,
      name: "Webcam HD Pro",
      price: 129.99,
      image:
        "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&h=400&fit=crop",
      variants: [
        { id: 1, name: "1080p", stock: 18 },
        { id: 2, name: "4K", stock: 5 },
      ],
      inStock: true,
      category: "Accessories",
      rating: 4.6,
      reviewCount: 143,
    },
    {
      id: 9,
      name: "Portable SSD Drive",
      price: 199.99,
      image:
        "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400&h=400&fit=crop",
      variants: [
        { id: 1, name: "500GB", stock: 12 },
        { id: 2, name: "1TB", stock: 8 },
        { id: 3, name: "2TB", stock: 3 },
      ],
      inStock: true,
      category: "Storage",
      rating: 4.8,
      reviewCount: 201,
    },
    {
      id: 10,
      name: "Monitor Stand Adjustable",
      price: 69.99,
      image:
        "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop",
      variants: [
        { id: 1, name: "Single Monitor", stock: 22 },
        { id: 2, name: "Dual Monitor", stock: 14 },
      ],
      inStock: true,
      category: "Accessories",
      rating: 4.4,
      reviewCount: 89,
    },
    {
      id: 11,
      name: "Bluetooth Earbuds Pro",
      price: 159.99,
      image:
        "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400&h=400&fit=crop",
      variants: [
        { id: 1, name: "Black", stock: 45 },
        { id: 2, name: "White", stock: 38 },
        { id: 3, name: "Silver", stock: 22 },
      ],
      inStock: true,
      category: "Audio",
      rating: 4.7,
      reviewCount: 356,
    },
    {
      id: 12,
      name: "Gaming Headset RGB",
      price: 119.99,
      image:
        "https://images.unsplash.com/photo-1599669454699-248893623440?w=400&h=400&fit=crop",
      variants: [
        { id: 1, name: "Black/Red", stock: 16 },
        { id: 2, name: "Black/Blue", stock: 11 },
      ],
      inStock: true,
      category: "Gaming",
      rating: 4.5,
      reviewCount: 278,
    },
  ],
};
