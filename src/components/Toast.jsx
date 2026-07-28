import React from 'react';
import { useShop } from '../context/ShopContext';
import { CheckCircle, AlertCircle, Info, Sparkles } from 'lucide-react';

export default function Toast() {
  const { toast } = useShop();

  if (!toast) return null;

  const icons = {
    success: <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />,
    error: <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />,
    info: <Info className="w-5 h-5 text-orange-400 shrink-0" />
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-slideUp">
      <div className="bg-zinc-950 text-white px-5 py-3.5 rounded-2xl shadow-2xl border border-orange-500/40 backdrop-blur-md flex items-center gap-3 max-w-sm">
        {icons[toast.type] || <Sparkles className="w-5 h-5 text-orange-400 shrink-0" />}
        <span className="text-xs font-bold tracking-wide leading-tight">
          {toast.message}
        </span>
      </div>
    </div>
  );
}
