import { Product } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'شیر کم چرب کاله',
    price: 35000,
    category: 'لبنیات',
    stock: 50,
    image: 'https://picsum.photos/200/200?random=1'
  },
  {
    id: '2',
    name: 'پنیر سفید ایرانی',
    price: 45000,
    category: 'لبنیات',
    stock: 30,
    image: 'https://picsum.photos/200/200?random=2'
  },
  {
    id: '3',
    name: 'چیپس نمکی بزرگ',
    price: 25000,
    category: 'تنقلات',
    stock: 100,
    image: 'https://picsum.photos/200/200?random=3'
  },
  {
    id: '4',
    name: 'نوشابه کوکاکولا 1.5 لیتر',
    price: 32000,
    category: 'نوشیدنی',
    stock: 60,
    image: 'https://picsum.photos/200/200?random=4'
  },
  {
    id: '5',
    name: 'تخم مرغ بسته 9 عددی',
    price: 55000,
    category: 'پروتئین',
    stock: 20,
    image: 'https://picsum.photos/200/200?random=5'
  },
  {
    id: '6',
    name: 'ماکارونی رشته‌ای 700 گرم',
    price: 28000,
    category: 'خواربار',
    stock: 45,
    image: 'https://picsum.photos/200/200?random=6'
  }
];

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('fa-IR').format(amount) + ' تومان';
};