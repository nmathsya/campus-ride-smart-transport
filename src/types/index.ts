export type UserRole = 'student' | 'driver' | 'staff' | 'admin';

export type AccountStatus = 'pending_verification' | 'verified' | 'suspended' | 'rejected';

export interface UserProfile {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
  status: AccountStatus;
  phone?: string;
  avatar_url?: string;
  created_at: string;
  updated_at: string;
}

export interface StudentProfile extends UserProfile {
  student_id: string;
  department: string;
  batch: string;
  emergency_contact: string;
  preferred_route_id?: string;
  preferred_stop_id?: string;
}

export interface DriverProfile extends UserProfile {
  license_number: string;
  license_expiry: string;
  assigned_vehicle_id?: string;
  assigned_route_id?: string;
  rating: number;
  total_trips: number;
  is_on_duty: boolean;
}

export type VehicleStatus = 'active' | 'maintenance' | 'out_of_service' | 'inactive';

export interface Vehicle {
  id: string;
  bus_number: string; // e.g. "Bus 12"
  registration_number: string; // e.g. "MH-12-CR-4501"
  capacity: number;
  model: string;
  fuel_type: 'Diesel' | 'Electric' | 'CNG';
  status: VehicleStatus;
  current_driver_id?: string;
  current_route_id?: string;
  insurance_expiry: string;
  permit_expiry: string;
  last_serviced_at: string;
}

export interface Stop {
  id: string;
  stop_name: string;
  landmark: string;
  latitude: number;
  longitude: number;
  zone: string;
}

export interface RouteStop {
  id: string;
  route_id: string;
  stop_id: string;
  stop_sequence: number;
  scheduled_offset_mins: number; // minutes from route origin departure
  stop_name: string;
  latitude: number;
  longitude: number;
}

export interface Route {
  id: string;
  route_number: string; // e.g. "Route 4"
  route_name: string; // e.g. "North Campus & Tech Park Express"
  description: string;
  color: string; // hex color for polyline
  origin: string;
  destination: string;
  is_active: boolean;
  operating_days: string[]; // ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  departure_times: string[]; // ['07:30', '08:15', '09:00', '15:30', '17:15', '18:30']
  total_distance_km: number;
  estimated_duration_mins: number;
  stops: RouteStop[];
  assigned_buses?: string[];
}

export interface Schedule {
  id: string;
  route_id: string;
  route_name: string;
  departure_time: string;
  direction: 'inbound' | 'outbound';
  bus_id: string;
  bus_number: string;
  driver_id: string;
  driver_name: string;
  operating_days: string[];
}

export type TripStatus = 'scheduled' | 'in_progress' | 'completed' | 'cancelled' | 'delayed';

export interface Trip {
  id: string;
  route_id: string;
  vehicle_id: string;
  driver_id: string;
  start_time: string;
  end_time?: string;
  status: TripStatus;
  current_stop_id?: string;
  next_stop_id?: string;
  delay_minutes: number;
  delay_reason?: string;
  passenger_count: number;
}

export interface TripMovementPoint {
  timestamp: string;
  latitude: number;
  longitude: number;
  speed_kmh: number;
  heading: number;
  current_stop_index?: number;
}

export interface TripHistoryEntry {
  trip_id: string;
  route_id: string;
  vehicle_id: string;
  driver_id: string;
  start_time: string;
  end_time?: string;
  status: 'in_progress' | 'completed';
  movement_count: number;
  movements: TripMovementPoint[];
}
export interface BusLocation {
  id: string;
  trip_id: string;
  vehicle_id: string;
  bus_number: string;
  route_id: string;
  route_name: string;
  latitude: number;
  longitude: number;
  speed_kmh: number;
  heading: number; // 0-360 degrees
  timestamp: string;
  is_active: boolean;
  status: 'on_time' | 'approaching' | 'delayed' | 'stale' | 'offline';
  delay_minutes: number;
  current_stop_index?: number;
}

export type PassStatus = 'active' | 'pending' | 'expired' | 'revoked' | 'suspended';

export interface BusPass {
  id: string;
  student_id: string;
  student_name: string;
  student_number: string; // College Admission / Roll No.
  department: string;
  route_id: string;
  route_name: string;
  qr_code_token: string;
  valid_from: string;
  valid_until: string;
  status: PassStatus;
  issued_by: string;
  issued_at: string;
  photo_url?: string;
}

export interface PassApplication {
  id: string;
  student_id: string;
  student_name: string;
  student_number: string;
  department: string;
  route_id: string;
  route_name: string;
  semester: string;
  document_name?: string;
  emergency_contact: string;
  status: 'pending' | 'approved' | 'rejected';
  review_notes?: string;
  reviewed_by?: string;
  reviewed_at?: string;
  created_at: string;
}

export interface Notification {
  id: string;
  user_id: string;
  title: string;
  message: string;
  type: 'eta' | 'delay' | 'pass' | 'emergency' | 'announcement' | 'system';
  is_read: boolean;
  created_at: string;
  link?: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  priority: 'normal' | 'important' | 'urgent';
  audience: 'all' | 'students' | 'drivers' | 'staff';
  created_by: string;
  created_at: string;
  expires_at?: string;
}

export type IncidentCategory = 'delay' | 'safety' | 'cleanliness' | 'equipment' | 'route_error' | 'sos' | 'other';
export type IncidentPriority = 'low' | 'medium' | 'high' | 'critical';
export type IncidentStatus = 'open' | 'investigating' | 'resolved' | 'dismissed';

export interface Incident {
  id: string;
  reference_number: string; // e.g. "CR-INC-2026-081"
  reporter_id: string;
  reporter_name: string;
  reporter_role: UserRole;
  category: IncidentCategory;
  priority: IncidentPriority;
  description: string;
  bus_id?: string;
  bus_number?: string;
  route_id?: string;
  route_name?: string;
  latitude?: number;
  longitude?: number;
  status: IncidentStatus;
  staff_response?: string;
  resolved_at?: string;
  created_at: string;
}

export interface LostAndFoundItem {
  id: string;
  reference_number: string;
  reporter_id: string;
  reporter_name: string;
  item_type: 'lost' | 'found';
  title: string;
  category: string;
  description: string;
  bus_id?: string;
  bus_number?: string;
  route_id?: string;
  route_name?: string;
  date_reported: string;
  status: 'open' | 'claimed' | 'resolved';
  contact_info: string;
  created_at: string;
}

export interface MaintenanceRecord {
  id: string;
  vehicle_id: string;
  vehicle_reg: string;
  maintenance_type: 'Scheduled Service' | 'Brake Inspection' | 'Tire Replacement' | 'Engine Repair' | 'AC Service';
  description: string;
  cost: number;
  serviced_at: string;
  next_service_due: string;
  performed_by: string;
  status: 'completed' | 'in_progress' | 'scheduled';
}

export interface AuditLog {
  id: string;
  user_id: string;
  user_email: string;
  user_role: string;
  action: string;
  entity: string;
  entity_id: string;
  details: string;
  timestamp: string;
}
