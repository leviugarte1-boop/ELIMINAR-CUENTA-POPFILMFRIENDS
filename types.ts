import { LucideIcon } from 'lucide-react';

export interface StepData {
  id: number;
  title: string;
  description: string;
  icon: LucideIcon;
  visualComponent?: React.ReactNode;
}