import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full py-8 mt-12 border-t border-slate-800 bg-pop-dark text-center">
      <div className="max-w-4xl mx-auto px-4">
        <p className="text-slate-500 text-sm">
          © {new Date().getFullYear()} PopFilmFriends. Todos los derechos reservados.
        </p>
        <p className="text-slate-600 text-xs mt-2">
          Si tienes problemas con este proceso, contacta a <a href="mailto:popfilmfriends@gmail.com" className="text-pop-primary hover:underline">popfilmfriends@gmail.com</a>
        </p>
      </div>
    </footer>
  );
};