import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle } from 'lucide-react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { StepCard } from './components/StepCard';
import { DELETION_STEPS } from './constants';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-pop-dark flex flex-col font-sans selection:bg-pop-primary selection:text-white">
      <Header />

      <main className="flex-1 w-full max-w-3xl mx-auto px-4 py-12 md:py-20">
        
        {/* Hero Section */}
        <section className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-900/30 border border-red-500/30 text-red-400 text-sm font-medium mb-6"
          >
            <AlertCircle size={16} />
            <span>Zona de Gestión de Cuenta</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight"
          >
            Cómo eliminar tu cuenta de <span className="text-white block md:inline">PopFilmFriends</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-lg text-slate-400 max-w-2xl mx-auto"
          >
            Lamentamos que te vayas. Sigue esta guía paso a paso para eliminar permanentemente tu cuenta y tus datos de nuestra base de datos.
          </motion.p>
        </section>

        {/* Steps Container */}
        <div className="space-y-8 relative">
          
          {/* Vertical connector line for desktop */}
          <div className="absolute left-8 md:left-12 top-0 bottom-0 w-0.5 bg-slate-800 -z-10 hidden md:block" />

          {DELETION_STEPS.map((step, index) => (
            <StepCard key={step.id} step={step} index={index} />
          ))}

        </div>

        {/* Warning Box */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 p-6 bg-yellow-900/10 border border-yellow-700/30 rounded-xl"
        >
          <h3 className="text-yellow-500 font-bold text-lg mb-2">Nota Importante</h3>
          <p className="text-yellow-200/80 text-sm">
            Una vez completado el paso 5, el sistema borrará inmediatamente tus datos de la base de datos, eliminará tu autenticación y te redirigirá fuera de la aplicación. Esta acción no se puede deshacer.
          </p>
        </motion.div>

      </main>

      <Footer />
    </div>
  );
};

export default App;