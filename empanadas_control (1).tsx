import React, { useState } from 'react';
import { Plus, Trash2, DollarSign, TrendingUp, ShoppingCart, CreditCard, Download } from 'lucide-react';

export default function EmpanadasControl() {
  const [registros, setRegistros] = useState([
    { id: 1, fecha: '2026-01-11', tipo: 'Venta', lugar: 'Plaza Central', cantidad: 50, precioUnitario: 2.5, total: 125, cliente: '', pagado: 'Sí' },
    { id: 2, fecha: '2026-01-11', tipo: 'Compra Proveedor', lugar: 'Empanadas del día', cantidad: 100, precioUnitario: 1, total: 100, cliente: '', pagado: 'Sí' },
  ]);

  const [nuevoRegistro, setNuevoRegistro] = useState({
    fecha: new Date().toISOString().split('T')[0],
    tipo: 'Venta',
    lugar: '',
    cantidad: '',
    precioUnitario: '',
    cliente: '',
    pagado: 'Sí'
  });

  const agregarRegistro = () => {
    if (!nuevoRegistro.cantidad || !nuevoRegistro.precioUnitario) {
      alert('Por favor completa cantidad y precio');
      return;
    }

    const cantidad = parseFloat(nuevoRegistro.cantidad);
    const precio = parseFloat(nuevoRegistro.precioUnitario);
    const total = cantidad * precio;

    const registro = {
      id: Date.now(),
      fecha: nuevoRegistro.fecha,
      tipo: nuevoRegistro.tipo,
      lugar: nuevoRegistro.lugar,
      cantidad: cantidad,
      precioUnitario: precio,
      total: total,
      cliente: nuevoRegistro.cliente,
      pagado: nuevoRegistro.pagado
    };

    setRegistros([...registros, registro]);
    setNuevoRegistro({
      fecha: new Date().toISOString().split('T')[0],
      tipo: 'Venta',
      lugar: '',
      cantidad: '',
      precioUnitario: '',
      cliente: '',
      pagado: 'Sí'
    });
  };

  const eliminarRegistro = (id) => {
    setRegistros(registros.filter(r => r.id !== id));
  };

  const togglePagado = (id) => {
    setRegistros(registros.map(r => 
      r.id === id ? { ...r, pagado: r.pagado === 'Sí' ? 'No' : 'Sí' } : r
    ));
  };

  const exportarCSV = () => {
    if (registros.length === 0) {
      alert('No hay datos para exportar');
      return;
    }

    const headers = ['Fecha', 'Tipo', 'Lugar/Concepto', 'Cliente', 'Cantidad', 'Precio Unitario', 'Total', 'Pagado'];
    
    const csvContent = [
      headers.join(','),
      ...registros.map(r => [
        r.fecha,
        r.tipo,
        `"${r.lugar || ''}"`,
        `"${r.cliente || ''}"`,
        r.cantidad,
        r.precioUnitario.toFixed(2),
        r.total.toFixed(2),
        r.pagado
      ].join(','))
    ].join('\n');

    const BOM = '\uFEFF';
    const blob = new Blob([BOM + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `empanadas_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const exportarExcelCompleto = () => {
    const totalVentas = registros
      .filter(r => r.tipo === 'Venta' && r.pagado === 'Sí')
      .reduce((sum, r) => sum + r.total, 0);

    const totalCompras = registros
      .filter(r => (r.tipo === 'Compra Proveedor' || r.tipo === 'Compra Extra') && r.pagado === 'Sí')
      .reduce((sum, r) => sum + r.total, 0);

    const creditosPendientes = registros
      .filter(r => r.tipo === 'Venta' && r.pagado === 'No')
      .reduce((sum, r) => sum + r.total, 0);

    const ganancia = totalVentas - totalCompras;

    let contenido = 'CONTROL DE VENTAS DE EMPANADAS\n';
    contenido += `Fecha de exportación: ${new Date().toLocaleDateString()}\n\n`;
    
    contenido += 'RESUMEN FINANCIERO\n';
    contenido += `Total Ventas Cobradas:,$${totalVentas.toFixed(2)}\n`;
    contenido += `Total Compras:,$${totalCompras.toFixed(2)}\n`;
    contenido += `Ganancia Neta:,$${ganancia.toFixed(2)}\n`;
    contenido += `Créditos Pendientes:,$${creditosPendientes.toFixed(2)}\n\n`;
    
    contenido += 'DETALLE DE OPERACIONES\n';
    contenido += 'Fecha,Tipo,Lugar/Concepto,Cliente,Cantidad,Precio Unitario,Total,Pagado\n';
    
    registros.forEach(r => {
      contenido += `${r.fecha},${r.tipo},"${r.lugar}","${r.cliente}",${r.cantidad},${r.precioUnitario.toFixed(2)},${r.total.toFixed(2)},${r.pagado}\n`;
    });

    const BOM = '\uFEFF';
    const blob = new Blob([BOM + contenido], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `empanadas_completo_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Cálculos
  const totalVentas = registros
    .filter(r => r.tipo === 'Venta' && r.pagado === 'Sí')
    .reduce((sum, r) => sum + r.total, 0);

  const totalCompras = registros
    .filter(r => (r.tipo === 'Compra Proveedor' || r.tipo === 'Compra Extra') && r.pagado === 'Sí')
    .reduce((sum, r) => sum + r.total, 0);

  const creditosPendientes = registros
    .filter(r => r.tipo === 'Venta' && r.pagado === 'No')
    .reduce((sum, r) => sum + r.total, 0);

  const ganancia = totalVentas - totalCompras;

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-lg shadow-xl p-6 mb-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-orange-800 mb-2 flex items-center gap-2">
                🥟 Control de Ventas de Empanadas
              </h1>
              <p className="text-gray-600">Gestión completa de tu negocio</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={exportarCSV}
                className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg flex items-center gap-2 transition-colors"
              >
                <Download className="w-5 h-5" />
                Descargar CSV Simple
              </button>
              <button
                onClick={exportarExcelCompleto}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg flex items-center gap-2 transition-colors"
              >
                <Download className="w-5 h-5" />
                Descargar con Resumen
              </button>
            </div>
          </div>
        </div>

        {/* Resumen */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-green-500 text-white rounded-lg p-4 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm">Ventas Cobradas</p>
                <p className="text-2xl font-bold">${totalVentas.toFixed(2)}</p>
              </div>
              <DollarSign className="w-10 h-10 text-green-100" />
            </div>
          </div>

          <div className="bg-red-500 text-white rounded-lg p-4 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-red-100 text-sm">Total Compras</p>
                <p className="text-2xl font-bold">${totalCompras.toFixed(2)}</p>
              </div>
              <ShoppingCart className="w-10 h-10 text-red-100" />
            </div>
          </div>

          <div className="bg-blue-500 text-white rounded-lg p-4 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm">Ganancia</p>
                <p className="text-2xl font-bold">${ganancia.toFixed(2)}</p>
              </div>
              <TrendingUp className="w-10 h-10 text-blue-100" />
            </div>
          </div>

          <div className="bg-yellow-500 text-white rounded-lg p-4 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-yellow-100 text-sm">Créditos Pendientes</p>
                <p className="text-2xl font-bold">${creditosPendientes.toFixed(2)}</p>
              </div>
              <CreditCard className="w-10 h-10 text-yellow-100" />
            </div>
          </div>
        </div>

        {/* Formulario */}
        <div className="bg-white rounded-lg shadow-xl p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Plus className="w-5 h-5" />
            Nuevo Registro
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Fecha</label>
              <input
                type="date"
                value={nuevoRegistro.fecha}
                onChange={(e) => setNuevoRegistro({...nuevoRegistro, fecha: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Tipo</label>
              <select
                value={nuevoRegistro.tipo}
                onChange={(e) => setNuevoRegistro({...nuevoRegistro, tipo: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                <option value="Venta">Venta</option>
                <option value="Compra Proveedor">Compra Proveedor</option>
                <option value="Compra Extra">Compra Extra</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {nuevoRegistro.tipo === 'Venta' ? 'Lugar' : 'Concepto'}
              </label>
              <input
                type="text"
                value={nuevoRegistro.lugar}
                onChange={(e) => setNuevoRegistro({...nuevoRegistro, lugar: e.target.value})}
                placeholder={nuevoRegistro.tipo === 'Venta' ? 'Ej: Plaza Central' : 'Ej: Aceite, Gas'}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>

            {nuevoRegistro.tipo === 'Venta' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Cliente (si es crédito)</label>
                <input
                  type="text"
                  value={nuevoRegistro.cliente}
                  onChange={(e) => setNuevoRegistro({...nuevoRegistro, cliente: e.target.value})}
                  placeholder="Nombre del cliente"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Cantidad</label>
              <input
                type="number"
                value={nuevoRegistro.cantidad}
                onChange={(e) => setNuevoRegistro({...nuevoRegistro, cantidad: e.target.value})}
                placeholder="0"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Precio Unitario</label>
              <input
                type="number"
                step="0.01"
                value={nuevoRegistro.precioUnitario}
                onChange={(e) => setNuevoRegistro({...nuevoRegistro, precioUnitario: e.target.value})}
                placeholder="0.00"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Estado</label>
              <select
                value={nuevoRegistro.pagado}
                onChange={(e) => setNuevoRegistro({...nuevoRegistro, pagado: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                <option value="Sí">Pagado</option>
                <option value="No">Pendiente</option>
              </select>
            </div>

            <div className="md:col-span-2 flex items-end">
              <button
                onClick={agregarRegistro}
                className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors"
              >
                <Plus className="w-5 h-5" />
                Agregar
              </button>
            </div>
          </div>
        </div>

        {/* Tabla */}
        <div className="bg-white rounded-lg shadow-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-orange-600 text-white">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Fecha</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Tipo</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Lugar/Concepto</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Cliente</th>
                  <th className="px-4 py-3 text-right text-sm font-semibold">Cantidad</th>
                  <th className="px-4 py-3 text-right text-sm font-semibold">Precio Unit.</th>
                  <th className="px-4 py-3 text-right text-sm font-semibold">Total</th>
                  <th className="px-4 py-3 text-center text-sm font-semibold">Estado</th>
                  <th className="px-4 py-3 text-center text-sm font-semibold">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {registros.map((reg, index) => (
                  <tr key={reg.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-4 py-3 text-sm text-gray-700">{reg.fecha}</td>
                    <td className="px-4 py-3 text-sm">
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${
                        reg.tipo === 'Venta' ? 'bg-green-100 text-green-800' :
                        reg.tipo === 'Compra Proveedor' ? 'bg-red-100 text-red-800' :
                        'bg-purple-100 text-purple-800'
                      }`}>
                        {reg.tipo}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-700">{reg.lugar || '-'}</td>
                    <td className="px-4 py-3 text-sm text-gray-700">{reg.cliente || '-'}</td>
                    <td className="px-4 py-3 text-sm text-gray-700 text-right">{reg.cantidad}</td>
                    <td className="px-4 py-3 text-sm text-gray-700 text-right">${reg.precioUnitario.toFixed(2)}</td>
                    <td className="px-4 py-3 text-sm font-semibold text-right text-gray-900">
                      ${reg.total.toFixed(2)}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <button
                        onClick={() => togglePagado(reg.id)}
                        className={`px-3 py-1 rounded text-xs font-semibold ${
                          reg.pagado === 'Sí' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                        }`}
                      >
                        {reg.pagado === 'Sí' ? 'Pagado' : 'Pendiente'}
                      </button>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <button
                        onClick={() => eliminarRegistro(reg.id)}
                        className="text-red-600 hover:text-red-800 p-1 rounded hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}