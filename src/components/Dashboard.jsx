import React from 'react';
import { AlertTriangle, DollarSign, Package, TrendingUp } from 'lucide-react';

function Dashboard({ data }) {
    const { products, sales } = data;

    // Low stock
    const lowStockProducts = products.filter(p => p.stock < 5);

    // Expiring soon (30 days)
    const today = new Date();
    const thirtyDaysFromNow = new Date();
    thirtyDaysFromNow.setDate(today.getDate() + 30);

    const expiringProducts = products.filter(p => {
        if (!p.expiry) return false;
        const expiryDate = new Date(p.expiry);
        return expiryDate >= today && expiryDate <= thirtyDaysFromNow;
    });

    // Total inventory value (Cost)
    const totalValue = products.reduce((acc, p) => acc + (p.stock * p.buyPrice), 0);

    // Sales today
    const salesToday = sales.filter(s => {
        const saleDate = new Date(s.date);
        return saleDate.toDateString() === today.toDateString();
    });
    const totalSalesToday = salesToday.reduce((acc, s) => acc + s.total, 0);

    return (
        <div className="grid">
            <div className="header">
                <h1>Panel Principal</h1>
                <span className="badge badge-warning">{new Date().toLocaleDateString()}</span>
            </div>

            <div className="grid grid-2">
                <div className="card">
                    <div className="header">
                        <h3>Ventas de Hoy</h3>
                        <TrendingUp className="text-primary" />
                    </div>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--color-primary)' }}>
                        S/ {totalSalesToday.toFixed(2)}
                    </div>
                    <p className="text-muted">{salesToday.length} ventas registradas</p>
                </div>

                <div className="card">
                    <div className="header">
                        <h3>Valor del Inventario</h3>
                        <DollarSign className="text-secondary" />
                    </div>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--color-secondary)' }}>
                        S/ {totalValue.toFixed(2)}
                    </div>
                    <p className="text-muted">{products.length} productos totales</p>
                </div>
            </div>

            {lowStockProducts.length > 0 && (
                <div className="card">
                    <div className="header">
                        <h3 style={{ color: 'var(--color-danger)' }}>⚠️ Stock Bajo ({lowStockProducts.length})</h3>
                    </div>
                    <div className="grid">
                        {lowStockProducts.map(p => (
                            <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--color-border)', padding: '0.5rem 0' }}>
                                <span>{p.name}</span>
                                <span className="badge badge-danger">{p.stock} un.</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {expiringProducts.length > 0 && (
                <div className="card">
                    <div className="header">
                        <h3 style={{ color: 'var(--color-warning)' }}>📅 Próximos a Vencer ({expiringProducts.length})</h3>
                    </div>
                    <div className="grid">
                        {expiringProducts.map(p => (
                            <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--color-border)', padding: '0.5rem 0' }}>
                                <span>{p.name}</span>
                                <span className="badge badge-warning">{p.expiry}</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <div className="card">
                <div className="header">
                    <h3>💾 Copia de Seguridad</h3>
                </div>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    <button className="btn btn-secondary" onClick={() => {
                        const dataStr = JSON.stringify(data);
                        const blob = new Blob([dataStr], { type: 'application/json' });
                        const url = URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = `tienda_nelly_backup_${new Date().toISOString().split('T')[0]}.json`;
                        a.click();
                    }}>
                        Descargar Datos
                    </button>
                    <label className="btn btn-secondary" style={{ cursor: 'pointer' }}>
                        Restaurar Datos
                        <input type="file" style={{ display: 'none' }} accept=".json" onChange={(e) => {
                            const file = e.target.files[0];
                            if (!file) return;
                            const reader = new FileReader();
                            reader.onload = (event) => {
                                try {
                                    const json = JSON.parse(event.target.result);
                                    if (json.products && json.sales) {
                                        if (window.confirm('Esto reemplazará todos los datos actuales. ¿Estás seguro?')) {
                                            localStorage.setItem('tienda_nelly_data', JSON.stringify(json));
                                            window.location.reload();
                                        }
                                    } else {
                                        alert('Archivo inválido');
                                    }
                                } catch (err) {
                                    alert('Error al leer el archivo');
                                }
                            };
                            reader.readAsText(file);
                        }} />
                    </label>
                </div>
                <p className="text-muted" style={{ marginTop: '0.5rem', fontSize: '0.9rem' }}>
                    Descarga tus datos para guardarlos o pasarlos a otro dispositivo.
                </p>
            </div>
        </div>
    );
}

export default Dashboard;
