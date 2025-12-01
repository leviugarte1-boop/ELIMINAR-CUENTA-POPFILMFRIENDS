import React from 'react';
import { Settings, User, Trash2, AlertTriangle } from 'lucide-react';

// Step 1: Profile Tab
export const ProfileTabMockup = () => (
  <div className="flex justify-around items-center bg-pop-dark p-2 rounded-full w-full max-w-xs mx-auto border border-slate-700 opacity-80">
    <div className="p-2"><div className="w-5 h-5 rounded-full bg-slate-600"></div></div>
    <div className="p-2"><div className="w-5 h-5 rounded-full bg-slate-600"></div></div>
    <div className="p-2 bg-pop-primary/20 rounded-full text-pop-primary">
      <User size={20} />
      <div className="h-1 w-full bg-pop-primary mt-1 rounded-full"></div>
    </div>
  </div>
);

// Step 2: Settings Gear
export const HeaderMockup = () => (
  <div className="flex justify-between items-center bg-pop-dark p-3 rounded-lg border border-slate-700 w-full">
    <div className="flex items-center gap-2">
      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-indigo-500"></div>
      <div className="space-y-1">
        <div className="w-20 h-2 bg-slate-500 rounded"></div>
        <div className="w-12 h-1.5 bg-slate-600 rounded"></div>
      </div>
    </div>
    <div className="p-2 bg-slate-800 rounded-full border border-slate-600 animate-pulse text-white">
      <Settings size={18} />
    </div>
  </div>
);

// Step 3: Danger Zone
export const DangerZoneMockup = () => (
  <div className="border border-red-500/50 bg-red-950/10 rounded-lg p-4 w-full">
    <h4 className="text-red-500 font-bold flex items-center gap-2 mb-2 text-sm">
      <AlertTriangle size={16} /> Zona de Peligro
    </h4>
    <p className="text-slate-400 text-xs mb-3">Acciones irreversibles para tu cuenta.</p>
  </div>
);

// Step 4: Button
export const DeleteButtonMockup = () => (
  <div className="w-full">
    <button className="w-full py-2 px-4 bg-transparent border border-red-600 text-red-500 rounded hover:bg-red-600 hover:text-white transition-colors font-semibold text-sm flex items-center justify-center gap-2">
      <Trash2 size={16} />
      Eliminar mi cuenta
    </button>
  </div>
);

// Step 5: Final Confirm
export const FinalConfirmMockup = () => (
  <div className="bg-pop-card p-4 rounded-lg border border-slate-600 text-center space-y-3">
    <p className="text-white font-bold text-sm">¿Estás completamente seguro?</p>
    <button className="w-full py-3 px-4 bg-red-600 text-white font-bold rounded shadow-lg shadow-red-900/50 text-xs sm:text-sm animate-pulse">
      SÍ, ELIMINAR CUENTA PERMANENTEMENTE
    </button>
  </div>
);