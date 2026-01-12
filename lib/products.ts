import { Product } from "@/components/shared/ProductCard";

export const PRODUCTS: Product[] = [
    {
        id: "1",
        name: "Fresh Tomato",
        category: "Vegetable",
        price: 19.00,
        image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=800&q=80",
        isFresh: true,
        description: "Locally grown, vine-ripened tomatoes bursting with flavor. Perfect for salads, sauces, or slicing onto sandwiches."
    },
    {
        id: "2",
        name: "Fresh Apple",
        category: "Fruit",
        price: 15.00,
        image: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?auto=format&fit=crop&w=800&q=80",
        isFresh: true,
        description: "Crisp and juicy organic apples. A perfect healthy snack packed with vitamins and fiber."
    },
    {
        id: "3",
        name: "Fresh Broccoli",
        category: "Vegetable",
        price: 12.00,
        image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?auto=format&fit=crop&w=800&q=80",
        description: "Nutrient-rich broccoli florets, harvested at peak freshness. Great for steaming, roasting, or stir-fries."
    },
    {
        id: "4",
        name: "Fresh Orange",
        category: "Fruit",
        price: 18.00,
        image: "https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&w=800&q=80",
        description: "Sweet and tangy citrus oranges. Full of Vitamin C and perfect for juicing or eating raw."
    },
    {
        id: "5",
        name: "Fresh Potato",
        category: "Vegetable",
        price: 10.00,
        // Using the ID found: 0qRTaV6eFBs
        image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=800&q=80",
        description: "Versatile organic potatoes. Ideal for mashing, baking, or roasting into crispy wedges."
    },
    {
        id: "6",
        name: "Red Onion",
        category: "Vegetable",
        price: 14.00,
        // Using the ID found: U4YdDVliDlA
        image: "https://images.unsplash.com/photo-1620574387735-3624d75b2dbc?auto=format&fit=crop&w=800&q=80",
        description: "Flavorful red onions with a mild kick. Essential for adding depth to salads, salsas, and cooked dishes."
    },
    {
        id: "7",
        name: "Fresh Meat",
        category: "Fresh",
        price: 30.00,
        // Using the ID found: gfEdWC4cj1A
        image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=800&q=80",
        description: "Premium cut fresh meat, ethically sourced. Tender, juicy, and perfect for your next barbecue or roast."
    },
    {
        id: "8",
        name: "Fresh Fish",
        category: "Fresh",
        price: 25.00,
        // Using the ID found: jX229RhM-T0
        image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80",
        description: "Wild-caught fresh fish. Rich in Omega-3s and delicious when grilled, baked, or pan-seared."
    },
];

export const CATEGORIES = ["All", "Vegetable", "Fruit", "Fresh"];
