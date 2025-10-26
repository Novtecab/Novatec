
import React from 'react';

export interface Job {
    id: number;
    title: string;
    location: string;
    type: string;
    description: string;
    responsibilities: string[];
    qualifications: string[];
}

export interface ServicePackage {
  name: string;
  description: string;
  price: number;
  features: string[];
  isMostPopular?: boolean;
}

export interface Service {
  id: number;
  icon: React.ReactNode;
  title: string;
  description: string;
  packages: ServicePackage[];
}

export interface CartItem extends Service {
  selectedPackage: ServicePackage;
  quantity: number;
  cartId: string;
}

export interface DeliveryOption {
  id: string;
  name: string;
  duration: string;
  price: number;
}
