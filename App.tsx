import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { Inventory } from './components/Inventory';
import { POS } from './components/POS';
import { InvoiceModal } from './components/InvoiceModal';
import { ViewState, Product, Invoice, CartItem } from './types';
import { INITIAL_PRODUCTS } from './constants';
import { History } from 'lucide-react';
import { formatCurrency } from './constants';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.DASHBOARD);
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [lastInvoice, setLastInvoice] = useState<Invoice | null>(null);

  // Inventory Handlers
  const handleAddProduct = (newProduct: Product) => {
    setProducts(prev => [...prev, newProduct]);
  };

  const handleUpdateProduct = (updatedProduct: Product) => {
    setProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
  };

  const handleDeleteProduct = (id: string) => {
    if (window.confirm('آیا از حذف این محصول مطمئن هستید؟')) {
      setProducts(prev => prev.filter(p => p.id !== id));
    }
  };

  // POS Handlers
  const handleCheckout = (cartItems: CartItem[]) => {
    const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const newInvoice: Invoice = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      items: cartItems,
      total: total
    };
    
    // Update stock
    const newProducts = [...products];
    cartItems.forEach(cartItem => {
      const productIndex = newProducts.findIndex(p => p.id === cartItem.id);
      if (productIndex !== -1) {
        newProducts[productIndex] = {
          ...newProducts[productIndex],
          stock: Math.max(0, newProducts[productIndex].stock - cartItem.quantity)
        };
      }
    });

    setProducts(newProducts);
    setInvoices(prev => [...prev, newInvoice]);
    setLastInvoice(newInvoice);
  };

  // Simple History View (Inline for brevity as it's simple)
  const HistoryView = () => (
    <div className="space-y-6 animate-fade-in">
      <h2 className="text-2xl font-bold text-gray-800">سوابق فروش</h2>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 text-gray-500 text-sm">
            <tr>
              <th className="px-6 py-4 text-right">شماره فاکتور</th>
              <th className="px-6 py-4 text-right">تاریخ</th>
              <th className="px-6 py-4 text-right">تعداد اقلام</th>
              <th className="px-6 py-4 text-right">مبلغ کل</th>
              <th className="px-6 py-4 text-center">عملیات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {invoices.length === 0 ? (
               <tr>
                 <td colSpan={5} className="p-8 text-center text-gray-400">هیچ فاکتوری یافت نشد</td>
               </tr>
            ) : (
              invoices.slice().reverse().map(inv => (
                <tr key={inv.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-mono text-sm text-gray-600">#{inv.id.slice(-6)}</td>
                  <td className="px-6 py-4 text-gray-800">{new Date(inv.date).toLocaleString('fa-IR')}</td>
                  <td className="px-6 py-4 text-gray-600">{inv.items.length} مورد</td>
                  <td className="px-6 py-4 font-bold text-emerald-600">{formatCurrency(inv.total)}</td>
                  <td className="px-6 py-4 text-center">
                    <button 
                      onClick={() => setLastInvoice(inv)}
                      className="text-blue-500 hover:underline text-sm"
                    >
                      مشاهده
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="flex bg-[#e0f7fa] min-h-screen">
      <Sidebar currentView={currentView} onChangeView={setCurrentView} />
      
      <main className="flex-1 mr-64 p-8 transition-all duration-300">
        <div className="max-w-7xl mx-auto">
          {currentView === ViewState.DASHBOARD && (
            <Dashboard invoices={invoices} products={products} />
          )}
          
          {currentView === ViewState.POS && (
            <POS products={products} onCheckout={handleCheckout} />
          )}
          
          {currentView === ViewState.INVENTORY && (
            <Inventory 
              products={products}
              onAddProduct={handleAddProduct}
              onUpdateProduct={handleUpdateProduct}
              onDeleteProduct={handleDeleteProduct}
            />
          )}

          {currentView === ViewState.HISTORY && <HistoryView />}
        </div>
      </main>

      {/* Global Invoice Modal */}
      <InvoiceModal 
        invoice={lastInvoice} 
        onClose={() => setLastInvoice(null)} 
      />
    </div>
  );
};

export default App;