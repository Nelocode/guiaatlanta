'use client';

import React, { useState } from 'react';
import { useApp } from '@/lib/context/AppContext';
import {
  SAMPLE_PACKAGES,
  SAMPLE_ADDONS,
  PackageItem,
  getPackageUnitPrice,
} from '@/lib/data/packages';
import {
  Check,
  Crown,
  Zap,
  ShieldCheck,
  MessageCircle,
  ShoppingBag,
  Plus,
  Minus,
  Sparkles,
  ArrowRight,
} from 'lucide-react';

export const PricingSection: React.FC = () => {
  const { orderCart, addToOrderCart, setIsOrderDrawerOpen } = useApp();
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const getQty = (id: string) => quantities[id] ?? 1;

  const changeQty = (id: string, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(1, (prev[id] ?? 1) + delta),
    }));
  };

  const handleAdd = (pkg: PackageItem, openDrawerAfter: boolean) => {
    const qty = getQty(pkg.id);
    const billing = pkg.category === 'addon' ? 'one-time' : billingCycle;
    addToOrderCart(pkg, billing, qty);
    setJustAddedId(pkg.id);
    setTimeout(() => setJustAddedId(null), 1400);
    if (openDrawerAfter) {
      setIsOrderDrawerOpen(true);
    }
  };

  const cartTotalItems = orderCart.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotalPrice = orderCart.reduce(
    (acc, item) => acc + getPackageUnitPrice(item.pkg, item.billing) * item.quantity,
    0
  );

  return (
    <section id="planes" className="py-24 bg-[#FAF8FC] border-t border-purple-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#522B8B] bg-purple-100 px-3.5 py-1.5 rounded-full">
            <Zap className="w-3.5 h-3.5 text-[#008753]" /> Paquetes &amp; Pedidos por WhatsApp
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-gray-900 tracking-tight">
            Arma tu paquete y pídelo por{' '}
            <span className="text-[#008753]">WhatsApp al instante</span>
          </h2>

          <p className="text-base text-gray-600">
            Elige tu plan o combina varios servicios promocionales. Sin procesos complicados: arma tu carrito y envíanos tu pedido directo.
          </p>

          {/* How it works mini pills */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
            {[
              '1. Elige tus paquetes',
              '2. Ajusta meses o extras',
              '3. Envía tu pedido por WhatsApp',
            ].map((step) => (
              <span
                key={step}
                className="text-xs font-bold text-[#522B8B] bg-white border border-purple-200 px-3.5 py-1.5 rounded-full shadow-sm"
              >
                {step}
              </span>
            ))}
          </div>

          {/* Billing Cycle Toggle */}
          <div className="inline-flex items-center p-1.5 bg-white rounded-full border border-purple-200 shadow-sm mt-4">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-5 py-2 rounded-full text-xs font-bold transition ${
                billingCycle === 'monthly'
                  ? 'bg-[#522B8B] text-white shadow'
                  : 'text-gray-600 hover:text-[#522B8B]'
              }`}
            >
              Pago Mensual
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-5 py-2 rounded-full text-xs font-bold transition flex items-center gap-1.5 ${
                billingCycle === 'yearly'
                  ? 'bg-[#008753] text-white shadow'
                  : 'text-gray-600 hover:text-[#008753]'
              }`}
            >
              <span>Pago Anual</span>
              <span className="bg-amber-300 text-purple-950 font-black text-[10px] px-2 py-0.5 rounded-full uppercase">
                Ahorra 20%
              </span>
            </button>
          </div>
        </div>

        {/* Main Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {SAMPLE_PACKAGES.map((plan) => {
            const price =
              billingCycle === 'yearly'
                ? plan.priceYearly ?? plan.priceMonthly
                : plan.priceMonthly;
            const qty = getQty(plan.id);
            const isAdded = justAddedId === plan.id;

            return (
              <div
                key={plan.id}
                className={`bg-white rounded-3xl p-8 border flex flex-col justify-between relative shadow-lg hover:shadow-2xl transition-all duration-300 ${plan.accentColor}`}
              >
                {/* Popular Badge */}
                {plan.isPopular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-[#008753] text-white text-xs font-black uppercase px-4 py-1 rounded-full shadow-md flex items-center gap-1 whitespace-nowrap">
                    <ShieldCheck className="w-3.5 h-3.5" /> {plan.badge}
                  </div>
                )}

                {plan.id === 'vip' && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-amber-500 to-amber-600 text-purple-950 text-xs font-black uppercase px-4 py-1 rounded-full shadow-md flex items-center gap-1 whitespace-nowrap">
                    <Crown className="w-3.5 h-3.5 fill-purple-950" /> {plan.badge}
                  </div>
                )}

                <div className="space-y-6 pt-2">
                  <div>
                    <h3 className="text-xl font-black text-gray-900">{plan.name}</h3>
                    <p className="text-xs text-gray-500 mt-1 min-h-[32px]">
                      {plan.description}
                    </p>
                  </div>

                  {/* Price */}
                  <div className="flex items-baseline justify-between py-3 border-y border-purple-100">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-black text-gray-900">${price}</span>
                      <span className="text-xs text-gray-500 font-semibold">
                        / mes {billingCycle === 'yearly' && '(anual)'}
                      </span>
                    </div>

                    {/* Quantity / Months Selector */}
                    <div className="flex items-center gap-1 bg-purple-50 rounded-xl p-1 border border-purple-100">
                      <button
                        type="button"
                        onClick={() => changeQty(plan.id, -1)}
                        className="w-6 h-6 rounded-lg bg-white hover:bg-purple-100 text-[#522B8B] flex items-center justify-center transition shadow-sm"
                        aria-label="Menos meses"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2 text-xs font-black text-gray-900">
                        {qty} {qty === 1 ? 'mes' : 'meses'}
                      </span>
                      <button
                        type="button"
                        onClick={() => changeQty(plan.id, 1)}
                        className="w-6 h-6 rounded-lg bg-white hover:bg-purple-100 text-[#522B8B] flex items-center justify-center transition shadow-sm"
                        aria-label="Más meses"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  {/* Features List */}
                  <ul className="space-y-3">
                    {plan.features.map((feat, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-xs text-gray-700 font-medium"
                      >
                        <Check className="w-4 h-4 text-[#008753] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Interactive WhatsOrder Buttons */}
                <div className="pt-8 space-y-2.5">
                  <button
                    type="button"
                    onClick={() => handleAdd(plan, true)}
                    className={`w-full font-extrabold text-xs py-3.5 px-4 rounded-xl transition shadow flex items-center justify-center gap-2 ${
                      plan.id === 'pro'
                        ? 'bg-[#008753] hover:bg-[#007044] text-white shadow-emerald-900/20'
                        : plan.id === 'vip'
                        ? 'bg-[#522B8B] hover:bg-[#3D1E6B] text-white shadow-purple-900/20'
                        : 'bg-purple-100 hover:bg-purple-200 text-[#522B8B]'
                    }`}
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Pedir por WhatsApp (${price * qty})</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleAdd(plan, false)}
                    className="w-full font-bold text-xs py-2.5 px-4 rounded-xl border border-purple-200 bg-white hover:bg-purple-50 text-[#522B8B] transition flex items-center justify-center gap-1.5"
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#008753]" />
                        <span className="text-[#008753]">¡Agregado al pedido!</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Agregar al carrito</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Sample Add-on Packages */}
        <div className="mt-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#008753] mb-1">
                <Sparkles className="w-3.5 h-3.5" /> Paquetes Adicionales de Muestra
              </div>
              <h3 className="text-2xl font-black text-gray-900">
                Combina tu plan con promoción extra
              </h3>
            </div>
            <p className="text-xs text-gray-500">
              Agrégalos a tu pedido y recibe todo listo en un solo mensaje.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SAMPLE_ADDONS.map((addon) => {
              const isAdded = justAddedId === addon.id;
              return (
                <div
                  key={addon.id}
                  className="bg-white rounded-2xl p-6 border border-purple-100 shadow-sm hover:shadow-lg transition flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-[10px] font-black uppercase px-2.5 py-1 rounded-full bg-emerald-50 text-[#008753] border border-emerald-200">
                        {addon.badge}
                      </span>
                      <span className="text-xl font-black text-[#522B8B]">
                        ${addon.priceOneTime}
                        <span className="text-[11px] font-semibold text-gray-400"> USD</span>
                      </span>
                    </div>

                    <h4 className="font-black text-base text-gray-900">{addon.name}</h4>
                    <p className="text-xs text-gray-500 leading-relaxed">
                      {addon.description}
                    </p>

                    <ul className="space-y-1.5 pt-1">
                      {addon.features.map((feat, idx) => (
                        <li
                          key={idx}
                          className="flex items-center gap-2 text-xs text-gray-600 font-medium"
                        >
                          <Check className="w-3.5 h-3.5 text-[#008753] shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => handleAdd(addon, false)}
                      className="flex-1 bg-purple-50 hover:bg-purple-100 text-[#522B8B] font-bold text-xs py-2.5 px-3 rounded-xl transition flex items-center justify-center gap-1.5"
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#008753]" />
                          <span className="text-[#008753]">¡Agregado!</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          <span>Agregar</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleAdd(addon, true)}
                      className="bg-[#008753] hover:bg-[#007044] text-white font-bold text-xs py-2.5 px-4 rounded-xl transition flex items-center justify-center gap-1.5 shadow-sm"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Pedir</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Live Order Bar when items are in cart */}
        {cartTotalItems > 0 && (
          <div className="mt-10 bg-gradient-to-r from-[#522B8B] to-[#3D1E6B] text-white rounded-2xl p-5 sm:p-6 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#008753] flex items-center justify-center shrink-0 shadow-lg">
                <ShoppingBag className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-xs font-bold text-purple-200 uppercase tracking-wider">
                  Tu pedido está listo
                </div>
                <div className="text-lg font-black">
                  {cartTotalItems} {cartTotalItems === 1 ? 'paquete' : 'paquetes'} • Total estimado: ${cartTotalPrice} USD
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOrderDrawerOpen(true)}
              className="w-full sm:w-auto bg-[#008753] hover:bg-[#007044] text-white font-black text-sm px-6 py-3.5 rounded-xl shadow-lg flex items-center justify-center gap-2 transition transform hover:-translate-y-0.5"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Personalizar y Enviar por WhatsApp</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
