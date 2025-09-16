export type Product = {
  id: string;
  nome: string;
  preco: number;
  imagemUrl: string;
  avaliacao: number;
};

export const products: Product[] = [
  {
    id: "p-101",
    nome: "Fone Bluetooth X1",
    preco: 199.9,
    imagemUrl:
      "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?q=80&w=1200&auto=format&fit=crop",
    avaliacao: 4.5,
  },
  {
    id: "p-102",
    nome: "Teclado Mecânico Pro",
    preco: 459.0,
    imagemUrl:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1200&auto=format&fit=crop",
    avaliacao: 4.8,
  },
  {
    id: "p-103",
    nome: "Mouse Gamer RGB",
    preco: 149.5,
    imagemUrl:
      "https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=1200&auto=format&fit=crop",
    avaliacao: 4.2,
  },
  {
    id: "p-104",
    nome: "Webcam Full HD",
    preco: 229.9,
    imagemUrl:
      "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?q=80&w=1200&auto=format&fit=crop",
    avaliacao: 4.1,
  },
  {
    id: "p-105",
    nome: 'Monitor 4K 27"',
    preco: 1899.0,
    imagemUrl:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1200&auto=format&fit=crop",
    avaliacao: 4.6,
  },
  {
    id: "p-106",
    nome: "Cadeira Ergonômica Pro",
    preco: 1299.9,
    imagemUrl:
      "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?q=80&w=1200&auto=format&fit=crop",
    avaliacao: 4.7,
  },
];
