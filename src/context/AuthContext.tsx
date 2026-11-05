import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile, StudentProfile, DriverProfile, UserRole } from '../types';
import { db, initDatabase, subscribeToDatabaseChanges } from '../lib/storage';

interface AuthContextType {
  user: UserProfile | null;
  studentData: StudentProfile | null;
  driverData: DriverProfile | null;
  role: UserRole | null;
  isAuthenticated: boolean;
  isVerified: boolean;
  login: (email: string, password?: string, expectedRole?: UserRole) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  registerStudent: (data: {
    email: string;
    fullName: string;
    studentId: string;
    department: string;
    emergencyContact: string;
  }) => Promise<{ success: boolean; error?: string }>;
  switchAccount: (role: UserRole) => void;
  resetPassword: (email: string) => Promise<{ success: boolean; message: string }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const SESSION_KEY = 'campus_ride_session_user_id';

  // Initialize DB on first mount
  useEffect(() => {
    initDatabase();
    
    // Keep authentication tab-scoped so two mock users can work independently
    // while shared transport records continue syncing through localStorage.
    const savedUserId = sessionStorage.getItem(SESSION_KEY);
    if (savedUserId) {
      const found = db.getProfileById(savedUserId);
      if (found) {
        setUser(found);
        return;
      }
    }

  }, []);

  // Sync if profile gets updated in database
  useEffect(() => {
    const unsubscribe = subscribeToDatabaseChanges(() => {
      if (user) {
        const fresh = db.getProfileById(user.id);
        if (fresh) {
          setUser(fresh);
        }
      }
    });
    return unsubscribe;
  }, [user?.id]);

  const studentData = user?.role === 'student' ? (db.getStudents().find(s => s.id === user.id) || null) : null;
  const driverData = user?.role === 'driver' ? (db.getDrivers().find(d => d.id === user.id) || null) : null;

  const login = async (email: string, password?: string, expectedRole?: UserRole): Promise<{ success: boolean; error?: string }> => {
    const demoPasswords: Record<string, string> = {
      'student@campus.edu': 'student123',
      'driver@campus.edu': 'driver123',
      'admin@campus.edu': 'admin123',
      'staff@campus.edu': 'fleet123',
    };
    const normalizedEmail = email.trim().toLowerCase();
    if (demoPasswords[normalizedEmail] !== password) {
      return { success: false, error: 'Incorrect demo email or password. Use one of the credentials shown below the form.' };
    }
    const profile = db.getProfileByEmail(normalizedEmail);
    if (!profile) {
      return { success: false, error: 'No account found with this college email. Please register or check credentials.' };
    }

    if (expectedRole && profile.role !== expectedRole) {
      return { success: false, error: `This demo account belongs to the ${profile.role === 'staff' ? 'Fleet / Management' : profile.role} role. Select the matching role and try again.` };
    }

    if (profile.status === 'suspended') {
      return { success: false, error: 'Your campus transit privileges have been suspended. Please contact Student Affairs.' };
    }

    if (profile.status === 'rejected') {
      return { success: false, error: 'Your account registration was not approved. Please consult the Transport Administration.' };
    }

    setUser(profile);
    sessionStorage.setItem(SESSION_KEY, profile.id);
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    sessionStorage.removeItem(SESSION_KEY);
  };

  const registerStudent = async (data: {
    email: string;
    fullName: string;
    studentId: string;
    department: string;
    emergencyContact: string;
  }): Promise<{ success: boolean; error?: string }> => {
    const existing = db.getProfileByEmail(data.email.trim());
    if (existing) {
      return { success: false, error: 'An account with this email address already exists.' };
    }

    // Security check: Registration is strictly for students, set to pending_verification
    const newProfile = db.registerStudent(
      {
        email: data.email.trim(),
        full_name: data.fullName.trim(),
        role: 'student',
        status: 'pending_verification',
        phone: data.emergencyContact
      },
      {
        student_id: data.studentId.trim(),
        department: data.department.trim(),
        batch: 'Class of 2028',
        emergency_contact: data.emergencyContact.trim()
      }
    );

    setUser(newProfile);
    sessionStorage.setItem(SESSION_KEY, newProfile.id);
    return { success: true };
  };

  const switchAccount = (targetRole: UserRole) => {
    let email = '';
    switch (targetRole) {
      case 'student':
        email = 'student@campus.edu';
        break;
      case 'driver':
        email = 'driver@campus.edu';
        break;
      case 'staff':
        email = 'staff@campus.edu';
        break;
      case 'admin':
        email = 'admin@campus.edu';
        break;
    }
    const profile = db.getProfileByEmail(email);
    if (profile) {
      setUser(profile);
      sessionStorage.setItem(SESSION_KEY, profile.id);
    }
  };

  const resetPassword = async (email: string): Promise<{ success: boolean; message: string }> => {
    const profile = db.getProfileByEmail(email.trim());
    if (!profile) {
      return { success: false, message: 'No registered user matches this college email address.' };
    }
    return {
      success: true,
      message: `A password reset authorization link and temporary OTP have been dispatched to ${email}.`
    };
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        studentData,
        driverData,
        role: user?.role || null,
        isAuthenticated: Boolean(user),
        isVerified: user?.status === 'verified',
        login,
        logout,
        registerStudent,
        switchAccount,
        resetPassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
