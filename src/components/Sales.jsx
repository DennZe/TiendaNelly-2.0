import React, { useState } from 'react';
import { ShoppingCart, Trash2, Plus, Minus, CheckCircle } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

function Sales({ products, onSale }) {
    const [cart, setCart] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [successMsg, setSuccessMsg] = useState('');

    const addToCart = (product) => {
        if (product.stock <= 0) {
            alert('¡Producto agotado!');
            return;
        }

        const existingItem = cart.find(item => item.productId === product.id);
        if (existingItem) {
            if (existingItem.qty >= product.stock) {
                alert('No hay suficiente stock.');
                return;
            }
            setCart(cart.map(item =>
                item.productId === product.id
                    ? { ...item, qty: item.qty + 1, subtotal: (item.qty + 1) * item.price }
                    : item
            ));
        } else {
            setCart([...cart, {
                productId: product.id,
                name: product.name,
                price: Number(product.sellPrice),
                qty: 1,
                subtotal: Number(product.sellPrice)
            }]);
        }
        setSearchTerm(''); // Clear search after adding
    };

    const removeFromCart = (productId) => {
        setCart(cart.filter(item => item.productId !== productId));
    };

    const updateQty = (productId, delta) => {
        setCart(cart.map(item => {
            if (item.productId === productId) {
                const product = products.find(p => p.id === productId);
                const newQty = item.qty + delta;
                if (newQty < 1) return item;
                if (newQty > product.stock) {
                    alert('Stock insuficiente');
                    return item;
                }
                return { ...item, qty: newQty, subtotal: newQty * item.price };
            }
            return item;
        }));
    };

    const total = cart.reduce((acc, item) => acc + item.subtotal, 0);

    const handleCheckout = () => {
        if (cart.length === 0) return;

        const sale = {
            id: uuidv4(),
            date: new Date().toISOString(),
            items: cart,
            total: total
        };

        onSale(sale);
        setCart([]);
        setSuccessMsg('¡Venta registrada con éxito!');
        setTimeout(() => setSuccessMsg(''), 3000);
    };

    const filteredProducts = products.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.code.toLowerCase().includes(searchTerm.toLowerCase())
    ).slice(0, 5); // Limit to 5 suggestions

    return (
        <div className="grid grid-2">
            {/* Product Selection */}
            <div className="card">
                <div className="header">
                    <h2>Seleccionar Productos</h2>
                </div>
                <div className="input-group">
                    <input
                        className="input-control"
                        placeholder="🔍 Buscar por nombre o código..."
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                        autoFocus
                    />
                </div>

                <div className="grid">
                    {searchTerm && filteredProducts.map(p => (
                        <button
                            key={p.id}
                            className="btn"
                            style={{ justifyContent: 'space-between', border: '1px solid var(--color-border)', width: '100%' }}
                            onClick={() => addToCart(p)}
                        >
                            <div style={{ textAlign: 'left' }}>
                                <div>{p.name}</div>
                                <div className="text-muted" style={{ fontSize: '0.8rem' }}>Stock: {p.stock}</div>
                            </div>
                            <div style={{ color: 'var(--color-primary)', fontWeight: 'bold' }}>
                                S/ {Number(p.sellPrice).toFixed(2)}
                            </div>
                        </button>
                    ))}
                    {searchTerm && filteredProducts.length === 0 && (
                        <div className="text-muted" style={{ textAlign: 'center' }}>No encontrado</div>
                    )}
                </div>
            </div>

            {/* Cart */}
            <div className="card" style={{ display: 'flex', flexDirection: 'column', height: 'fit-content' }}>
                <div className="header">
                    <h2>🛒 Carrito de Venta</h2>
                    {successMsg && <span style={{ color: 'var(--color-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><CheckCircle size={16} /> {successMsg}</span>}
                </div>

                <div style={{ flex: 1, minHeight: '200px' }}>
                    {cart.length === 0 ? (
                        <div className="empty-state">Carrito vacío</div>
                    ) : (
                        <div className="grid">
                            {cart.map(item => (
                                <div key={item.productId} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--color-border)', padding: '0.5rem 0' }}>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ fontWeight: '500' }}>{item.name}</div>
                                        <div className="text-muted" style={{ fontSize: '0.9rem' }}>S/ {item.price.toFixed(2)} x {item.qty}</div>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <button className="btn btn-icon" style={{ background: '#F1F5F9' }} onClick={() => updateQty(item.productId, -1)}><Minus size={14} /></button>
                                        <span>{item.qty}</span>
                                        <button className="btn btn-icon" style={{ background: '#F1F5F9' }} onClick={() => updateQty(item.productId, 1)}><Plus size={14} /></button>
                                        <div style={{ fontWeight: 'bold', minWidth: '60px', textAlign: 'right' }}>
                                            S/ {item.subtotal.toFixed(2)}
                                        </div>
                                        <button className="btn btn-danger btn-icon" onClick={() => removeFromCart(item.productId)}><Trash2 size={14} /></button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div style={{ marginTop: '1rem', borderTop: '2px dashed var(--color-border)', paddingTop: '1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem' }}>
                        <span>Total</span>
                        <span>S/ {total.toFixed(2)}</span>
                    </div>
                    <button
                        className="btn btn-primary"
                        style={{ width: '100%', padding: '1rem', fontSize: '1.2rem' }}
                        disabled={cart.length === 0}
                        onClick={handleCheckout}
                    >
                        Cobrar
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Sales;
