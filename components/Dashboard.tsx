import React from 'react';
import { TrendingUp, Users, ShoppingBag, DollarSign } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Invoice, Product } from '../types';
import { formatCurrency } from '../constants';

interface DashboardProps {
  invoices: Invoice[];
  products: Product[];
}

export const Dashboard: React.FC<DashboardProps> = ({ invoices, products }) => {
  const totalSales = invoices.reduce((sum, inv) => sum + inv.total, 0);
  const totalOrders = invoices.length;
  const lowStockItems = products.filter(p => p.stock < 15).length;
  
  // Prepare chart data (Sales by day - simplistic mock logic for demo)
  const chartData = invoices.length > 0 ? invoices.slice(-7).map((inv, idx) => ({
    name: `فاکتور ${idx + 1}`,
    amount: inv.total
  })) : [
    { name: 'شنبه', amount: 1200000 },
    { name: 'یکشنبه', amount: 1850000 },
    { name: 'دوشنبه', amount: 950000 },
    { name: 'سه‌شنبه', amount: 2100000 },
    { name: 'چهارشنبه', amount: 1600000 },
  ];

  const StatCard = ({ title, value, icon: Icon, color, subText }: any) => (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
      <div>
        <p className="text-gray-500 text-sm mb-1">{title}</p>
        <h3 className="text-2xl font-bold text-gray-800">{value}</h3>
        {subText && <p className="text-xs text-emerald-500 mt-1">{subText}</p>}
      </div>
      <div className={`p-4 rounded-xl ${color}`}>
        <Icon size={24} className="text-white" />
      </div>
    </div>
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <header className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800">داشبورد مدیریت</h2>
        <p className="text-gray-500">خلاصه وضعیت فروشگاه امروز</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="فروش کل" 
          value={formatCurrency(totalSales)} 
          icon={DollarSign} 
          color="bg-blue-500"
          subText="+12% نسبت به دیروز"
        />
        <StatCard 
          title="تعداد سفارشات" 
          value={totalOrders} 
          icon={ShoppingBag} 
          color="bg-purple-500"
        />
        <StatCard 
          title="کالاهای کم‌موجودی" 
          value={lowStockItems} 
          icon={TrendingUp} 
          color="bg-orange-500"
          subText="نیاز به سفارش مجدد"
        />
        <StatCard 
          title="مشتریان امروز" 
          value={totalOrders > 0 ? totalOrders + 5 : 0} 
          icon={Users} 
          color="bg-emerald-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-[400px]">
          <h3 className="font-bold text-gray-800 mb-6">نمودار فروش اخیر</h3>
          <ResponsiveContainer width="100%" height="85%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip 
                formatter={(value: number) => formatCurrency(value)}
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
              />
              <Bar dataKey="amount" fill="#10b981" radius={[4, 4, 0, 0]} barSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-800 mb-4">فعالیت‌های اخیر</h3>
          <div className="space-y-4">
            {invoices.slice().reverse().slice(0, 5).map((inv) => (
              <div key={inv.id} className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-xl transition-colors">
                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-500 font-bold text-xs">
                  INV
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-800">فاکتور #{inv.id.slice(-4)}</p>
                  <p className="text-xs text-gray-500">{new Date(inv.date).toLocaleTimeString('fa-IR')}</p>
                </div>
                <div className="text-sm font-bold text-emerald-600">
                  {formatCurrency(inv.total)}
                </div>
              </div>
            ))}
            {invoices.length === 0 && (
              <p className="text-center text-gray-400 py-8">هنوز فروشی ثبت نشده است</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};