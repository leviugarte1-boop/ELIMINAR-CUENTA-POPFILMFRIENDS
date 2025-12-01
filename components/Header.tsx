import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-pop-dark/95 border-b border-slate-800 shadow-lg">
      <div className="max-w-4xl mx-auto px-6 h-24 flex items-center justify-between">
        <div className="flex flex-col justify-center items-start">
          {/* Logotipo actualizado con la imagen proporcionada */}
          <img 
            src="https://i.imgur.com/5FEDy5E.png" 
            alt="PopFilmFriends Logo" 
            className="h-10 md:h-12 object-contain mb-1"
          />
          <p className="text-xs md:text-sm text-slate-400 font-normal tracking-wide pl-1">
            Tu red social de cine y series.
          </p>
        </div>
        <nav>
          <a 
            href="https://popfilmfriends.netlify.app" 
            className="text-sm font-medium text-slate-400 hover:text-white transition-colors flex items-center gap-2"
          >
            {/* Opcional: Icono de flecha atrás si se desea, por ahora solo texto como se pidió */}
            Volver
          </a>
        </nav>
      </div>
    </header>
  );
};