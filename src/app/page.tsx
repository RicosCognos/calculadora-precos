"use client"; // <--- ISSO É OBRIGATÓRIO NO NEXT.JS PARA SEU CÓDIGO

import React, { useState, useEffect } from 'react';
import { Calculator, ShoppingBag, TrendingUp, Tag, Copy, AlertCircle, CheckCircle, Star, Users, DollarSign, HelpCircle, ArrowRight } from 'lucide-react';

const Card = ({ children, className = "" }) => (
  <div className={`bg-slate-800 rounded-xl shadow-lg border border-slate-700 overflow-hidden ${className}`}>
    {children}
  </div>
);

const Badge = ({ children, color = "blue" }) => {
  const colors = {
    blue: "bg-blue-900/50 text-blue-200 border border-blue-700",
    green: "bg-green-900/50 text-green-200 border border-green-700",
    purple: "bg-purple-900/50 text-purple-200 border border-purple-700",
    orange: "bg-orange-900/50 text-orange-200 border border-orange-700",
    yellow: "bg-yellow-900/50 text-yellow-200 border border-yellow-700",
    teal: "bg-teal-900/50 text-teal-200 border border-teal-700",
    red: "bg-red-900/50 text-red-200 border border-red-700", 
  };
  return (
    <span className={`px-2 py-0.5 rounded text-xs font-semibold ${colors[color] || colors.blue}`}>
      {children}
    </span>
  );
};

export default function KitPricingCalculator() {
  const [basePrice, setBasePrice] = useState(49.90);
  const [productCost, setProductCost] = useState(15.00);
  
  const defaultDiscounts = [
    { qty: 2, discountPct: 0 }, 
    { qty: 4, discountPct: 10.02 },
    { qty: 6, discountPct: 14.03 },
    { qty: 8, discountPct: 20.04 },
    { qty: 24, discountPct: 28.05, isResale: true }, 
    { qty: 48, discountPct: 34.06, isResale: true }, 
    { qty: 100, discountPct: 39.88, isResale: true } 
  ];

  const [tiers, setTiers] = useState([]);

  useEffect(() => {
    const newTiers = defaultDiscounts.map((tier, index) => {
      let unitPriceRaw = basePrice * (1 - (tier.discountPct / 100));
      let unitPrice = Math.floor(unitPriceRaw) + 0.90; 
      
      if (unitPrice > basePrice) unitPrice = basePrice;

      if (Math.abs(basePrice - 49.90) < 0.1) {
         if (tier.qty === 2) unitPrice = 49.90; 
         if (tier.qty === 4) unitPrice = 44.90; 
         if (tier.qty === 6) unitPrice = 42.90;
         if (tier.qty === 8) unitPrice = 39.90;
         
         if (tier.qty === 24) unitPrice = 35.90; 
         if (tier.qty === 48) unitPrice = 32.90; 
         if (tier.qty === 100) unitPrice = 30.00; 
      }
      
      else if (Math.abs(basePrice - 39.90) < 0.1) {
         if (tier.qty === 2) unitPrice = 36.90; 
         if (tier.qty === 100) unitPrice = 27.90;
      }

      const total = unitPrice * tier.qty;
      const fullPriceTotal = basePrice * tier.qty;
      const savings = fullPriceTotal - total; 
      const resaleProfit = (basePrice - unitPrice) * tier.qty; 
      
      const totalCost = productCost * tier.qty;
      const profit = total - totalCost; 
      const margin = (profit / total) * 100;

      let rating = { label: 'Consumo (Bom)', color: 'blue', style: 'border-l-4 border-blue-500 bg-blue-900/10' };
      
      if (index === 0) {
        rating = { label: 'Âncora (Caro)', color: 'red', style: 'border-l-4 border-red-500 bg-red-900/10 opacity-75' };
      } else if (tier.isResale) {
        if (tier.qty === 100) {
           rating = { label: 'SUPER DISTRIBUIDOR', color: 'purple', style: 'border-l-4 border-purple-500 bg-purple-900/20 ring-1 ring-purple-500/30' };
        } else {
           rating = { label: 'Revenda', color: 'teal', style: 'border-l-4 border-teal-500 bg-teal-900/10' };
        }
      }

      return {
        qty: tier.qty,
        unitPrice,
        total,
        fullPriceTotal,
        savings,
        resaleProfit,
        profit,
        margin,
        rating,
        isResale: tier.isResale
      };
    });
    setTiers(newTiers);
  }, [basePrice, productCost]);

  const formatCurrency = (value) => {
    if (value === undefined || value === null) return "R$ 0,00";
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  const copyTable = () => {
    let text = `TABELA DE PREÇOS (BASE R$ ${basePrice.toFixed(2)})\n\n`;
    tiers.forEach(tier => {
      text += `[${tier.rating.label.toUpperCase()}] ${tier.qty} un - ${formatCurrency(tier.unitPrice)}/cada (Total: ${formatCurrency(tier.total)})\n`;
    });
    navigator.clipboard.writeText(text);
    alert("Tabela copiada!");
  };

  return (
    <div className="min-h-screen bg-slate-900 p-4 font-sans text-slate-100 selection:bg-indigo-500 selection:text-white">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header Dark */}
        <div className="bg-gradient-to-r from-teal-900 to-slate-800 rounded-2xl p-6 text-white shadow-xl border border-teal-500/30">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold flex items-center gap-2 text-teal-100">
                <Users className="w-8 h-8 text-teal-400" />
                Simulador Varejo & Distribuição
              </h1>
              <p className="text-slate-400 mt-2">
                Estratégia Híbrida: Consumidor Final + Revendedores
              </p>
            </div>
            <div className="bg-slate-900/50 backdrop-blur-md rounded-lg p-4 flex gap-6 border border-slate-700">
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-teal-300 mb-1">Preço Venda Unitário</label>
                <div className="flex items-center gap-2">
                  <span className="text-xl font-bold text-slate-500">R$</span>
                  <input 
                    type="number" 
                    value={basePrice}
                    onChange={(e) => setBasePrice(parseFloat(e.target.value) || 0)}
                    step="0.10"
                    className="bg-transparent border-b-2 border-teal-500/50 text-2xl font-bold w-28 focus:outline-none focus:border-teal-400 text-center text-white placeholder-slate-600"
                  />
                </div>
              </div>
              <div className="border-l border-slate-700 pl-6">
                 <label className="block text-xs uppercase tracking-wider font-semibold text-teal-300 mb-1">Custo Produto (CMV)</label>
                 <div className="flex items-center gap-2">
                  <span className="text-lg opacity-50">R$</span>
                  <input 
                    type="number" 
                    value={productCost}
                    onChange={(e) => setProductCost(parseFloat(e.target.value) || 0)}
                    step="0.10"
                    className="bg-transparent border-b border-slate-600 text-xl w-24 focus:outline-none focus:border-teal-400 text-center text-slate-300"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          
          {/* Tabela Dark Extendida */}
          <div className="lg:col-span-3 space-y-6">
            <Card className="p-0">
              <div className="p-5 border-b border-slate-700 flex justify-between items-center bg-slate-800">
                <h2 className="font-bold text-lg flex items-center gap-2 text-slate-200">
                  <TrendingUp className="w-5 h-5 text-teal-400" />
                  Estrutura de Preços
                </h2>
                <button onClick={copyTable} className="text-sm flex items-center gap-1 text-indigo-400 hover:text-indigo-300 transition-colors bg-indigo-900/30 px-3 py-1.5 rounded border border-indigo-500/30">
                  <Copy className="w-4 h-4" /> Copiar Tabela
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-slate-400 uppercase bg-slate-900/50 border-b border-slate-700">
                    <tr>
                      <th className="px-4 py-3">Tipo</th>
                      <th className="px-4 py-3">Qtd</th>
                      <th className="px-4 py-3">Custo Unit.</th>
                      <th className="px-4 py-3 text-right">Investimento Total</th>
                      <th className="px-4 py-3 text-right text-teal-300 bg-teal-900/20">
                        Lucro Revenda*
                        <span className="block text-[10px] normal-case opacity-70">Vendendo a {formatCurrency(basePrice)}</span>
                      </th>
                      <th className="px-4 py-3 text-center">Sua Margem</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-700">
                    {tiers.map((tier, index) => (
                      <tr key={index} className={`${tier.rating.style} transition-colors hover:brightness-110`}>
                        <td className="px-4 py-4">
                          <Badge color={tier.rating.color}>
                            {tier.rating.label}
                          </Badge>
                        </td>
                        <td className="px-4 py-4 font-medium text-slate-200">
                          {tier.qty} un
                        </td>
                        <td className="px-4 py-4 text-indigo-300 font-semibold">
                          {formatCurrency(tier.unitPrice)}
                        </td>
                        <td className="px-4 py-4 text-right font-bold text-slate-100">
                          {formatCurrency(tier.total)}
                        </td>
                        <td className="px-4 py-4 text-right font-bold text-teal-300 bg-teal-900/10 border-l border-slate-700">
                          {tier.isResale ? (
                            <div className="flex flex-col items-end">
                              <span>{formatCurrency(tier.resaleProfit)}</span>
                              <span className="text-xs text-blue-200 font-bold">
                                {Math.round((tier.resaleProfit / tier.total) * 100)}% ROI
                              </span>
                            </div>
                          ) : (
                            <span className="text-slate-600">-</span>
                          )}
                        </td>
                        <td className="px-4 py-4 text-center">
                          <span className={`px-2 py-1 rounded text-xs font-bold ${
                            tier.margin < 30 ? 'text-red-400' : 'text-emerald-400'
                          }`}>
                            {tier.margin.toFixed(1)}%
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>

            {/* Nova Seção Educativa: Margem vs ROI (Visual Limpo) */}
            <Card className="p-6 bg-slate-800/90 border border-slate-600">
               <div className="flex flex-col md:flex-row gap-8">
                 {/* Título */}
                 <div className="md:w-1/4">
                     <div className="flex items-center gap-2 mb-2 text-indigo-400">
                        <HelpCircle className="w-5 h-5" />
                        <span className="text-sm font-bold uppercase tracking-wider">Entenda</span>
                     </div>
                     <h3 className="font-bold text-white text-xl leading-tight">Margem ou ROI?</h3>
                     <p className="text-slate-400 text-sm mt-2">Veja qual número importa para quem.</p>
                 </div>

                 {/* Comparativo */}
                 <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6 border-t md:border-t-0 md:border-l border-slate-700 pt-4 md:pt-0 md:pl-8">
                     
                     {/* Margem */}
                     <div>
                        <div className="flex items-center gap-2 mb-3">
                           <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                           <h4 className="font-bold text-slate-200">Margem (%)</h4>
                        </div>
                        <p className="text-sm text-slate-400 mb-3">É a eficiência da sua operação. O que sobra "limpo" da venda.</p>
                        <div className="bg-slate-900/80 p-3 rounded-r-lg border-l-4 border-emerald-500">
                           <p className="text-white text-sm italic font-medium">"De cada R$ 100 que entra, quanto sobra para pagar as contas?"</p>
                        </div>
                     </div>

                     {/* ROI */}
                     <div>
                        <div className="flex items-center gap-2 mb-3">
                           <span className="bg-blue-600 text-white text-[10px] font-black px-2 py-0.5 rounded shadow-lg shadow-blue-500/20 tracking-wider">ROI</span>
                           <h4 className="font-bold text-slate-200">(%)</h4>
                        </div>
                        <p className="text-sm text-slate-400 mb-3">É o multiplicador de dinheiro. Foco total do investidor/revendedor.</p>
                        <div className="bg-slate-900/80 p-3 rounded-r-lg border-l-4 border-blue-500">
                           <p className="text-white text-sm italic font-medium">"Para cada R$ 1,00 que investi comprando, quantos reais voltaram?"</p>
                        </div>
                     </div>

                 </div>
               </div>
            </Card>

            {/* Explicação da Estratégia */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card className="p-5 bg-blue-900/20 border-l-4 border-blue-500">
                <h3 className="font-bold text-blue-300 mb-2 flex items-center gap-2">
                  <ShoppingBag className="w-4 h-4" /> Varejo (Kits 4 a 8)
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Ao cobrar preço cheio no Kit com 2, você força o cliente a ver valor no Kit com 4 (R$ 44,90/un). A "dor" de pagar R$ 49,90 empurra a venda para cima.
                </p>
              </Card>
              <Card className="p-5 bg-purple-900/20 border-l-4 border-purple-500">
                <h3 className="font-bold text-purple-300 mb-2 flex items-center gap-2">
                  <DollarSign className="w-4 h-4" /> Super Distribuidor (100un)
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Comprar a R$ 30,00 e vender a R$ 49,90 dá R$ 19,90 de lucro por unidade. Em 100 unidades, são **R$ 1.990 de lucro**. O ROI é absurdo (66%).
                </p>
              </Card>
            </div>
          </div>

          {/* Visual Preview Dark */}
          <div className="lg:col-span-1">
             <div className="sticky top-6 space-y-6">
               
               {/* Preview Consumidor */}
               <div>
                 <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">Site (Consumidor)</h3>
                 
                 {/* Card Preço Cheio (Kit 2) */}
                   {tiers.length > 0 && (
                     <Card className="border border-red-500/30 p-4 bg-red-900/10 mb-4 opacity-80">
                        <div className="flex justify-between items-center">
                          <h4 className="font-medium text-red-300">Kit Inicial ({tiers[0].qty} un)</h4>
                        </div>
                        <div className="flex items-baseline gap-2 mt-1">
                            <span className="text-lg font-bold text-slate-200">{formatCurrency(tiers[0].total)}</span>
                            <span className="text-xs text-red-400">({formatCurrency(tiers[0].unitPrice)}/un)</span>
                        </div>
                     </Card>
                   )}

                  {tiers.length > 1 && (
                    <div className="relative transform hover:scale-105 transition-transform duration-300">
                       <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                          <span className="bg-orange-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg border border-orange-500 uppercase tracking-wide">
                            Mais Popular
                          </span>
                       </div>
                       <Card className="border-2 border-orange-500/50 p-4 bg-orange-900/10">
                          <h4 className="font-bold text-slate-100 text-center mb-2">Kit {tiers[1].qty} Unidades</h4>
                          <div className="text-center mb-3">
                             <span className="block text-2xl font-bold text-emerald-400">{formatCurrency(tiers[1].total)}</span>
                             <span className="text-xs text-slate-400">Cai para {formatCurrency(tiers[1].unitPrice)}/unid</span>
                             <span className="block text-xs text-green-400 mt-1 font-bold">Economize {formatCurrency(tiers[1].savings)}</span>
                          </div>
                          <button className="w-full bg-orange-600 hover:bg-orange-500 text-white font-bold py-2 rounded shadow transition-colors text-sm">
                            COMPRAR
                          </button>
                       </Card>
                    </div>
                  )}
               </div>

               {/* Preview Revenda */}
               <div>
                 <h3 className="text-sm font-bold text-teal-500 uppercase tracking-wider mb-4 border-t border-slate-700 pt-4">Área de Membros/Revenda</h3>
                 {tiers.length > 6 && (
                   <Card className="border-2 border-purple-500/50 p-4 bg-purple-900/10 relative overflow-hidden">
                       <div className="absolute top-0 right-0 bg-purple-600 text-white text-[10px] font-bold px-2 py-1 rounded-bl">
                          SUPER OFERTA
                       </div>
                       <div className="flex justify-between items-center mb-2">
                          <Badge color="purple">Distribuidor Master</Badge>
                       </div>
                       <h4 className="font-bold text-slate-100 text-lg">Lote {tiers[6].qty} Unidades</h4>
                       <div className="space-y-3 mt-3 text-sm">
                          <div className="flex justify-between items-center bg-slate-800/50 p-2 rounded">
                             <span className="text-slate-400">Custo UN:</span>
                             <span className="text-yellow-400 font-bold text-lg">{formatCurrency(tiers[6].unitPrice)}</span>
                          </div>
                          <div className="flex justify-between text-slate-400">
                             <span>Investimento:</span>
                             <span className="text-slate-200">{formatCurrency(tiers[6].total)}</span>
                          </div>
                          <div className="flex justify-between text-green-300 font-bold border-t border-purple-500/30 pt-2">
                             <span>Lucro Projetado:</span>
                             <span className="text-lg">{formatCurrency(tiers[6].resaleProfit)}</span>
                          </div>
                       </div>
                       <button className="w-full mt-3 bg-purple-600 hover:bg-purple-500 text-white font-bold py-3 rounded-lg transition-colors text-sm shadow-lg shadow-purple-900/50">
                         QUERO LUCRAR AGORA
                       </button>
                   </Card>
                 )}
               </div>

             </div>
          </div>

        </div>
      </div>
    </div>
  );
}
