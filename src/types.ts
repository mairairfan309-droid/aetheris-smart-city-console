/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type PageId =
  | 'home'
  | 'about'
  | 'services'
  | 'analytics'
  | 'ai-monitoring'
  | 'traffic'
  | 'sustainability'
  | 'emergency'
  | 'blog'
  | 'contact'
  | 'faq'
  | 'pricing'
  | 'team'
  | 'preview';

export type AlertSeverity = 'critical' | 'warning' | 'alert' | 'info';

export interface UrbanAlert {
  id: string;
  title: string;
  category: string;
  severity: AlertSeverity;
  region: string;
  timestamp: string;
  message: string;
  status: 'active' | 'mitigated' | 'resolved';
  respondersDispatched: boolean;
}

export interface MetricCard {
  label: string;
  value: string;
  change: string;
  isPositive: boolean;
  sparkline: number[];
  unit?: string;
}

export interface SmartService {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  category: 'security' | 'energy' | 'mobility' | 'civic';
  status: 'operational' | 'optimized' | 'maintenance';
  efficiencyValue: number;
  iconName: string;
}

export interface BlogPost {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: string;
  date: string;
  author: string;
  authorRole: string;
  readTime: string;
  imageSeed: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'ai' | 'security' | 'sustainability' | 'sovereignty';
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  division: string;
  bio: string;
  efficiencyRating: string;
  avatarSeed: string;
  status: 'online' | 'on-mission' | 'standby';
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  billing: string;
  description: string;
  features: string[];
  isPopular: boolean;
  nodeLimit: string;
  encryption: string;
}

export interface SystemAnalystLog {
  id: string;
  timestamp: string;
  category: 'AI_AGENT' | 'SENSORS' | 'MOBILITY' | 'ENVIRONMENT' | 'CYBER_SEC';
  message: string;
  severity: 'low' | 'medium' | 'high';
}

export type ConsoleColorPalette = 'cyan' | 'blue' | 'purple' | 'emerald' | 'crimson';
