export type Product = {
  id: number;
  name: string;
  price: number;
};

export const products: Product[] = [
  { id: 1, name: "MacBook Air", price: 999.99 },
  { id: 2, name: "iPhone 16", price: 1200.0 },
  { id: 3, name: "AirPods Pro", price: 250.0 },
];
