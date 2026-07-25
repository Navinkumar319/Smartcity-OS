export interface City {
  id: string;
  name: string;
  country: string;
  state: string;
  population: number;
  area: number;
  timezone: string;
  coordinates: { lat: number; lng: number };
  mayor: string;
  established: number;
}

export interface MetricCard {
  id: string;
  title: string;
  value: string | number;
  unit?: string;
  change: number;
  changeType: 'increase' | 'decrease' | 'neutral';
  status: 'good' | 'warning' | 'critical' | 'info';
  icon: string;
  color: string;
}

export interface Alert {
  id: string;
  type: 'critical' | 'warning' | 'info' | 'success';
  category: string;
  title: string;
  description: string;
  timestamp: string;
  location: string;
  resolved: boolean;
  priority: 'high' | 'medium' | 'low';
}

export interface TrafficData {
  id: string;
  roadName: string;
  density: number;
  speed: number;
  status: 'clear' | 'moderate' | 'heavy' | 'blocked';
  accidents: number;
  lastUpdated: string;
}

export interface WaterData {
  reservoirLevel: number;
  consumption: number;
  quality: number;
  leaks: number;
  coverage: number;
  pressure: number;
  ph: number;
  turbidity: number;
}

export interface PowerData {
  consumption: number;
  generation: number;
  solarOutput: number;
  gridHealth: number;
  outages: number;
  transformers: { total: number; active: number; faulty: number };
  streetLights: { total: number; active: number };
}

export interface EnvironmentData {
  aqi: number;
  temperature: number;
  humidity: number;
  rainfall: number;
  windSpeed: number;
  co2: number;
  noisePollution: number;
  uvIndex: number;
  weatherCondition: string;
}

export interface HealthcareData {
  hospitals: number;
  totalBeds: number;
  availableBeds: number;
  ambulances: { total: number; active: number };
  emergencyCases: number;
  doctors: number;
  nurses: number;
  icuBeds: { total: number; available: number };
}

export interface EmergencyData {
  fireStations: number;
  policeStations: number;
  activeCalls: number;
  rescueTeams: number;
  fireUnits: { total: number; active: number };
  policeUnits: { total: number; active: number };
  disasterAlerts: number;
  floodRisk: 'low' | 'medium' | 'high';
}

export interface WasteData {
  totalBins: number;
  fullBins: number;
  collectionEfficiency: number;
  trucks: { total: number; active: number };
  recyclingRate: number;
  dailyWaste: number;
  overflowAlerts: number;
}

export interface Notification {
  id: string;
  type: 'alert' | 'info' | 'success' | 'warning';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  category: string;
  icon: string;
}

export interface ChartDataPoint {
  name: string;
  value: number;
  value2?: number;
  value3?: number;
}

export interface MapMarker {
  id: string;
  type: 'hospital' | 'police' | 'school' | 'bus_stop' | 'waste' | 'electric' | 'water' | 'accident' | 'fire' | 'traffic';
  name: string;
  x: number;
  y: number;
  status: 'active' | 'inactive' | 'alert';
  details: Record<string, string | number>;
}

export interface Complaint {
  id: string;
  citizen: string;
  type: string;
  description: string;
  status: 'pending' | 'in_progress' | 'resolved' | 'rejected';
  priority: 'high' | 'medium' | 'low';
  submittedAt: string;
  resolvedAt?: string;
  ward: string;
}

export interface InfrastructureItem {
  id: string;
  name: string;
  type: 'road' | 'bridge' | 'building' | 'park' | 'streetlight' | 'construction';
  status: 'good' | 'fair' | 'poor' | 'critical' | 'under_maintenance';
  condition: number;
  lastInspection: string;
  nextMaintenance: string;
  location: string;
  budget: number;
}

export interface AIInsight {
  id: string;
  severity: 'critical' | 'warning' | 'info' | 'success';
  category: string;
  title: string;
  description: string;
  recommendation: string;
  confidence: number;
  timestamp: string;
  metric: string;
  value: number;
  threshold: number;
}

export interface DashboardWidget {
  id: string;
  title: string;
  type: 'stat' | 'chart' | 'table' | 'map' | 'alerts';
  size: 'small' | 'medium' | 'large';
  position: { x: number; y: number };
  visible: boolean;
  component: string;
}

export interface Report {
  id: string;
  title: string;
  type: 'daily' | 'weekly' | 'monthly' | 'annual';
  generatedAt: string;
  period: string;
  sections: string[];
  size: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar: string;
  city: string;
  lastLogin: string;
  department: string;
}

export type ThemeMode = 'light' | 'dark';

export type ModulePath =
  | 'overview'
  | 'transportation'
  | 'water'
  | 'electricity'
  | 'waste'
  | 'environment'
  | 'healthcare'
  | 'emergency'
  | 'citizens'
  | 'infrastructure'
  | 'analytics'
  | 'reports'
  | 'ai-insights'
  | 'map'
  | 'custom'
  | 'settings';
