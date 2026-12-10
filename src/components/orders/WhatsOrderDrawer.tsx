'use client';

import React, { useState, useMemo } from 'react';
import { useApp } from '@/lib/context/AppContext';
import {
  ATLANTA_ORDER_ZONES,
  SAMPLE_ADDONS,
  WHATSAPP_ORDER_DISPLAY,
  buildWhatsAppOrderMessage,
  buildWhatsAppOrderUrl,
  getPackageUnitPrice,
} from '@/lib/data/packages';
import {
  X,
  Plus,
  Minus,
  Trash2,
  MessageCircle,
  ShoppingBag,
  Copy,
  Check,
  Sparkles,
  Send,
  Store,
  MapPin,
  User,
  FileText,
} from 'lucide-react';

export const WhatsOrderDrawer: React.FC = () => {
  const {
    orderCart,
    isOrderDrawerOpen,
    setIsOrderDrawerOpen,
    addToOrderCart,
    updateOrderItemQuantity,
    removeFromOrderCart,
    clearOrderCart,
  } = useApp();

  const [businessName, setBusinessName] = useState('');
  const [contactName, setContactName] = useState('');
  const [zone, setZone] = useState(ATLANTA_ORDER_ZONES[0]);
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  const totalItems = useMemo(
    () => orderCart.reduce((acc, item) => acc + item.quantity, 0),
    [orderCart]
  );

  const totalPrice = useMemo(
    () =>
      orderCart.reduce(
        (acc, item) => acc + getPackageUnitPrice(item.pkg, item.billing) * item.quantity,
        0
      ),
    [orderCart]
  );

  const whatsappMessage = useMemo(
    () =>
      buildWhatsAppOrderMessage({
        items: orderCart,
        businessName,
        contactName,
        zone,
        notes,
      }),
    [orderCart, businessName, contactName, zone, notes]
  );

  const whatsappUrl = useMemo(
    () => buildWhatsAppOrderUrl(whatsappMessage),
    [whatsappMessage]
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(whatsappMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  // Available quick-add extras not yet in cart
  const suggestedAddons = SAMPLE_ADDONS.filter(
    (addon) => !orderCart.some((item) => item.pkg.id === addon.id)
  );

  return (
    <>
      {/* Floating WhatsOrder Cart Pill */}
      {orderCart.length > 0 && !isOrderDrawerOpen && (
        <button
          onClick={() => setIsOrderDrawerOpen(true)}
          className="fixed bottom-6 right-6 z-40 group flex items-center gap-3 bg-[#008753] hover:bg-[#007044] text-white px-5 py-3.5 rounded-full shadow-2xl shadow-emerald-950/30 border-2 border-white/20 transition-all duration-300 transform hover:scale-105"
        >
          <div className="relative">
            <MessageCircle className="w-6 h-6 fill-white/20" />
            <span className="absolute -top-2 -right-2 bg-[#522B8B] text-white text-[11px] font-black w-5 h-5 rounded-full flex items-center justify-center ring-2 ring-white">
              {totalItems}
            </span>
          </div>
          <div className="text-left leading-tight">
            <div className="text-[11px] uppercase tracking-wider font-bold text-emerald-100">
              Pedido WhatsApp
            </div>
            <div className="text-sm font-black">${totalPrice} USD • Ver carrito</div>
          </div>
        </button>
      )}

      {/* Slide-over Drawer */}
      {isOrderDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <div
            onClick={() => setIsOrderDrawerOpen(false)}
            className="fixed inset-0 bg-purple-950/60 backdrop-blur-sm transition-opacity"
          />

          {/* Panel */}
          <div className="relative z-10 w-full max-w-4xl bg-[#FAF8FC] h-full shadow-2xl flex flex-col overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-[#522B8B] to-[#3D1E6B] text-white px-6 py-5 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#008753] flex items-center justify-center shadow-lg">
                  <MessageCircle className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-lg sm:text-xl font-black tracking-tight flex items-center gap-2">
                    Tu Pedido por WhatsApp
                    <span className="text-[10px] uppercase bg-white/15 px-2.5 py-0.5 rounded-full font-bold">
                      Directo
                    </span>
                  </h2>
                  <p className="text-xs text-purple-200">
                    Arma tu paquete y envíalo al instante al {WHATSAPP_ORDER_DISPLAY}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsOrderDrawerOpen(false)}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition"
                aria-label="Cerrar carrito"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            {orderCart.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center p-10 text-center space-y-4">
                <div className="w-20 h-20 rounded-full bg-purple-100 text-[#522B8B] flex items-center justify-center">
                  <ShoppingBag className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-black text-gray-900">
                  Tu pedido está vacío
                </h3>
                <p className="text-sm text-gray-500 max-w-sm">
                  Elige uno de nuestros planes o paquetes promocionales para armar tu pedido y enviarlo directo por WhatsApp.
                </p>
                <button
                  onClick={() => setIsOrderDrawerOpen(false)}
                  className="bg-[#522B8B] hover:bg-[#3D1E6B] text-white font-bold text-sm px-6 py-3 rounded-xl transition shadow"
                >
                  Explorar Paquetes
                </button>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Left Column: Cart + Form */}
                <div className="lg:col-span-7 space-y-6">
                  {/* Selected Items */}
                  <div className="bg-white rounded-2xl border border-purple-100 p-5 shadow-sm space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-black text-gray-900 uppercase tracking-wider flex items-center gap-2">
                        <ShoppingBag className="w-4 h-4 text-[#008753]" />
                        Paquetes Seleccionados ({totalItems})
                      </h3>
                      <button
                        onClick={clearOrderCart}
                        className="text-xs font-semibold text-gray-400 hover:text-red-500 transition"
                      >
                        Vaciar todo
                      </button>
                    </div>

                    <div className="divide-y divide-purple-50">
                      {orderCart.map((item) => {
                        const unitPrice = getPackageUnitPrice(item.pkg, item.billing);
                        const subtotal = unitPrice * item.quantity;
                        const cycleLabel =
                          item.pkg.category === 'addon' || item.billing === 'one-time'
                            ? 'Pago único'
                            : item.billing === 'yearly'
                            ? 'Plan Anual (20% ahorro)'
                            : 'Plan Mensual';

                        return (
                          <div
                            key={`${item.pkg.id}-${item.billing}`}
                            className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                          >
                            <div className="min-w-0">
                              <div className="font-bold text-sm text-gray-900 truncate">
                                {item.pkg.name}
                              </div>
                              <div className="text-xs text-gray-500 flex items-center gap-2 mt-0.5">
                                <span className="bg-purple-50 text-[#522B8B] font-semibold px-2 py-0.5 rounded-md">
                                  {cycleLabel}
                                </span>
                                <span>${unitPrice} c/u</span>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              <div className="flex items-center bg-gray-100 rounded-xl p-1">
                                <button
                                  onClick={() =>
                                    updateOrderItemQuantity(item.pkg.id, item.billing, -1)
                                  }
                                  className="w-7 h-7 rounded-lg bg-white hover:bg-purple-50 text-gray-700 flex items-center justify-center shadow-sm transition"
                                  aria-label="Disminuir cantidad"
                                >
                                  <Minus className="w-3.5 h-3.5" />
                                </button>
                                <span className="w-8 text-center text-xs font-black text-gray-900">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() =>
                                    updateOrderItemQuantity(item.pkg.id, item.billing, 1)
                                  }
                                  className="w-7 h-7 rounded-lg bg-white hover:bg-purple-50 text-gray-700 flex items-center justify-center shadow-sm transition"
                                  aria-label="Aumentar cantidad"
                                >
                                  <Plus className="w-3.5 h-3.5" />
                                </button>
                              </div>

                              <div className="w-16 text-right font-black text-sm text-[#008753]">
                                ${subtotal}
                              </div>

                              <button
                                onClick={() => removeFromOrderCart(item.pkg.id, item.billing)}
                                className="p-1.5 text-gray-400 hover:text-red-500 transition"
                                aria-label="Eliminar paquete"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="pt-3 border-t border-purple-100 flex items-center justify-between">
                      <span className="text-sm font-bold text-gray-600">Total Estimado:</span>
                      <span className="text-2xl font-black text-[#522B8B]">
                        ${totalPrice} <span className="text-xs font-bold text-gray-400">USD</span>
                      </span>
                    </div>
                  </div>

                  {/* Quick-Add Sample Extras */}
                  {suggestedAddons.length > 0 && (
                    <div className="bg-emerald-50/70 rounded-2xl border border-emerald-200 p-4 space-y-3">
                      <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#008753]">
                        <Sparkles className="w-4 h-4" /> Potencia tu paquete (Extras de muestra)
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {suggestedAddons.map((addon) => (
                          <button
                            key={addon.id}
                            onClick={() => addToOrderCart(addon, 'one-time', 1)}
                            className="bg-white hover:bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-left transition flex items-center justify-between gap-2 group"
                          >
                            <div className="min-w-0">
                              <div className="text-xs font-bold text-gray-900 truncate">
                                {addon.name}
                              </div>
                              <div className="text-[11px] font-black text-[#008753]">
                                +${addon.priceOneTime} USD
                              </div>
                            </div>
                            <span className="shrink-0 w-7 h-7 rounded-lg bg-emerald-100 group-hover:bg-[#008753] text-[#008753] group-hover:text-white flex items-center justify-center transition">
                              <Plus className="w-4 h-4" />
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Business Info Form */}
                  <div className="bg-white rounded-2xl border border-purple-100 p-5 shadow-sm space-y-4">
                    <h3 className="text-sm font-black text-gray-900 uppercase tracking-wider">
                      Datos de tu Negocio (opcional)
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1 flex items-center gap-1">
                          <Store className="w-3.5 h-3.5 text-[#522B8B]" /> Nombre del Negocio
                        </label>
                        <input
                          type="text"
                          value={businessName}
                          onChange={(e) => setBusinessName(e.target.value)}
                          placeholder="Ej. Tacos El Rey Atlanta"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:ring-2 focus:ring-[#522B8B] focus:border-transparent outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1 flex items-center gap-1">
                          <User className="w-3.5 h-3.5 text-[#522B8B]" /> Tu Nombre
                        </label>
                        <input
                          type="text"
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          placeholder="Ej. Carlos Mendoza"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:ring-2 focus:ring-[#522B8B] focus:border-transparent outline-none"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold text-gray-600 mb-1 flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-[#522B8B]" /> Zona de Atlanta
                        </label>
                        <select
                          value={zone}
                          onChange={(e) => setZone(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm bg-white focus:ring-2 focus:ring-[#522B8B] focus:border-transparent outline-none"
                        >
                          {ATLANTA_ORDER_ZONES.map((z) => (
                            <option key={z} value={z}>
                              {z}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold text-gray-600 mb-1 flex items-center gap-1">
                          <FileText className="w-3.5 h-3.5 text-[#522B8B]" /> Notas adicionales
                        </label>
                        <textarea
                          rows={2}
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="Ej. Me gustaría empezar esta semana con la promoción..."
                          className="w-full px-3.5 py-2 rounded-xl border border-gray-200 text-sm focus:ring-2 focus:ring-[#522B8B] focus:border-transparent outline-none resize-none"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column: Live WhatsApp Phone Preview */}
                <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
                  <div className="bg-gray-900 rounded-[2rem] p-3 shadow-xl border-4 border-gray-800">
                    {/* Phone Notch / Status */}
                    <div className="bg-[#075E54] text-white px-4 py-3 rounded-t-[1.4rem] flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center font-black text-xs">
                        GA
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold truncate">La Guía Atlanta</div>
                        <div className="text-[10px] text-emerald-200">
                          En línea • {WHATSAPP_ORDER_DISPLAY}
                        </div>
                      </div>
                    </div>

                    {/* Chat Body */}
                    <div className="bg-[#EFEAE2] p-3.5 min-h-[260px] max-h-[340px] overflow-y-auto rounded-b-[1.4rem]">
                      <div className="bg-[#D9FDD3] text-gray-800 text-xs leading-relaxed p-3.5 rounded-2xl rounded-tr-sm shadow-sm whitespace-pre-wrap font-sans break-words">
                        {whatsappMessage}
                      </div>
                      <div className="text-[10px] text-gray-500 text-right mt-1.5 font-medium">
                        Vista previa en vivo ✓✓
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-2.5">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full bg-[#008753] hover:bg-[#007044] text-white font-black text-sm py-4 px-5 rounded-2xl shadow-lg shadow-emerald-900/20 flex items-center justify-center gap-2.5 transition transform hover:-translate-y-0.5"
                    >
                      <Send className="w-4 h-4" />
                      <span>Enviar Pedido por WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="w-full bg-white hover:bg-purple-50 text-[#522B8B] border border-purple-200 font-bold text-xs py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-[#008753]" />
                          <span>¡Mensaje copiado al portapapeles!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>Copiar resumen del pedido</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
