import React from 'react';
import { User, Settings, AlertTriangle, Trash2, ShieldAlert } from 'lucide-react';
import { StepData } from './types';
import { 
  ProfileTabMockup, 
  HeaderMockup, 
  DangerZoneMockup, 
  DeleteButtonMockup, 
  FinalConfirmMockup 
} from './components/VisualMockups';

export const DELETION_STEPS: StepData[] = [
  {
    id: 1,
    title: "Ir al Perfil",
    description: "Abre la aplicación PopFilmFriends y navega a la pestaña \"Perfil\" situada en el menú de navegación inferior.",
    icon: User,
    visualComponent: <ProfileTabMockup />
  },
  {
    id: 2,
    title: "Abrir Ajustes",
    description: "En la cabecera de tu perfil, justo a la derecha de tu nombre y biografía, verás un icono de engranaje (⚙️). Púlsalo para entrar.",
    icon: Settings,
    visualComponent: <HeaderMockup />
  },
  {
    id: 3,
    title: "Zona de Peligro",
    description: "Se abrirá la ventana \"Ajustes de Cuenta\". Desliza hacia abajo del todo hasta encontrar un recuadro con borde rojo titulado \"Zona de Peligro\".",
    icon: AlertTriangle,
    visualComponent: <DangerZoneMockup />
  },
  {
    id: 4,
    title: "Solicitar Eliminación",
    description: "Dentro del recuadro rojo, pulsa el botón que dice \"Eliminar mi cuenta\".",
    icon: Trash2,
    visualComponent: <DeleteButtonMockup />
  },
  {
    id: 5,
    title: "Confirmación Definitiva",
    description: "Por tu seguridad, aparecerá un mensaje preguntando \"¿Estás completamente seguro?\". Debes pulsar el botón rojo intenso que dice \"SÍ, ELIMINAR CUENTA PERMANENTEMENTE\".",
    icon: ShieldAlert,
    visualComponent: <FinalConfirmMockup />
  }
];