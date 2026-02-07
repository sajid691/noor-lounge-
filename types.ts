import { LucideIcon } from 'lucide-react';

export interface NavItem {
  label: string;
  href: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface MenuItem {
  title: string;
  description: string;
  image: string;
  category: string;
}

export interface Review {
  name: string;
  rating: number;
  text: string;
  source: string;
}
