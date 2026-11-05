import {
  UserProfile,
  StudentProfile,
  DriverProfile,
  Vehicle,
  Route,
  Stop,
  RouteStop,
  Schedule,
  Trip,
  TripHistoryEntry,
  TripMovementPoint,
  BusLocation,
  BusPass,
  PassApplication,
  Notification,
  Announcement,
  Incident,
  LostAndFoundItem,
  MaintenanceRecord,
  AuditLog
} from '../types';

// Storage keys
const STORAGE_PREFIX = 'campus_ride_';
const KEYS = {
  PROFILES: `${STORAGE_PREFIX}profiles`,
  STUDENTS: `${STORAGE_PREFIX}students`,
  DRIVERS: `${STORAGE_PREFIX}drivers`,
  VEHICLES: `${STORAGE_PREFIX}vehicles`,
  ROUTES: `${STORAGE_PREFIX}routes`,
  SCHEDULES: `${STORAGE_PREFIX}schedules`,
  TRIPS: `${STORAGE_PREFIX}trips`,
  TRIP_HISTORY: `${STORAGE_PREFIX}trip_history`,
  LOCATIONS: `${STORAGE_PREFIX}locations`,
  PASSES: `${STORAGE_PREFIX}passes`,
  PASS_APPLICATIONS: `${STORAGE_PREFIX}pass_applications`,
  NOTIFICATIONS: `${STORAGE_PREFIX}notifications`,
  ANNOUNCEMENTS: `${STORAGE_PREFIX}announcements`,
  INCIDENTS: `${STORAGE_PREFIX}incidents`,
  LOST_FOUND: `${STORAGE_PREFIX}lost_found`,
  MAINTENANCE: `${STORAGE_PREFIX}maintenance`,
  AUDIT_LOGS: `${STORAGE_PREFIX}audit_logs`,
  CURRENT_USER: `${STORAGE_PREFIX}current_user`,
  FAVORITES: `${STORAGE_PREFIX}favorites`,
  DEMO_VERSION: `${STORAGE_PREFIX}demo_version`,
  INCIDENT_SEQUENCE: `${STORAGE_PREFIX}incident_sequence`,
};

// Initial Seed Data for realistic campus mobility experience
const INITIAL_PROFILES: UserProfile[] = [
  {
    id: 'user-student-1',
    email: 'student@campus.edu',
    full_name: 'Mathsya N',
    role: 'student',
    status: 'verified',
    created_at: '2026-08-10T09:00:00Z',
    updated_at: '2026-10-15T10:00:00Z'
  },
  {
    id: 'user-driver-1',
    email: 'driver@campus.edu',
    full_name: 'Marcus Vance',
    role: 'driver',
    status: 'verified',
    phone: '+1 (512) 555-0188',
    avatar_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    created_at: '2026-05-15T08:30:00Z',
    updated_at: '2026-10-15T08:00:00Z'
  },
  {
    id: 'user-staff-1',
    email: 'staff@campus.edu',
    full_name: 'Elena Rostova',
    role: 'staff',
    status: 'verified',
    phone: '+1 (512) 555-0199',
    avatar_url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    created_at: '2026-01-20T10:00:00Z',
    updated_at: '2026-10-15T09:30:00Z'
  },
  {
    id: 'user-admin-1',
    email: 'admin@campus.edu',
    full_name: 'Dr. Arthur Vance',
    role: 'admin',
    status: 'verified',
    phone: '+1 (512) 555-0100',
    avatar_url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    created_at: '2025-11-01T08:00:00Z',
    updated_at: '2026-10-15T09:00:00Z'
  }
];

const INITIAL_STUDENTS: StudentProfile[] = [
  {
    ...INITIAL_PROFILES[0],
    student_id: '',
    department: 'Student profile',
    batch: '',
    emergency_contact: '',
    preferred_route_id: 'route-1',
    preferred_stop_id: 'stop-1-1'
  }
];

const INITIAL_DRIVERS: DriverProfile[] = [
  {
    ...INITIAL_PROFILES[1],
    license_number: 'CDL-TX-8821940',
    license_expiry: '2028-11-30',
    assigned_vehicle_id: 'veh-1',
    assigned_route_id: 'route-1',
    rating: 4.9,
    total_trips: 1248,
    is_on_duty: true
  }
];

const INITIAL_VEHICLES: Vehicle[] = [
  {
    id: 'veh-1',
    bus_number: 'Bus 12',
    registration_number: 'TX-492-CRD',
    capacity: 42,
    model: 'BYD K9 Electric 40-Seat',
    fuel_type: 'Electric',
    status: 'active',
    current_driver_id: 'user-driver-1',
    current_route_id: 'route-1',
    insurance_expiry: '2027-06-30',
    permit_expiry: '2027-08-15',
    last_serviced_at: '2026-09-28'
  },
  {
    id: 'veh-2',
    bus_number: 'Bus 08',
    registration_number: 'TX-218-CRD',
    capacity: 54,
    model: 'Volvo 7900 Hybrid Transit',
    fuel_type: 'Diesel',
    status: 'active',
    current_driver_id: undefined,
    current_route_id: 'route-2',
    insurance_expiry: '2027-04-20',
    permit_expiry: '2027-05-10',
    last_serviced_at: '2026-10-05'
  },
  {
    id: 'veh-3',
    bus_number: 'Bus 15',
    registration_number: 'TX-891-CRD',
    capacity: 40,
    model: 'Proterra ZX5 Max Low Floor',
    fuel_type: 'Electric',
    status: 'active',
    current_driver_id: undefined,
    current_route_id: 'route-3',
    insurance_expiry: '2027-09-12',
    permit_expiry: '2027-10-01',
    last_serviced_at: '2026-09-15'
  },
  {
    id: 'veh-4',
    bus_number: 'Bus 04',
    registration_number: 'TX-331-CRD',
    capacity: 48,
    model: 'Blue Bird All American Forward Engine',
    fuel_type: 'CNG',
    status: 'maintenance',
    current_driver_id: undefined,
    current_route_id: undefined,
    insurance_expiry: '2027-01-15',
    permit_expiry: '2027-02-01',
    last_serviced_at: '2026-10-12'
  }
];

const INITIAL_ROUTES: Route[] = [
  {
    id: 'route-1',
    route_number: 'Route 1',
    route_name: 'Proposed Demo Route A',
    description: 'Illustrative demonstration corridor around the SJBIT campus; not a published college bus route.',
    color: '#355CFF',
    origin: 'Proposed Demo Origin A',
    destination: 'Proposed Demo Destination A',
    is_active: true,
    operating_days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    departure_times: ['07:30', '08:00', '08:30', '09:00', '10:15', '12:00', '14:30', '16:00', '17:30', '18:45'],
    total_distance_km: 6.4,
    estimated_duration_mins: 18,
    assigned_buses: ['Bus 12'],
    stops: [
      {
        id: 'stop-1-1',
        route_id: 'route-1',
        stop_id: 'stop-ref-1',
        stop_sequence: 1,
        scheduled_offset_mins: 0,
        stop_name: 'Proposed Demo Stop A1 · SJBIT Main Gate',
        latitude: 12.9016,
        longitude: 77.4948
      },
      {
        id: 'stop-1-2',
        route_id: 'route-1',
        stop_id: 'stop-ref-2',
        stop_sequence: 2,
        scheduled_offset_mins: 4,
        stop_name: 'Proposed Demo Stop A2 · BGS Road Junction',
        latitude: 12.9004,
        longitude: 77.4954
      },
      {
        id: 'stop-1-3',
        route_id: 'route-1',
        stop_id: 'stop-ref-3',
        stop_sequence: 3,
        scheduled_offset_mins: 8,
        stop_name: 'Proposed Demo Stop A3 · Health City Link',
        latitude: 12.8991,
        longitude: 77.4963
      },
      {
        id: 'stop-1-4',
        route_id: 'route-1',
        stop_id: 'stop-ref-4',
        stop_sequence: 4,
        scheduled_offset_mins: 12,
        stop_name: 'Proposed Demo Stop A4 · Kengeri Campus Road',
        latitude: 12.8977,
        longitude: 77.4973
      },
      {
        id: 'stop-1-5',
        route_id: 'route-1',
        stop_id: 'stop-ref-5',
        stop_sequence: 5,
        scheduled_offset_mins: 15,
        stop_name: 'Proposed Demo Stop A5 · Vishnuvardhan Road',
        latitude: 12.8966,
        longitude: 77.4958
      },
      {
        id: 'stop-1-6',
        route_id: 'route-1',
        stop_id: 'stop-ref-6',
        stop_sequence: 6,
        scheduled_offset_mins: 18,
        stop_name: 'Proposed Demo Stop A6 · SJBIT South Gate',
        latitude: 12.8955,
        longitude: 77.4945
      }
    ]
  },
  {
    id: 'route-2',
    route_number: 'Route 2',
    route_name: 'Proposed Demo Route B',
    description: 'Illustrative demonstration corridor around nearby campus landmarks; not a published college bus route.',
    color: '#20A675',
    origin: 'Proposed Demo Origin B',
    destination: 'Proposed Demo Destination B',
    is_active: true,
    operating_days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    departure_times: ['07:45', '08:15', '08:45', '09:15', '11:00', '13:30', '15:15', '17:00'],
    total_distance_km: 5.2,
    estimated_duration_mins: 16,
    assigned_buses: ['Bus 08'],
    stops: [
      {
        id: 'stop-2-1',
        route_id: 'route-2',
        stop_id: 'stop-ref-20',
        stop_sequence: 1,
        scheduled_offset_mins: 0,
        stop_name: 'Proposed Demo Stop B1 · SJBIT North Gate',
        latitude: 12.8980,
        longitude: 77.4915
      },
      {
        id: 'stop-2-2',
        route_id: 'route-2',
        stop_id: 'stop-ref-21',
        stop_sequence: 2,
        scheduled_offset_mins: 4,
        stop_name: 'Proposed Demo Stop B2 · BGS Campus Road',
        latitude: 12.8992,
        longitude: 77.4932
      },
      {
        id: 'stop-2-3',
        route_id: 'route-2',
        stop_id: 'stop-ref-22',
        stop_sequence: 3,
        scheduled_offset_mins: 8,
        stop_name: 'Proposed Demo Stop B3 · Kengeri Link Road',
        latitude: 12.9008,
        longitude: 77.4960
      },
      {
        id: 'stop-2-4',
        route_id: 'route-2',
        stop_id: 'stop-ref-23',
        stop_sequence: 4,
        scheduled_offset_mins: 12,
        stop_name: 'Proposed Demo Stop B4 · Health City Junction',
        latitude: 12.8996,
        longitude: 77.4992
      },
      {
        id: 'stop-2-5',
        route_id: 'route-2',
        stop_id: 'stop-ref-24',
        stop_sequence: 5,
        scheduled_offset_mins: 16,
        stop_name: 'Proposed Demo Stop B5 · SJBIT East Gate',
        latitude: 12.8980,
        longitude: 77.5010
      }
    ]
  },
  {
    id: 'route-3',
    route_number: 'Route 3',
    route_name: 'Proposed Demo Route C',
    description: 'Illustrative demonstration corridor for future transit integration; not a published college bus route.',
    color: '#E9A23B',
    origin: 'Proposed Demo Origin C',
    destination: 'Proposed Demo Destination C',
    is_active: true,
    operating_days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    departure_times: ['06:45', '07:30', '08:15', '09:00', '12:30', '16:15', '17:45', '19:00'],
    total_distance_km: 7.8,
    estimated_duration_mins: 22,
    assigned_buses: ['Bus 15'],
    stops: [
      {
        id: 'stop-3-1',
        route_id: 'route-3',
        stop_id: 'stop-ref-31',
        stop_sequence: 1,
        scheduled_offset_mins: 0,
        stop_name: 'Proposed Demo Stop C1 · Kengeri Bus Link',
        latitude: 12.8938,
        longitude: 77.4938
      },
      {
        id: 'stop-3-2',
        route_id: 'route-3',
        stop_id: 'stop-ref-32',
        stop_sequence: 2,
        scheduled_offset_mins: 6,
        stop_name: 'Proposed Demo Stop C2 · Vishnuvardhan Road Link',
        latitude: 12.8956,
        longitude: 77.4970
      },
      {
        id: 'stop-3-3',
        route_id: 'route-3',
        stop_id: 'stop-ref-33',
        stop_sequence: 3,
        scheduled_offset_mins: 12,
        stop_name: 'Proposed Demo Stop C3 · BGS Health City Link',
        latitude: 12.8978,
        longitude: 77.5000
      },
      {
        id: 'stop-3-4',
        route_id: 'route-3',
        stop_id: 'stop-ref-34',
        stop_sequence: 4,
        scheduled_offset_mins: 22,
        stop_name: 'Proposed Demo Stop C4 · SJBIT West Approach',
        latitude: 12.9020,
        longitude: 77.5006
      }
    ]
  }
];

const INITIAL_SCHEDULES: Schedule[] = [
  {
    id: 'sched-1',
    route_id: 'route-1',
    route_name: 'Proposed Demo Route A',
    departure_time: '08:00 AM',
    direction: 'inbound',
    bus_id: 'veh-1',
    bus_number: 'Bus 12',
    driver_id: 'user-driver-1',
    driver_name: 'Marcus Vance',
    operating_days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
  },
  {
    id: 'sched-2',
    route_id: 'route-1',
    route_name: 'Proposed Demo Route A',
    departure_time: '08:30 AM',
    direction: 'inbound',
    bus_id: 'veh-1',
    bus_number: 'Bus 12',
    driver_id: 'user-driver-1',
    driver_name: 'Marcus Vance',
    operating_days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
  },
  {
    id: 'sched-3',
    route_id: 'route-2',
    route_name: 'Proposed Demo Route B',
    departure_time: '08:15 AM',
    direction: 'inbound',
    bus_id: 'veh-2',
    bus_number: 'Bus 08',
    driver_id: 'user-driver-2',
    driver_name: 'Sarah Connor',
    operating_days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
  },
  {
    id: 'sched-4',
    route_id: 'route-3',
    route_name: 'Proposed Demo Route C',
    departure_time: '07:30 AM',
    direction: 'inbound',
    bus_id: 'veh-3',
    bus_number: 'Bus 15',
    driver_id: 'user-driver-3',
    driver_name: 'David Kim',
    operating_days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  }
];

const INITIAL_PASSES: BusPass[] = [
  {
    id: 'pass-alex-1',
    student_id: 'user-student-1',
    student_name: 'Mathsya N',
    student_number: '',
    department: 'Computer Science & AI',
    route_id: 'route-1',
    route_name: 'Proposed Demo Route A',
    qr_code_token: 'CR-PASS-DEMO-MATHSYA:ROUTE-1:VALID:2026-12-31',
    valid_from: '2026-08-15',
    valid_until: '2026-12-31',
    status: 'active',
    issued_by: ' Elena Rostova (Transport Staff)',
    issued_at: '2026-08-15T11:00:00Z',
  }
];

const INITIAL_APPLICATIONS: PassApplication[] = [
  {
    id: 'app-pending-1',
    student_id: 'user-student-2',
    student_name: 'Maya Lin',
    student_number: 'ME-2025-1109',
    department: 'Mechanical Engineering',
    route_id: 'route-2',
    route_name: 'Proposed Demo Route B',
    semester: 'Fall 2026',
    emergency_contact: '+1 (512) 555-0811',
    document_name: 'Student_ID_Proof_Fall26.pdf',
    status: 'pending',
    created_at: '2026-10-14T14:20:00Z'
  },
  {
    id: 'app-approved-1',
    student_id: 'user-student-1',
    student_name: 'Mathsya N',
    student_number: '',
    department: 'Computer Science & AI',
    route_id: 'route-1',
    route_name: 'Proposed Demo Route A',
    semester: 'Fall 2026',
    emergency_contact: '+1 (512) 555-0194',
    document_name: 'College_ID_Alex_Rivera.pdf',
    status: 'approved',
    reviewed_by: 'Elena Rostova',
    reviewed_at: '2026-08-15T11:00:00Z',
    review_notes: 'All documents verified and fee clearance confirmed.',
    created_at: '2026-08-12T10:30:00Z'
  }
];

const INITIAL_TRIPS: Trip[] = [
  {
    id: 'trip-active-1',
    route_id: 'route-1',
    vehicle_id: 'veh-1',
    driver_id: 'user-driver-1',
    start_time: new Date(Date.now() - 12 * 60000).toISOString(),
    status: 'in_progress',
    current_stop_id: 'stop-1-2',
    next_stop_id: 'stop-1-3',
    delay_minutes: 0,
    passenger_count: 24
  }
];

const INITIAL_LOCATIONS: BusLocation[] = [
  {
    id: 'loc-bus-12',
    trip_id: 'trip-active-1',
    vehicle_id: 'veh-1',
    bus_number: 'Bus 12',
    route_id: 'route-1',
    route_name: 'Proposed Demo Route A',
    latitude: 12.8991,
    longitude: 77.4963,
    speed_kmh: 28,
    heading: 195,
    timestamp: new Date().toISOString(),
    is_active: true,
    status: 'on_time',
    delay_minutes: 0,
    current_stop_index: 2
  },
  {
    id: 'loc-bus-08',
    trip_id: 'trip-idle-2',
    vehicle_id: 'veh-2',
    bus_number: 'Bus 08',
    route_id: 'route-2',
    route_name: 'Proposed Demo Route B',
    latitude: 12.8992,
    longitude: 77.4932,
    speed_kmh: 0,
    heading: 90,
    timestamp: new Date(Date.now() - 4 * 60000).toISOString(),
    is_active: false,
    status: 'stale',
    delay_minutes: 0,
    current_stop_index: 1
  }
];

const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: 'notif-1',
    user_id: 'user-student-1',
    title: 'Bus Approaching Stop',
    message: 'Bus 12 on Route 1 is approaching Central Science & AI Labs in approximately 3 minutes.',
    type: 'eta',
    is_read: false,
    created_at: new Date(Date.now() - 5 * 60000).toISOString(),
    link: 'track'
  },
  {
    id: 'notif-2',
    user_id: 'user-student-1',
    title: 'Digital Bus Pass Verified',
    message: 'Your Digital Bus Pass for Fall 2026 has been approved and is ready for use.',
    type: 'pass',
    is_read: true,
    created_at: new Date(Date.now() - 48 * 3600000).toISOString(),
    link: 'pass'
  },
  {
    id: 'notif-3',
    user_id: 'user-student-1',
    title: 'Schedule Advisory',
    message: 'Friday night extended shuttles active for Campus Hackathon till 02:00 AM.',
    type: 'announcement',
    is_read: true,
    created_at: new Date(Date.now() - 24 * 3600000).toISOString()
  }
];

const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann-1',
    title: 'Finals Week Extended Night Transit Hours',
    content: 'All Campus Ride routes will run an additional night loop every 30 minutes until 02:00 AM during mid-term and finals week to support library study sessions.',
    priority: 'important',
    audience: 'all',
    created_by: 'Elena Rostova (Operations)',
    created_at: '2026-10-10T10:00:00Z'
  },
  {
    id: 'ann-2',
    title: 'Electric Fleet Expansion: Proterra ZX5 In Service',
    content: 'This sample announcement demonstrates how an electric-bus update could appear after a real operations feed is connected. It is demonstration content only.',
    priority: 'normal',
    audience: 'students',
    created_by: 'Dr. Arthur Vance (Director)',
    created_at: '2026-10-08T14:30:00Z'
  }
];

const INITIAL_INCIDENTS: Incident[] = [
  {
    id: 'inc-1',
    reference_number: 'CR-INC-2026-081',
    reporter_id: 'user-student-1',
    reporter_name: 'Mathsya N',
    reporter_role: 'student',
    category: 'delay',
    priority: 'medium',
    description: 'Sample incident record for demonstrating the transit operations workflow. It is not a live campus service alert.',
    bus_number: 'Bus 08',
    route_name: 'Proposed Demo Route B',
    status: 'investigating',
    staff_response: 'Transport control has notified traffic dispatch; rerouting through 21st St is being reviewed.',
    created_at: new Date(Date.now() - 2 * 3600000).toISOString()
  },
  {
    id: 'inc-2',
    reference_number: 'CR-INC-2026-074',
    reporter_id: 'user-driver-1',
    reporter_name: 'Marcus Vance',
    reporter_role: 'driver',
    category: 'equipment',
    priority: 'low',
    description: 'Rear door optical sensor needs recalibration at evening service inspection.',
    bus_number: 'Bus 12',
    status: 'resolved',
    staff_response: 'Completed at depot during scheduled maintenance.',
    resolved_at: new Date(Date.now() - 24 * 3600000).toISOString(),
    created_at: new Date(Date.now() - 36 * 3600000).toISOString()
  }
];

const INITIAL_LOST_FOUND: LostAndFoundItem[] = [
  {
    id: 'lf-1',
    reference_number: 'CR-LF-2026-029',
    reporter_id: 'user-student-1',
    reporter_name: 'Mathsya N',
    item_type: 'lost',
    title: 'Blue Hydroflask 32oz Water Bottle',
    category: 'Bottles & Containers',
    description: 'Left on the 3rd row right side of Bus 12 around 08:45 AM. Has custom AI Club stickers.',
    bus_number: 'Bus 12',
    route_name: 'Proposed Demo Route A',
    date_reported: '2026-10-14',
    status: 'open',
    contact_info: 'alex.rivera@campus.edu',
    created_at: '2026-10-14T09:15:00Z'
  },
  {
    id: 'lf-2',
    reference_number: 'CR-LF-2026-028',
    reporter_id: 'user-driver-1',
    reporter_name: 'Marcus Vance (Driver)',
    item_type: 'found',
    title: 'Texas Instruments TI-84 Plus CE Graphing Calculator',
    category: 'Electronics',
    description: 'Found under seat 14 on morning inbound run. Black case with engraving on back.',
    bus_number: 'Bus 12',
    route_name: 'Proposed Demo Route A',
    date_reported: '2026-10-13',
    status: 'claimed',
    contact_info: 'Campus Transit Lost & Found Office (Union 102)',
    created_at: '2026-10-13T11:45:00Z'
  }
];

const INITIAL_MAINTENANCE: MaintenanceRecord[] = [
  {
    id: 'maint-1',
    vehicle_id: 'veh-4',
    vehicle_reg: 'TX-331-CRD (Bus 04)',
    maintenance_type: 'Brake Inspection',
    description: 'Routine pneumatic brake check, replacement of front brake shoes, and air pressure sensor calibration.',
    cost: 420.00,
    serviced_at: '2026-10-12',
    next_service_due: '2026-12-12',
    performed_by: 'Campus Fleet Depot — Master Tech Johnson',
    status: 'in_progress'
  },
  {
    id: 'maint-2',
    vehicle_id: 'veh-1',
    vehicle_reg: 'TX-492-CRD (Bus 12)',
    maintenance_type: 'Scheduled Service',
    description: 'Annual 15,000-mile comprehensive EV battery health inspection, high-voltage cooling fluid flush, tire rotation.',
    cost: 650.00,
    serviced_at: '2026-09-28',
    next_service_due: '2027-03-28',
    performed_by: 'BYD Certified Fleet Solutions',
    status: 'completed'
  }
];

const INITIAL_AUDIT_LOGS: AuditLog[] = [
  {
    id: 'audit-1',
    user_id: 'user-staff-1',
    user_email: 'staff@campus.edu',
    user_role: 'staff',
    action: 'APPROVE_BUS_PASS',
    entity: 'bus_passes',
    entity_id: 'pass-alex-1',
    details: 'Approved demonstration bus pass for Mathsya N (student ID not provided)',
    timestamp: '2026-08-15T11:00:00Z'
  },
  {
    id: 'audit-2',
    user_id: 'user-admin-1',
    user_email: 'admin@campus.edu',
    user_role: 'admin',
    action: 'ASSIGN_VEHICLE_ROUTE',
    entity: 'vehicles',
    entity_id: 'veh-1',
    details: 'Assigned Bus 12 (TX-492-CRD) to Route 1 with Driver Marcus Vance',
    timestamp: '2026-09-01T08:00:00Z'
  }
];

// Helper to get from LocalStorage with fallback
function getStored<T>(key: string, fallback: T): T {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch (e) {
    console.warn(`Error reading localStorage for key ${key}`, e);
    return fallback;
  }
}

// Helper to save to LocalStorage and dispatch event
function setStored<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new CustomEvent('campus-ride-db-change', { detail: { key } }));
  } catch (e) {
    console.error(`Error saving to localStorage for key ${key}`, e);
  }
}

// Ensure database tables exist
export function initDatabase(): void {
  if (!localStorage.getItem(KEYS.PROFILES)) setStored(KEYS.PROFILES, INITIAL_PROFILES);
  if (!localStorage.getItem(KEYS.STUDENTS)) setStored(KEYS.STUDENTS, INITIAL_STUDENTS);
  if (!localStorage.getItem(KEYS.DRIVERS)) setStored(KEYS.DRIVERS, INITIAL_DRIVERS);
  if (!localStorage.getItem(KEYS.VEHICLES)) setStored(KEYS.VEHICLES, INITIAL_VEHICLES);
  if (!localStorage.getItem(KEYS.ROUTES)) setStored(KEYS.ROUTES, INITIAL_ROUTES);
  if (!localStorage.getItem(KEYS.SCHEDULES)) setStored(KEYS.SCHEDULES, INITIAL_SCHEDULES);
  if (!localStorage.getItem(KEYS.TRIPS)) setStored(KEYS.TRIPS, INITIAL_TRIPS);
  if (!localStorage.getItem(KEYS.LOCATIONS)) setStored(KEYS.LOCATIONS, INITIAL_LOCATIONS);
  if (!localStorage.getItem(KEYS.PASSES)) setStored(KEYS.PASSES, INITIAL_PASSES);
  if (!localStorage.getItem(KEYS.PASS_APPLICATIONS)) setStored(KEYS.PASS_APPLICATIONS, INITIAL_APPLICATIONS);
  if (!localStorage.getItem(KEYS.NOTIFICATIONS)) setStored(KEYS.NOTIFICATIONS, INITIAL_NOTIFICATIONS);
  if (!localStorage.getItem(KEYS.ANNOUNCEMENTS)) setStored(KEYS.ANNOUNCEMENTS, INITIAL_ANNOUNCEMENTS);
  if (!localStorage.getItem(KEYS.INCIDENTS)) setStored(KEYS.INCIDENTS, INITIAL_INCIDENTS);
  if (!localStorage.getItem(KEYS.LOST_FOUND)) setStored(KEYS.LOST_FOUND, INITIAL_LOST_FOUND);
  if (!localStorage.getItem(KEYS.MAINTENANCE)) setStored(KEYS.MAINTENANCE, INITIAL_MAINTENANCE);
  if (!localStorage.getItem(KEYS.AUDIT_LOGS)) setStored(KEYS.AUDIT_LOGS, INITIAL_AUDIT_LOGS);

  // Versioned migration keeps already-open demo browsers on the verified SJBIT geography and profile.
  const DEMO_DATA_VERSION = 'sjbit-proposed-route-v3';
  if (localStorage.getItem(KEYS.DEMO_VERSION) !== DEMO_DATA_VERSION) {
    setStored(KEYS.PROFILES, INITIAL_PROFILES);
    setStored(KEYS.STUDENTS, INITIAL_STUDENTS);
    setStored(KEYS.ROUTES, INITIAL_ROUTES);
    setStored(KEYS.SCHEDULES, INITIAL_SCHEDULES);
    setStored(KEYS.LOCATIONS, INITIAL_LOCATIONS);
    setStored(KEYS.PASSES, INITIAL_PASSES);
    setStored(KEYS.PASS_APPLICATIONS, INITIAL_APPLICATIONS);
    setStored(KEYS.NOTIFICATIONS, INITIAL_NOTIFICATIONS);
    setStored(KEYS.INCIDENTS, INITIAL_INCIDENTS);
    localStorage.setItem(KEYS.DEMO_VERSION, DEMO_DATA_VERSION);
  }
}

// Real-time Event Subscription
export function subscribeToDatabaseChanges(callback: (key?: string) => void): () => void {
  const handler = (e: Event) => {
    const customEvent = e as CustomEvent<{ key?: string }>;
    callback(customEvent.detail?.key);
  };
  window.addEventListener('campus-ride-db-change', handler);
  window.addEventListener('storage', handler);
  return () => {
    window.removeEventListener('campus-ride-db-change', handler);
    window.removeEventListener('storage', handler);
  };
}

// Database API Client
export const db = {
  // Profiles & Auth
  getProfiles: (): UserProfile[] => getStored(KEYS.PROFILES, INITIAL_PROFILES),
  
  getProfileByEmail: (email: string): UserProfile | undefined => {
    const profiles = db.getProfiles();
    return profiles.find(p => p.email.toLowerCase() === email.toLowerCase());
  },
  
  getProfileById: (id: string): UserProfile | undefined => {
    const profiles = db.getProfiles();
    return profiles.find(p => p.id === id);
  },

  updateProfileStatus: (id: string, status: UserProfile['status'], actorEmail: string): void => {
    const profiles = db.getProfiles();
    const updated = profiles.map(p => p.id === id ? { ...p, status, updated_at: new Date().toISOString() } : p);
    setStored(KEYS.PROFILES, updated);
    db.logAudit({
      user_id: id,
      user_email: actorEmail,
      user_role: 'admin',
      action: 'UPDATE_ACCOUNT_STATUS',
      entity: 'profiles',
      entity_id: id,
      details: `Account status updated to ${status}`
    });
  },

  registerStudent: (profile: Omit<UserProfile, 'id' | 'created_at' | 'updated_at'>, studentDetails: Partial<StudentProfile>): UserProfile => {
    const profiles = db.getProfiles();
    const id = `user-student-${Date.now()}`;
    const newProfile: UserProfile = {
      ...profile,
      id,
      role: 'student',
      status: 'pending_verification', // Must be verified by admin per prompt rules
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    setStored(KEYS.PROFILES, [...profiles, newProfile]);

    const students = db.getStudents();
    const newStudent: StudentProfile = {
      ...newProfile,
      student_id: studentDetails.student_id || `ST-${Date.now().toString().slice(-4)}`,
      department: studentDetails.department || 'General Studies',
      batch: studentDetails.batch || 'Class of 2028',
      emergency_contact: studentDetails.emergency_contact || 'None provided',
    };
    setStored(KEYS.STUDENTS, [...students, newStudent]);

    db.logAudit({
      user_id: id,
      user_email: newProfile.email,
      user_role: 'student',
      action: 'STUDENT_REGISTRATION',
      entity: 'students',
      entity_id: id,
      details: `New student registration submitted. Status set to pending_verification.`
    });

    return newProfile;
  },

  getStudents: (): StudentProfile[] => getStored(KEYS.STUDENTS, INITIAL_STUDENTS),
  getDrivers: (): DriverProfile[] => getStored(KEYS.DRIVERS, INITIAL_DRIVERS),

  // Vehicles
  getVehicles: (): Vehicle[] => getStored(KEYS.VEHICLES, INITIAL_VEHICLES),
  
  saveVehicle: (vehicle: Vehicle, actorEmail: string): void => {
    const vehicles = db.getVehicles();
    const index = vehicles.findIndex(v => v.id === vehicle.id);
    let updated: Vehicle[];
    if (index >= 0) {
      updated = [...vehicles];
      updated[index] = vehicle;
    } else {
      updated = [...vehicles, vehicle];
    }
    setStored(KEYS.VEHICLES, updated);
    db.logAudit({
      user_id: 'admin',
      user_email: actorEmail,
      user_role: 'admin',
      action: index >= 0 ? 'UPDATE_VEHICLE' : 'CREATE_VEHICLE',
      entity: 'vehicles',
      entity_id: vehicle.id,
      details: `${vehicle.bus_number} (${vehicle.registration_number}) - status: ${vehicle.status}`
    });
  },

  deleteVehicle: (id: string, actorEmail: string): void => {
    const vehicles = db.getVehicles().filter(v => v.id !== id);
    setStored(KEYS.VEHICLES, vehicles);
    db.logAudit({
      user_id: 'admin',
      user_email: actorEmail,
      user_role: 'admin',
      action: 'DELETE_VEHICLE',
      entity: 'vehicles',
      entity_id: id,
      details: `Vehicle ID ${id} deleted.`
    });
  },

  // Routes & Stops
  getRoutes: (): Route[] => getStored(KEYS.ROUTES, INITIAL_ROUTES),
  
  getRouteById: (id: string): Route | undefined => {
    return db.getRoutes().find(r => r.id === id);
  },

  saveRoute: (route: Route, actorEmail: string): void => {
    const routes = db.getRoutes();
    const index = routes.findIndex(r => r.id === route.id);
    let updated: Route[];
    if (index >= 0) {
      updated = [...routes];
      updated[index] = route;
    } else {
      updated = [...routes, route];
    }
    setStored(KEYS.ROUTES, updated);
    db.logAudit({
      user_id: 'admin',
      user_email: actorEmail,
      user_role: 'admin',
      action: index >= 0 ? 'UPDATE_ROUTE' : 'CREATE_ROUTE',
      entity: 'routes',
      entity_id: route.id,
      details: `${route.route_number}: ${route.route_name}`
    });
  },

  // Schedules
  getSchedules: (): Schedule[] => getStored(KEYS.SCHEDULES, INITIAL_SCHEDULES),
  
  saveSchedule: (schedule: Schedule): void => {
    const schedules = db.getSchedules();
    const index = schedules.findIndex(s => s.id === schedule.id);
    const updated = index >= 0
      ? schedules.map(s => s.id === schedule.id ? schedule : s)
      : [...schedules, schedule];
    setStored(KEYS.SCHEDULES, updated);
  },

  // Trips & GPS Live Bus Locations
  getTrips: (): Trip[] => getStored(KEYS.TRIPS, INITIAL_TRIPS),
  
  getActiveTripForDriver: (driverId: string): Trip | undefined => {
    return db.getTrips().find(t => t.driver_id === driverId && t.status === 'in_progress');
  },

  startTrip: (tripData: Omit<Trip, 'id' | 'start_time' | 'status' | 'delay_minutes' | 'passenger_count'>): Trip => {
    const trips = db.getTrips();
    // Finish any prior active trips for safety
    const sanitized = trips.map(t => 
      t.driver_id === tripData.driver_id && t.status === 'in_progress' 
        ? { ...t, status: 'completed' as const, end_time: new Date().toISOString() } 
        : t
    );
    const newTrip: Trip = {
      ...tripData,
      id: `trip-${Date.now()}`,
      start_time: new Date().toISOString(),
      status: 'in_progress',
      delay_minutes: 0,
      passenger_count: 1
    };
    setStored(KEYS.TRIPS, [...sanitized, newTrip]);
    db.createTripHistory({
      trip_id: newTrip.id,
      route_id: newTrip.route_id,
      vehicle_id: newTrip.vehicle_id,
      driver_id: newTrip.driver_id,
      start_time: newTrip.start_time,
      status: 'in_progress',
      movement_count: 0,
      movements: [],
    });
    sanitized.filter((trip) => trip.status === 'completed' && trip.end_time && trips.some((existing) => existing.id === trip.id && existing.status === 'in_progress')).forEach((trip) => db.completeTripHistory(trip.id, trip.end_time!));
    return newTrip;
  },

  endTrip: (tripId: string): void => {
    const trips = db.getTrips();
    const trip = trips.find(t => t.id === tripId);
    if (trip) {
      const updated = trips.map(t => 
        t.id === tripId 
          ? { ...t, status: 'completed' as const, end_time: new Date().toISOString() } 
          : t
      );
      setStored(KEYS.TRIPS, updated);
      db.completeTripHistory(tripId, new Date().toISOString());
      
      // Mark bus location inactive
      const locations = db.getBusLocations().map(loc => 
        loc.trip_id === tripId 
          ? { ...loc, is_active: false, status: 'offline' as const, speed_kmh: 0 } 
          : loc
      );
      setStored(KEYS.LOCATIONS, locations);
    }
  },

  getTripHistory: (): TripHistoryEntry[] => getStored(KEYS.TRIP_HISTORY, []),

  createTripHistory: (entry: TripHistoryEntry): void => {
    const history = db.getTripHistory().filter((item) => item.trip_id !== entry.trip_id);
    setStored(KEYS.TRIP_HISTORY, [entry, ...history].slice(0, 50));
  },

  recordTripMovement: (tripId: string, movement: TripMovementPoint): void => {
    const history = db.getTripHistory();
    const trip = db.getTrips().find((item) => item.id === tripId);
    if (!trip) return;
    const existing = history.find((item) => item.trip_id === tripId) || {
      trip_id: trip.id,
      route_id: trip.route_id,
      vehicle_id: trip.vehicle_id,
      driver_id: trip.driver_id,
      start_time: trip.start_time,
      status: trip.status === 'completed' ? 'completed' as const : 'in_progress' as const,
      movement_count: 0,
      movements: [],
    };
    const updated: TripHistoryEntry = {
      ...existing,
      status: trip.status === 'completed' ? 'completed' : 'in_progress',
      movement_count: existing.movement_count + 1,
      movements: [...existing.movements, movement].slice(-300),
    };
    const next = [updated, ...history.filter((item) => item.trip_id !== tripId)].slice(0, 50);
    setStored(KEYS.TRIP_HISTORY, next);
  },

  completeTripHistory: (tripId: string, endTime: string): void => {
    const history = db.getTripHistory();
    const trip = db.getTrips().find((item) => item.id === tripId);
    if (!trip) return;
    const existing = history.find((item) => item.trip_id === tripId);
    const entry: TripHistoryEntry = existing || {
      trip_id: trip.id,
      route_id: trip.route_id,
      vehicle_id: trip.vehicle_id,
      driver_id: trip.driver_id,
      start_time: trip.start_time,
      status: 'completed',
      movement_count: 0,
      movements: [],
    };
    const updated = { ...entry, status: 'completed' as const, end_time: endTime };
    setStored(KEYS.TRIP_HISTORY, [updated, ...history.filter((item) => item.trip_id !== tripId)].slice(0, 50));
  },

  getBusLocations: (): BusLocation[] => getStored(KEYS.LOCATIONS, INITIAL_LOCATIONS),
  
  updateBusLocation: (locationUpdate: Partial<BusLocation> & { vehicle_id: string }): void => {
    const locations = db.getBusLocations();
    const index = locations.findIndex(l => l.vehicle_id === locationUpdate.vehicle_id);
    let updated: BusLocation[];
    const now = new Date().toISOString();
    
    if (index >= 0) {
      updated = [...locations];
      updated[index] = {
        ...updated[index],
        ...locationUpdate,
        timestamp: now,
        is_active: true
      };
    } else {
      updated = [...locations, {
        id: `loc-${Date.now()}`,
        trip_id: locationUpdate.trip_id || `trip-manual`,
        vehicle_id: locationUpdate.vehicle_id,
        bus_number: locationUpdate.bus_number || 'Campus Bus',
        route_id: locationUpdate.route_id || 'route-1',
        route_name: locationUpdate.route_name || 'Campus Express',
        latitude: locationUpdate.latitude || 12.8990538,
        longitude: locationUpdate.longitude || 77.4963065,
        speed_kmh: locationUpdate.speed_kmh || 0,
        heading: locationUpdate.heading || 0,
        timestamp: now,
        is_active: true,
        status: locationUpdate.status || 'on_time',
        delay_minutes: locationUpdate.delay_minutes || 0,
      }];
    }
    setStored(KEYS.LOCATIONS, updated);
  },

  // Bus Passes
  getPasses: (): BusPass[] => getStored(KEYS.PASSES, INITIAL_PASSES),
  
  getPassForStudent: (studentId: string): BusPass | undefined => {
    return db.getPasses().find(p => p.student_id === studentId);
  },

  getPassByToken: (token: string): BusPass | undefined => {
    return db.getPasses().find(p => p.qr_code_token === token || p.id === token);
  },

  updatePassStatus: (passId: string, status: BusPass['status'], actorEmail: string): void => {
    const passes = db.getPasses();
    const updated = passes.map(p => p.id === passId ? { ...p, status } : p);
    setStored(KEYS.PASSES, updated);
    db.logAudit({
      user_id: 'staff',
      user_email: actorEmail,
      user_role: 'staff',
      action: 'UPDATE_PASS_STATUS',
      entity: 'bus_passes',
      entity_id: passId,
      details: `Pass ${passId} status changed to ${status}`
    });
  },

  // Pass Applications
  getPassApplications: (): PassApplication[] => getStored(KEYS.PASS_APPLICATIONS, INITIAL_APPLICATIONS),
  
  submitPassApplication: (app: Omit<PassApplication, 'id' | 'status' | 'created_at'>): PassApplication => {
    const apps = db.getPassApplications();
    const newApp: PassApplication = {
      ...app,
      id: `app-${Date.now()}`,
      status: 'pending',
      created_at: new Date().toISOString()
    };
    setStored(KEYS.PASS_APPLICATIONS, [newApp, ...apps]);
    return newApp;
  },

  reviewPassApplication: (appId: string, approved: boolean, notes: string, reviewerName: string, actorEmail: string): void => {
    const apps = db.getPassApplications();
    const app = apps.find(a => a.id === appId);
    if (!app) return;

    const updatedApps = apps.map(a => 
      a.id === appId 
        ? { 
            ...a, 
            status: approved ? ('approved' as const) : ('rejected' as const),
            review_notes: notes,
            reviewed_by: reviewerName,
            reviewed_at: new Date().toISOString()
          } 
        : a
    );
    setStored(KEYS.PASS_APPLICATIONS, updatedApps);

    if (approved) {
      // Create active pass for student
      const passes = db.getPasses();
      const newPass: BusPass = {
        id: `pass-${Date.now()}`,
        student_id: app.student_id,
        student_name: app.student_name,
        student_number: app.student_number,
        department: app.department,
        route_id: app.route_id,
        route_name: app.route_name,
        qr_code_token: `CR-PASS-2026-${Math.random().toString(36).substring(2, 8).toUpperCase()}:STUDENT:${app.student_number}:VALID:2026-12-31`,
        valid_from: new Date().toISOString().split('T')[0],
        valid_until: '2026-12-31',
        status: 'active',
        issued_by: `${reviewerName} (Staff)`,
        issued_at: new Date().toISOString()
      };
      setStored(KEYS.PASSES, [...passes.filter(p => p.student_id !== app.student_id), newPass]);

      // Trigger notification for student
      db.createNotification({
        user_id: app.student_id,
        title: 'Bus Pass Application Approved!',
        message: `Your transport pass for ${app.route_name} is active through Dec 31, 2026. Show your QR pass when boarding.`,
        type: 'pass',
        link: 'pass'
      });
    } else {
      db.createNotification({
        user_id: app.student_id,
        title: 'Bus Pass Application Update',
        message: `Your transport pass request was rejected: ${notes || 'Incomplete documentation'}. Please update and reapply.`,
        type: 'pass'
      });
    }

    db.logAudit({
      user_id: 'staff',
      user_email: actorEmail,
      user_role: 'staff',
      action: approved ? 'APPROVE_PASS_APPLICATION' : 'REJECT_PASS_APPLICATION',
      entity: 'pass_applications',
      entity_id: appId,
      details: `${approved ? 'Approved' : 'Rejected'} for ${app.student_name}. Notes: ${notes}`
    });
  },

  // Notifications
  getNotifications: (userId?: string): Notification[] => {
    const notifs = getStored<Notification[]>(KEYS.NOTIFICATIONS, INITIAL_NOTIFICATIONS);
    return userId ? notifs.filter(n => n.user_id === userId || n.user_id === 'all') : notifs;
  },

  createNotification: (notif: Omit<Notification, 'id' | 'is_read' | 'created_at'>): Notification => {
    const notifs = db.getNotifications();
    const newNotif: Notification = {
      ...notif,
      id: `notif-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`,
      is_read: false,
      created_at: new Date().toISOString()
    };
    setStored(KEYS.NOTIFICATIONS, [newNotif, ...notifs]);
    return newNotif;
  },

  markNotificationAsRead: (id: string): void => {
    const notifs = db.getNotifications().map(n => n.id === id ? { ...n, is_read: true } : n);
    setStored(KEYS.NOTIFICATIONS, notifs);
  },

  markAllNotificationsRead: (userId: string): void => {
    const notifs = db.getNotifications().map(n => 
      (n.user_id === userId || n.user_id === 'all') ? { ...n, is_read: true } : n
    );
    setStored(KEYS.NOTIFICATIONS, notifs);
  },

  // Announcements
  getAnnouncements: (): Announcement[] => getStored(KEYS.ANNOUNCEMENTS, INITIAL_ANNOUNCEMENTS),
  
  createAnnouncement: (ann: Omit<Announcement, 'id' | 'created_at'>, actorEmail: string): Announcement => {
    const list = db.getAnnouncements();
    const newAnn: Announcement = {
      ...ann,
      id: `ann-${Date.now()}`,
      created_at: new Date().toISOString()
    };
    setStored(KEYS.ANNOUNCEMENTS, [newAnn, ...list]);
    db.logAudit({
      user_id: 'admin',
      user_email: actorEmail,
      user_role: 'admin',
      action: 'PUBLISH_ANNOUNCEMENT',
      entity: 'announcements',
      entity_id: newAnn.id,
      details: ann.title
    });
    return newAnn;
  },

  // Incidents
  getIncidents: (): Incident[] => getStored(KEYS.INCIDENTS, INITIAL_INCIDENTS),
  
  createIncident: (inc: Omit<Incident, 'id' | 'reference_number' | 'status' | 'created_at'>): Incident => {
    const incidents = db.getIncidents();
    const latestSequence = incidents.reduce((highest, incident) => {
      const match = incident.reference_number.match(/-(\d+)$/);
      return Math.max(highest, match ? Number(match[1]) : 100);
    }, Number(localStorage.getItem(KEYS.INCIDENT_SEQUENCE) || 100));
    const nextSequence = latestSequence + 1;
    localStorage.setItem(KEYS.INCIDENT_SEQUENCE, String(nextSequence));
    const ref = `CR-INC-${new Date().getFullYear()}-${String(nextSequence).padStart(3, '0')}`;
    const newIncident: Incident = {
      ...inc,
      id: `inc-${Date.now()}`,
      reference_number: ref,
      status: 'open',
      created_at: new Date().toISOString()
    };
    setStored(KEYS.INCIDENTS, [newIncident, ...incidents]);
    
    // Notify staff for high or critical incidents
    if (inc.priority === 'critical' || inc.category === 'sos') {
      db.createNotification({
        user_id: 'user-staff-1',
        title: `EMERGENCY ALERT: ${ref}`,
        message: `High Priority Incident logged by ${inc.reporter_name}: ${inc.description}`,
        type: 'emergency',
        link: 'incidents'
      });
    }

    return newIncident;
  },

  updateIncidentStatus: (id: string, status: Incident['status'], response: string | undefined, actorEmail: string): void => {
    const incidents = db.getIncidents();
    const updated = incidents.map(i => 
      i.id === id 
        ? { 
            ...i, 
            status, 
            staff_response: response || i.staff_response,
            resolved_at: status === 'resolved' ? new Date().toISOString() : i.resolved_at
          } 
        : i
    );
    setStored(KEYS.INCIDENTS, updated);
    db.logAudit({
      user_id: 'staff',
      user_email: actorEmail,
      user_role: 'staff',
      action: 'UPDATE_INCIDENT',
      entity: 'incidents',
      entity_id: id,
      details: `Status set to ${status}. Notes: ${response || 'None'}`
    });
  },
  clearResolvedIncident: (id: string, actorEmail: string): boolean => {
    const incidents = db.getIncidents();
    const target = incidents.find((incident) => incident.id === id);
    if (!target || target.status !== 'resolved') return false;
    const targetSequence = Number(target.reference_number.match(/-(\d+)$/)?.[1] || 100);
    const storedSequence = Number(localStorage.getItem(KEYS.INCIDENT_SEQUENCE) || 100);
    localStorage.setItem(KEYS.INCIDENT_SEQUENCE, String(Math.max(storedSequence, targetSequence)));
    setStored(KEYS.INCIDENTS, incidents.filter((incident) => incident.id !== id));
    db.logAudit({
      user_id: 'student',
      user_email: actorEmail,
      user_role: 'student',
      action: 'CLEAR_RESOLVED_INCIDENT',
      entity: 'incidents',
      entity_id: id,
      details: `Cleared resolved demo incident ${target.reference_number}`
    });
    return true;
  },

  // Lost and Found
  getLostAndFound: (): LostAndFoundItem[] => getStored(KEYS.LOST_FOUND, INITIAL_LOST_FOUND),
  
  createLostAndFound: (item: Omit<LostAndFoundItem, 'id' | 'reference_number' | 'status' | 'created_at'>): LostAndFoundItem => {
    const items = db.getLostAndFound();
    const ref = `CR-LF-${new Date().getFullYear()}-${String(items.length + 101).padStart(3, '0')}`;
    const newItem: LostAndFoundItem = {
      ...item,
      id: `lf-${Date.now()}`,
      reference_number: ref,
      status: 'open',
      created_at: new Date().toISOString()
    };
    setStored(KEYS.LOST_FOUND, [newItem, ...items]);
    return newItem;
  },

  updateLostFoundStatus: (id: string, status: LostAndFoundItem['status']): void => {
    const items = db.getLostAndFound().map(i => i.id === id ? { ...i, status } : i);
    setStored(KEYS.LOST_FOUND, items);
  },

  // Maintenance
  getMaintenanceRecords: (): MaintenanceRecord[] => getStored(KEYS.MAINTENANCE, INITIAL_MAINTENANCE),
  
  addMaintenanceRecord: (record: Omit<MaintenanceRecord, 'id'>, actorEmail: string): MaintenanceRecord => {
    const records = db.getMaintenanceRecords();
    const newRecord: MaintenanceRecord = {
      ...record,
      id: `maint-${Date.now()}`
    };
    setStored(KEYS.MAINTENANCE, [newRecord, ...records]);
    db.logAudit({
      user_id: 'staff',
      user_email: actorEmail,
      user_role: 'staff',
      action: 'LOG_MAINTENANCE',
      entity: 'maintenance_records',
      entity_id: newRecord.id,
      details: `${newRecord.vehicle_reg}: ${newRecord.maintenance_type}`
    });
    return newRecord;
  },

  // Favorites (Route & Stops)
  getFavorites: (userId: string): { routes: string[]; stops: string[] } => {
    const stored = getStored<Record<string, { routes: string[]; stops: string[] }>>(KEYS.FAVORITES, {});
    return stored[userId] || { routes: ['route-1'], stops: ['stop-1-3'] };
  },

  toggleFavoriteRoute: (userId: string, routeId: string): void => {
    const stored = getStored<Record<string, { routes: string[]; stops: string[] }>>(KEYS.FAVORITES, {});
    const userFavs = stored[userId] || { routes: ['route-1'], stops: ['stop-1-3'] };
    const exists = userFavs.routes.includes(routeId);
    userFavs.routes = exists ? userFavs.routes.filter(id => id !== routeId) : [...userFavs.routes, routeId];
    stored[userId] = userFavs;
    setStored(KEYS.FAVORITES, stored);
  },

  toggleFavoriteStop: (userId: string, stopId: string): void => {
    const stored = getStored<Record<string, { routes: string[]; stops: string[] }>>(KEYS.FAVORITES, {});
    const userFavs = stored[userId] || { routes: ['route-1'], stops: ['stop-1-3'] };
    const exists = userFavs.stops.includes(stopId);
    userFavs.stops = exists ? userFavs.stops.filter(id => id !== stopId) : [...userFavs.stops, stopId];
    stored[userId] = userFavs;
    setStored(KEYS.FAVORITES, stored);
  },

  // Audit Logs
  getAuditLogs: (): AuditLog[] => getStored(KEYS.AUDIT_LOGS, INITIAL_AUDIT_LOGS),
  
  logAudit: (log: Omit<AuditLog, 'id' | 'timestamp'>): void => {
    const logs = db.getAuditLogs();
    const newLog: AuditLog = {
      ...log,
      id: `audit-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`,
      timestamp: new Date().toISOString()
    };
    setStored(KEYS.AUDIT_LOGS, [newLog, ...logs.slice(0, 199)]); // maintain last 200 logs
  }
};
