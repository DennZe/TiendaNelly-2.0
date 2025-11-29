import React, { useState } from 'react';
import { Search, Plus, Edit2, Trash2, PackagePlus } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

const CATEGORIES = ["Alimentos", "Bebidas", "Limpieza", "Snacks", "Aseo Personal", "Dulces", "Otros"];

function Inventory({ products, onUpdate, onAdd, onDelete, onAddStock }) {
    const [searchTerm, setSearchTerm] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('Todos');
    const [isEditing, setIsEditing] = useState(false);
    const [isAddingStock, setIsAddingStock] = useState(false);
    const [currentProduct, setCurrentProduct] = useState(null);

    // Form State
    const [formData, setFormData] = useState({
        code: '', name: '', category: 'Alimentos', stock: 0, buyPrice: 0, sellPrice: 0, supplier: '', expiry: ''
    });

    const filteredProducts = products.filter(p => {
        const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.code.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = categoryFilter === 'Todos' || p.category === categoryFilter;
        return matchesSearch && matchesCategory;
    });

    const handleEdit = (product) => {
        setCurrentProduct(product);
        setFormData(product);
        setIsEditing(true);
        setIsAddingStock(false);
    };

    const handleAdd = () => {
        setCurrentProduct(null);
        setFormData({
            code: 'PROD-' + Math.floor(Math.random() * 10000), // Simple auto-gen
            name: '', category: 'Alimentos', stock: 0, buyPrice: 0, sellPrice: 0, supplier: '', expiry: ''
        });
        setIsEditing(true);
        setIsAddingStock(false);
    };

    const handleAddStockClick = (product) => {
        setCurrentProduct(product);
        setFormData({ ...product, stockToAdd: 0 }); // reuse form data structure partially
        setIsAddingStock(true);
        setIsEditing(false);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isAddingStock) {
            onAddStock(currentProduct.id, formData.stockToAdd);
        } else {
            if (currentProduct) {
                onUpdate({ ...formData, id: currentProduct.id });
            } else {
                onAdd({ ...formData, id: uuidv4() });
            }
        }
        setIsEditing(false);
        setIsAddingStock(false);
    };

    const handleDelete = (id) => {
        if (window.confirm('¿Estás seguro de eliminar este producto?')) {
            onDelete(id);
        }
    };

    if (isEditing || isAddingStock) {
        return (
            <div className="card">
                <div className="header">
                    <h2>{isAddingStock ? '📦 Agregar Stock' : (currentProduct ? '✏️ Editar Producto' : '✨ Nuevo Producto')}</h2>
                    <button className="btn" onClick={() => { setIsEditing(false); setIsAddingStock(false); }}>Cancelar</button>
                </div>
                <form onSubmit={handleSubmit} className="grid">
                    {isAddingStock ? (
                        <div className="input-group">
                            <label>Producto: {currentProduct.name}</label>
                            <label>Stock Actual: {currentProduct.stock}</label>
                            <label>Cantidad a Ingresar</label>
                            <input
                                className="input-control"
                                type="number"
                                required
                                min="1"
                                value={formData.stockToAdd}
                                onChange={e => setFormData({ ...formData, stockToAdd: e.target.value })}
                            />
                        </div>
                    ) : (
                        <>
                            <div className="grid grid-2">
                                <div className="input-group">
                                    <label>Código</label>
                                    <input className="input-control" value={formData.code} onChange={e => setFormData({ ...formData, code: e.target.value })} required />
                                </div>
                                <div className="input-group">
                                    <label>Nombre</label>
                                    <input className="input-control" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required />
                                </div>
                            </div>

                            <div className="grid grid-2">
                                <div className="input-group">
                                    <label>Categoría</label>
                                    <select className="input-control" value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })}>
                                        {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                                    </select>
                                </div>
                                <div className="input-group">
                                    <label>Stock Inicial</label>
                                    <input className="input-control" type="number" value={formData.stock} onChange={e => setFormData({ ...formData, stock: e.target.value })} required />
                                </div>
                            </div>

                            <div className="grid grid-2">
                                <div className="input-group">
                                    <label>Precio Compra (S/)</label>
                                    <input className="input-control" type="number" step="0.01" value={formData.buyPrice} onChange={e => setFormData({ ...formData, buyPrice: e.target.value })} required />
                                </div>
                                <div className="input-group">
                                    <label>Precio Venta (S/)</label>
                                    <input className="input-control" type="number" step="0.01" value={formData.sellPrice} onChange={e => setFormData({ ...formData, sellPrice: e.target.value })} required />
                                </div>
                            </div>

                            <div className="grid grid-2">
                                <div className="input-group">
                                    <label>Proveedor</label>
                                    <input className="input-control" value={formData.supplier} onChange={e => setFormData({ ...formData, supplier: e.target.value })} />
                                </div>
                                <div className="input-group">
                                    <label>Fecha Vencimiento (Opcional)</label>
                                    <input className="input-control" type="date" value={formData.expiry} onChange={e => setFormData({ ...formData, expiry: e.target.value })} />
                                </div>
                            </div>
                        </>
                    )}

                    <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                        Guardar
                    </button>
                </form>
            </div>
        );
    }

    return (
        <div className="grid">
            <div className="header">
                <h1>Inventario</h1>
                <button className="btn btn-primary" onClick={handleAdd}>
                    <Plus size={20} /> Nuevo
                </button>
            </div>

            <div className="card">
                <div className="grid grid-2" style={{ marginBottom: '1rem' }}>
                    <div className="input-group">
                        <input
                            className="input-control"
                            placeholder="🔍 Buscar producto..."
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="input-group">
                        <select
                            className="input-control"
                            value={categoryFilter}
                            onChange={e => setCategoryFilter(e.target.value)}
                        >
                            <option value="Todos">Todas las Categorías</option>
                            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                    </div>
                </div>

                <div className="grid">
                    {filteredProducts.map(p => (
                        <div key={p.id} style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            borderBottom: '1px solid var(--color-border)',
                            padding: '1rem 0'
                        }}>
                            <div>
                                <div style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{p.name}</div>
                                <div className="text-muted" style={{ fontSize: '0.9rem' }}>
                                    {p.category} | Stock: <span style={{ color: p.stock < 5 ? 'var(--color-danger)' : 'inherit', fontWeight: 'bold' }}>{p.stock}</span>
                                </div>
                                <div style={{ fontSize: '0.9rem', color: 'var(--color-primary)' }}>
                                    Venta: S/ {Number(p.sellPrice).toFixed(2)}
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <button className="btn btn-secondary btn-icon" onClick={() => handleAddStockClick(p)} title="Agregar Stock">
                                    <PackagePlus size={18} />
                                </button>
                                <button className="btn btn-secondary btn-icon" onClick={() => handleEdit(p)} title="Editar">
                                    <Edit2 size={18} />
                                </button>
                                <button className="btn btn-danger btn-icon" onClick={() => handleDelete(p.id)} title="Eliminar">
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>
                    ))}
                    {filteredProducts.length === 0 && (
                        <div className="empty-state">No se encontraron productos.</div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Inventory;
