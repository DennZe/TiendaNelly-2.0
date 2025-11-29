import React, { useState, useEffect } from 'react';
import { LayoutDashboard, Package, ShoppingCart, BarChart3, Menu, Plus } from 'lucide-react';
import { getData, saveData } from './services/storage';
import Dashboard from './components/Dashboard';
import Inventory from './components/Inventory';
import Sales from './components/Sales';
import Reports from './components/Reports';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [data, setData] = useState(getData());

  // Sync with local storage whenever data changes
  useEffect(() => {
    saveData(data);
  }, [data]);

  const updateProduct = (product) => {
    const newProducts = data.products.map(p => p.id === product.id ? product : p);
    setData({ ...data, products: newProducts });
  };

  const addProduct = (product) => {
    setData({ ...data, products: [...data.products, product] });
  };

  const deleteProduct = (id) => {
    setData({ ...data, products: data.products.filter(p => p.id !== id) });
  };

  const addSale = (sale) => {
    // Deduct stock
    const newProducts = data.products.map(p => {
      const item = sale.items.find(i => i.productId === p.id);
      if (item) {
        return { ...p, stock: p.stock - item.qty };
      }
      return p;
    });

    setData({
      ...data,
      products: newProducts,
      sales: [sale, ...data.sales]
    });
  };

  const addStock = (productId, qty) => {
    const newProducts = data.products.map(p => {
      if (p.id === productId) {
        return { ...p, stock: Number(p.stock) + Number(qty) };
      }
      return p;
    });
    setData({ ...data, products: newProducts });
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard data={data} />;
      case 'inventory':
        return <Inventory
          products={data.products}
          onUpdate={updateProduct}
          onAdd={addProduct}
          onDelete={deleteProduct}
          onAddStock={addStock}
        />;
      case 'sales':
        return <Sales products={data.products} onSale={addSale} />;
      case 'reports':
        return <Reports data={data} />;
      default:
        return <Dashboard data={data} />;
    }
  };

  return (
    <div className="app">
      <nav className="nav-bar">
        <div className="nav-brand">
          <Menu size={24} className="hide-mobile" />
          <span>Tienda Nelly</span>
        </div>
        <div className="nav-menu">
          <button
            className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <LayoutDashboard size={24} />
            <span>Inicio</span>
          </button>
          <button
            className={`nav-item ${activeTab === 'inventory' ? 'active' : ''}`}
            onClick={() => setActiveTab('inventory')}
          >
            <Package size={24} />
            <span>Inventario</span>
          </button>
          <button
            className={`nav-item ${activeTab === 'sales' ? 'active' : ''}`}
            onClick={() => setActiveTab('sales')}
          >
            <ShoppingCart size={24} />
            <span>Venta</span>
          </button>
          <button
            className={`nav-item ${activeTab === 'reports' ? 'active' : ''}`}
            onClick={() => setActiveTab('reports')}
          >
            <BarChart3 size={24} />
            <span>Reportes</span>
          </button>
        </div>
      </nav>

      <main className="container">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;
