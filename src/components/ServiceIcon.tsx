import React from 'react';
import {
  Building,
  Building2,
  Car,
  CarFront,
  Droplets,
  Dumbbell,
  GraduationCap,
  Grid2x2,
  Grid3x3,
  HardHat,
  Home,
  Hospital,
  Landmark,
  ShieldPlus,
  SlidersHorizontal,
  Sparkles,
  Utensils,
  Warehouse,
  Wrench,
} from 'lucide-react';
import { ServiceItem } from '../types';

interface ServiceIconProps {
  name: ServiceItem['iconName'];
  className?: string;
}

export const ServiceIcon: React.FC<ServiceIconProps> = ({
  name,
  className = 'w-5 h-5',
}) => {
  switch (name) {
    case 'Building2':
      return <Building2 className={className} />;
    case 'GraduationCap':
      return <GraduationCap className={className} />;
    case 'Dumbbell':
      return <Dumbbell className={className} />;
    case 'Utensils':
      return <Utensils className={className} />;
    case 'Warehouse':
      return <Warehouse className={className} />;
    case 'Hospital':
      return <Hospital className={className} />;
    case 'Building':
      return <Building className={className} />;
    case 'Landmark':
      return <Landmark className={className} />;
    case 'HardHat':
      return <HardHat className={className} />;
    case 'Car':
      return <Car className={className} />;
    case 'CarFront':
      return <CarFront className={className} />;
    case 'Home':
      return <Home className={className} />;
    case 'Grid2x2':
      return <Grid2x2 className={className} />;
    case 'Grid3x3':
      return <Grid3x3 className={className} />;
    case 'Droplets':
      return <Droplets className={className} />;
    case 'Sparkles':
      return <Sparkles className={className} />;
    case 'ShieldPlus':
      return <ShieldPlus className={className} />;
    case 'SlidersHorizontal':
      return <SlidersHorizontal className={className} />;
    case 'Wrench':
      return <Wrench className={className} />;
    default:
      return <Building2 className={className} />;
  }
};
