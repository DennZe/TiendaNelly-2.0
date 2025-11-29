import React from 'react';
import { FileText } from 'lucide-react';

function Reports({ data }) {
    const { sales } = data;

    // Group by date
    const salesByDate = sales.reduce((acc, sale) => {
        const date = new Date(sale.date).toLocaleDateString();
        if (!acc[date]) acc[date] = [];
        acc[date].push(sale);
        return acc;
    }, {});

    return (
        <div className="grid">
            <div className="header">
                <h1>Reporte de Ventas</h1>
            </div>

            {sales.length === 0 ? (
                <div className="empty-state">No hay ventas registradas aún.</div>
            ) : (
                Object.keys(salesByDate).map(date => (
                    <div key={date} className="card">
                        <div className="header" style={{ marginBottom: '0.5rem' }}>
                            <h3>{date}</h3>
                            <span className="badge badge-warning">
                                Total: S/ {salesByDate[date].reduce((acc, s) => acc + s.total, 0).toFixed(2)}
                            </span>
                        </div>
                        <div className="grid">
                            {salesByDate[date].map(sale => (
                                <div key={sale.id} style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    borderBottom: '1px solid var(--color-border)',
                                    padding: '0.5rem 0',
                                    fontSize: '0.9rem'
                                }}>
                                    <div>
                                        <div style={{ fontWeight: '500' }}>
                                            {new Date(sale.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </div>
                                        <div className="text-muted">
                                            {sale.items.map(i => `${i.qty} x ${i.name}`).join(', ')}
                                        </div>
                                    </div>
                                    <div style={{ fontWeight: 'bold' }}>
                                        S/ {sale.total.toFixed(2)}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))
            )}
        </div>
    );
}

export default Reports;
