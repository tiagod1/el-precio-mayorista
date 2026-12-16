import { useState } from 'react';

type CartItem = {
  id: string | number;
  name: string;
  price: number;
  quantity: number;
};

type CartSheetProps = {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemove?: (id: CartItem['id']) => void;
  onQuantityChange?: (id: CartItem['id'], quantity: number) => void;
  whatsappNumber: string;
};

const money = (value: number) =>
  new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS' }).format(value);

export default function CartSheet({
  open,
  onClose,
  items,
  onRemove,
  onQuantityChange,
  whatsappNumber,
}: CartSheetProps) {
  const [customerNumber, setCustomerNumber] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (!open) return null;

  function submitOrder(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (items.length === 0) return;
    const number = whatsappNumber.replace(/\D/g, '');
    if (!number) {
      window.alert('Falta configurar el número de WhatsApp del comercio.');
      return;
    }
    const lines = [
      '*Nuevo pedido - El Precio Mayorista*',
      `Cliente N.º: ${customerNumber.trim()}`,
      `Nombre y apellido: ${fullName.trim()}`,
      `Teléfono: ${phone.trim()}`,
      `Dirección: ${address.trim()}`,
      '',
      '*Productos:*',
      ...items.map((item) => `• ${item.name} x${item.quantity} — ${money(item.price * item.quantity)}`),
      '',
      `*Total estimado: ${money(total)}*`,
    ];
    window.open(`https://wa.me/${number}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener,noreferrer');
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <section role="dialog" aria-modal="true" aria-labelledby="cart-title" className="flex h-full w-full max-w-lg flex-col overflow-y-auto bg-white p-5 shadow-xl">
        <div className="mb-5 flex items-center justify-between">
          <h2 id="cart-title" className="text-2xl font-bold">Tu carrito</h2>
          <button type="button" onClick={onClose} aria-label="Cerrar carrito" className="rounded border px-3 py-1">✕</button>
        </div>
        {items.length === 0 ? (
          <p className="text-gray-600">Todavía no agregaste productos.</p>
        ) : (
          <ul className="mb-6 space-y-3">
            {items.map((item) => (
              <li key={item.id} className="rounded-lg border p-3">
                <div className="flex justify-between gap-3">
                  <span className="font-medium">{item.name}</span>
                  <span>{money(item.price * item.quantity)}</span>
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <button type="button" disabled={!onQuantityChange || item.quantity <= 1} onClick={() => onQuantityChange?.(item.id, item.quantity - 1)} className="rounded border px-3 py-1 disabled:opacity-40" aria-label={`Restar una unidad de ${item.name}`}>−</button>
                  <span>{item.quantity}</span>
                  <button type="button" disabled={!onQuantityChange} onClick={() => onQuantityChange?.(item.id, item.quantity + 1)} className="rounded border px-3 py-1 disabled:opacity-40" aria-label={`Sumar una unidad de ${item.name}`}>+</button>
                  {onRemove && <button type="button" onClick={() => onRemove(item.id)} className="ml-auto text-sm text-red-700">Eliminar</button>}
                </div>
              </li>
            ))}
          </ul>
        )}
        <p className="mb-4 text-xl font-bold">Total: {money(total)}</p>
        <form onSubmit={submitOrder} className="space-y-3">
          <h3 className="font-semibold">Datos del cliente</h3>
          <label className="block text-sm">Número de cliente<input required value={customerNumber} onChange={(e) => setCustomerNumber(e.target.value)} className="mt-1 w-full rounded border p-2" /></label>
          <label className="block text-sm">Nombre y apellido<input required value={fullName} onChange={(e) => setFullName(e.target.value)} className="mt-1 w-full rounded border p-2" /></label>
          <label className="block text-sm">Teléfono<input required type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="mt-1 w-full rounded border p-2" /></label>
          <label className="block text-sm">Dirección<input required value={address} onChange={(e) => setAddress(e.target.value)} className="mt-1 w-full rounded border p-2" /></label>
          <button type="submit" disabled={items.length === 0} className="w-full rounded-lg bg-green-700 p-3 font-semibold text-white disabled:opacity-50">Enviar pedido por WhatsApp</button>
        </form>
      </section>
    </div>
  );
}
