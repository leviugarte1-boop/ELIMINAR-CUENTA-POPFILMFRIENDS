import React from 'react';
import { motion } from 'framer-motion';
import { StepData } from '../types';

interface StepCardProps {
  step: StepData;
  index: number;
}

export const StepCard: React.FC<StepCardProps> = ({ step, index }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative flex flex-col md:flex-row gap-6 bg-pop-card border border-slate-700 rounded-2xl p-6 md:p-8 shadow-xl hover:shadow-2xl hover:border-pop-primary/30 transition-all duration-300"
    >
      {/* Number Badge */}
      <div className="absolute -top-4 -left-4 w-10 h-10 bg-pop-primary text-white font-bold rounded-full flex items-center justify-center shadow-lg z-10">
        {step.id}
      </div>

      {/* Icon Section */}
      <div className="flex-shrink-0 flex items-start justify-center md:justify-start">
        <div className="p-4 bg-slate-800 rounded-xl text-pop-accent">
          <step.icon size={32} />
        </div>
      </div>

      {/* Content Section */}
      <div className="flex-1 space-y-4">
        <div>
          <h3 className="text-xl md:text-2xl font-bold text-white mb-2">{step.title}</h3>
          <p className="text-slate-300 leading-relaxed text-lg">{step.description}</p>
        </div>

        {/* Visual Mockup (if exists) */}
        {step.visualComponent && (
          <div className="mt-4 p-4 bg-black/40 rounded-lg border border-slate-700 overflow-hidden">
             <div className="text-xs text-slate-500 uppercase tracking-wider mb-2 font-semibold">Previsualización</div>
             {step.visualComponent}
          </div>
        )}
      </div>
    </motion.div>
  );
};