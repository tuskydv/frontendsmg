import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  Building2,
  Coffee,
  Users,
  IndianRupee,
  Clock,
  Calendar,
  Shield,
  Wrench,
  Package,
  TrendingUp,
  Bus,
  Smartphone,
  Shirt,
  Home,
  Lock,
  Mail,
  Eye,
  EyeOff,
  ArrowRight,
  LogOut,
  X
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card } from '../components/ui/card';
import { deptLogin, deptLogout, getDeptLogs } from '../services/api';

// Use text-based logo instead of image (Figma asset not available)
const SMGLogo = () => (
  <div className="flex items-center justify-center h-20">
    <span className="text-4xl font-extrabold text-[#0B4DA2]">SMG</span>
  </div>
);

import { CanteenPortal } from './departments/CanteenPortal';

import { TransportPortal } from './departments/TransportPortal';
import { FinancePortal } from './departments/FinancePortal';
import { ReceptionPortal } from './departments/ReceptionPortal';
import { HRPortal } from './departments/HRPortal';
import { TimeOfficePortal } from './departments/TimeOfficePortal';
import { SimPortal } from './departments/SimPortal';
import { UniformPortal } from './departments/UniformPortal';
import { GuesthousePortal } from './departments/GuesthousePortal';
import { EventsPortal } from './departments/EventsPortal';
import { AssemblyPortal } from './departments/AssemblyPortal';
import { TechnicianPortal } from './departments/TechnicianPortal';

type DepartmentType =
  | 'reception'
  | 'hr'
  | 'finance'
  | 'time-office'
  | 'canteen'
  | 'events'
  | 'hod'
  | 'technician'
  | 'assembly'
  | 'marketing'
  | 'transport'
  | 'sim'
  | 'uniform'
  | 'guesthouse';

interface Department {
  id: DepartmentType;
  name: string;
  email: string;
  password: string;
  icon: any;
  color: string;
  description: string;
}

const departments: Department[] = [
  {
    id: 'reception',
    name: 'Reception',
    email: 'reception@smg',
    password: 'reception',
    icon: Building2,
    color: 'from-blue-500 to-blue-600',
    description: 'Visitor management & front desk operations'
  },
  {
    id: 'hr',
    name: 'Human Resource',
    email: 'hr@smg',
    password: 'hr',
    icon: Users,
    color: 'from-purple-500 to-purple-600',
    description: 'Employee management & recruitment'
  },
  {
    id: 'finance',
    name: 'Finance',
    email: 'finance@smg',
    password: 'finance',
    icon: IndianRupee,
    color: 'from-green-500 to-green-600',
    description: 'Payroll, loans & asset management'
  },
  {
    id: 'time-office',
    name: 'Time Office',
    email: 'timeoffice@smg',
    password: 'timeoffice',
    icon: Clock,
    color: 'from-orange-500 to-orange-600',
    description: 'Attendance & shift management'
  },
  {
    id: 'canteen',
    name: 'Canteen',
    email: 'canteen@smg',
    password: 'canteen',
    icon: Coffee,
    color: 'from-amber-500 to-amber-600',
    description: 'Coupon sales & meal management'
  },
  {
    id: 'events',
    name: 'Events',
    email: 'events@smg',
    password: 'events',
    icon: Calendar,
    color: 'from-pink-500 to-pink-600',
    description: 'Event planning & coordination'
  },
  {
    id: 'technician',
    name: 'Technician',
    email: 'technician@smg',
    password: 'technician',
    icon: Wrench,
    color: 'from-gray-500 to-gray-600',
    description: 'Equipment maintenance & repairs'
  },
  {
    id: 'assembly',
    name: 'Assembly',
    email: 'assembly@smg',
    password: 'assembly',
    icon: Package,
    color: 'from-teal-500 to-teal-600',
    description: 'Production & assembly operations'
  },
  {
    id: 'marketing',
    name: 'Marketing',
    email: 'marketing@smg',
    password: 'marketing',
    icon: TrendingUp,
    color: 'from-red-500 to-red-600',
    description: 'Campaigns & market analysis'
  },
  {
    id: 'transport',
    name: 'P&A (Transport)',
    email: 'transport@smg',
    password: 'transport',
    icon: Bus,
    color: 'from-cyan-500 to-cyan-600',
    description: 'Bus, parking & trip management'
  },
  {
    id: 'sim',
    name: 'P&A (SIM)',
    email: 'sim@smg',
    password: 'sim',
    icon: Smartphone,
    color: 'from-violet-500 to-violet-600',
    description: 'SIM card allocation & management'
  },
  {
    id: 'uniform',
    name: 'P&A (Uniform)',
    email: 'uniform@smg',
    password: 'uniform',
    icon: Shirt,
    color: 'from-lime-500 to-lime-600',
    description: 'Uniform distribution & stock'
  },
  {
    id: 'guesthouse',
    name: 'P&A (Guest House)',
    email: 'guesthouse@smg',
    password: 'guesthouse',
    icon: Home,
    color: 'from-emerald-500 to-emerald-600',
    description: 'Guest house bookings & management'
  }
];

export function DepartmentPortalHub() {
  const [activeDepartment, setActiveDepartment] = useState<DepartmentType | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginId, setLoginId] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');

  const [currentLogId, setCurrentLogId] = useState<string | null>(null);
  const [showLogsDrawer, setShowLogsDrawer] = useState(false);
  const [accessLogs, setAccessLogs] = useState<any[]>([]);
  const [loadingLogs, setLoadingLogs] = useState(false);

  const fetchAccessLogs = async () => {
    if (!activeDepartment) return;
    try {
      const logs = await getDeptLogs(activeDepartment);
      setAccessLogs(logs || []);
    } catch (err) {
      console.error('Failed to fetch access logs:', err);
    }
  };

  useEffect(() => {
    if (showLogsDrawer && activeDepartment) {
      setLoadingLogs(true);
      fetchAccessLogs().finally(() => setLoadingLogs(false));
      const interval = setInterval(fetchAccessLogs, 5000); // refresh logs every 5 seconds
      return () => clearInterval(interval);
    }
  }, [showLogsDrawer, activeDepartment]);

  const handleDepartmentSelect = (deptId: DepartmentType) => {
    setActiveDepartment(deptId);
    setIsLoggedIn(false);
    setLoginId('');
    setLoginPassword('');
    setLoginError('');
  };

  const handleLogout = async () => {
    if (currentLogId) {
      try {
        await deptLogout(currentLogId);
      } catch (err) {
        console.error('Failed to log logout time:', err);
      }
    }
    setActiveDepartment(null);
    setIsLoggedIn(false);
    setLoginId('');
    setLoginPassword('');
    setLoginError('');
    setCurrentLogId(null);
    setShowLogsDrawer(false);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeDepartment) return;
    setLoginError('');
    try {
      const res = await deptLogin(loginId.trim(), loginPassword, activeDepartment);
      if (res.success) {
        setIsLoggedIn(true);
        setCurrentLogId(res.logId);
        setLoginError('');
      } else {
        setLoginError('Invalid User ID/Email or Password');
      }
    } catch (err: any) {
      setLoginError(err.message || 'Verification failed. Please check ID/Password.');
    }
  };

  // Render login form first if department selected but not logged in
  if (activeDepartment && !isLoggedIn) {
    const dept = departments.find(d => d.id === activeDepartment);
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0B4DA2] via-[#042A5B] to-[#0B4DA2] flex items-center justify-center p-4 relative overflow-hidden">
        {/* Animated Background Particles */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-white/10 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md relative z-10"
        >
          {/* Company Logo */}
          <div className="flex justify-center mb-4">
            <img
              src="/Company Logo.jpg"
              alt="SMG Logo"
              className="h-16 w-auto object-contain"
            />
          </div>

          {/* Portal Name */}
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-[#1B254B]">{dept?.name}</h2>
            <p className="text-gray-500 text-sm mt-1">{dept?.description}</p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">User ID</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  type="text"
                  value={loginId}
                  onChange={(e) => setLoginId(e.target.value)}
                  className="pl-12 pr-4 w-full border-2 border-gray-200 rounded-xl py-3 focus:outline-none focus:ring-2 focus:ring-[#0B4DA2] focus:border-[#0B4DA2] transition-all text-base"
                  placeholder="Enter your ID"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  type={showPassword ? 'text' : 'password'}
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="pl-12 pr-12 w-full border-2 border-gray-200 rounded-xl py-3 focus:outline-none focus:ring-2 focus:ring-[#0B4DA2] focus:border-[#0B4DA2] transition-all text-base"
                  placeholder="Enter password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {loginError && (
              <p className="text-red-500 text-sm text-center bg-red-50 py-2 rounded-lg">{loginError}</p>
            )}

            {/* Extra spacing before Sign In button */}
            <div className="pt-4">
              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-[#0B4DA2] to-[#042A5B] hover:from-[#0A3C8A] hover:to-[#031B3A] text-white font-bold py-3 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl text-base"
              >
                Sign In
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </form>

          {/* Back Button */}
          <button
            onClick={handleLogout}
            className="mt-6 w-full flex items-center justify-center text-sm text-gray-500 hover:text-[#0B4DA2] transition-colors py-2 rounded-lg hover:bg-gray-50"
          >
            <LogOut className="mr-2 w-4 h-4" /> Back to Departments
          </button>

          {/* Footer */}
          <div className="mt-6 pt-4 border-t border-gray-100 text-center">
            <p className="text-xs text-gray-400">Contact IT Support for access issues</p>
          </div>
        </motion.div>
      </div>
    );
  }

  // Render department-specific portal after login
  if (activeDepartment && isLoggedIn) {
    return (
      <div className="relative min-h-screen">
        {/* Render specific department portal */}
        {activeDepartment === 'reception' && <ReceptionPortal onShowLogs={() => setShowLogsDrawer(true)} />}
        {activeDepartment === 'hr' && <HRPortal onShowLogs={() => setShowLogsDrawer(true)} />}
        {activeDepartment === 'finance' && <FinancePortal onShowLogs={() => setShowLogsDrawer(true)} />}
        {activeDepartment === 'time-office' && <TimeOfficePortal onShowLogs={() => setShowLogsDrawer(true)} />}
        {activeDepartment === 'canteen' && <CanteenPortal onShowLogs={() => setShowLogsDrawer(true)} />}
        {activeDepartment === 'transport' && <TransportPortal onShowLogs={() => setShowLogsDrawer(true)} />}
        {activeDepartment === 'sim' && <SimPortal onShowLogs={() => setShowLogsDrawer(true)} />}
        {activeDepartment === 'uniform' && <UniformPortal onShowLogs={() => setShowLogsDrawer(true)} />}
        {activeDepartment === 'guesthouse' && <GuesthousePortal onShowLogs={() => setShowLogsDrawer(true)} />}
        {activeDepartment === 'events' && <EventsPortal onShowLogs={() => setShowLogsDrawer(true)} />}
        {activeDepartment === 'assembly' && <AssemblyPortal onShowLogs={() => setShowLogsDrawer(true)} />}
        {activeDepartment === 'technician' && <TechnicianPortal onShowLogs={() => setShowLogsDrawer(true)} />}

        {/* Placeholder for other portals */}
        {!['reception', 'hr', 'finance', 'time-office', 'canteen', 'transport', 'sim', 'uniform', 'guesthouse', 'events', 'assembly', 'technician'].includes(activeDepartment) && (
          <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-sky-50 flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-[#1B254B] mb-4">
                {departments.find(d => d.id === activeDepartment)?.name} Portal
              </h2>
              <p className="text-gray-600 mb-6">Coming Soon...</p>
              <Button
                onClick={handleLogout}
                className="bg-gradient-to-r from-[#0B4DA2] to-[#042A5B] text-white"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        )}

        {/* Floating Access Logs Toggle Button */}
        <div className="fixed bottom-6 right-6 z-50">
          <button
            onClick={() => setShowLogsDrawer(!showLogsDrawer)}
            className="flex items-center gap-2 bg-gradient-to-r from-[#0B4DA2] to-[#042A5B] hover:from-[#0A3C8A] hover:to-[#031B3A] text-white font-bold px-5 py-3 rounded-full shadow-2xl transition-all duration-300 transform hover:-translate-y-0.5 border border-white/25 cursor-pointer z-40"
          >
            <Building2 className="w-5 h-5 text-blue-300" />
            <span>Portal Logs</span>
          </button>
        </div>

        {/* Slide-over Logs Drawer */}
        {showLogsDrawer && (
          <div className="fixed inset-0 z-50 overflow-hidden">
            {/* Backdrop */}
            <div 
              className="absolute inset-0 bg-[#042A5B]/40 backdrop-blur-sm transition-opacity"
              onClick={() => setShowLogsDrawer(false)}
            />
            
            <div className="fixed inset-y-0 right-0 pl-10 max-w-full flex">
              <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col h-full border-l border-gray-200">
                {/* Header */}
                <div className="px-6 py-5 bg-gradient-to-r from-[#0B4DA2] to-[#042A5B] text-white flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold">Portal Access History</h3>
                    <p className="text-xs text-blue-200 mt-0.5">Active logs for {departments.find(d => d.id === activeDepartment)?.name}</p>
                  </div>
                  <button 
                    onClick={() => setShowLogsDrawer(false)}
                    className="p-1.5 hover:bg-white/10 rounded-xl transition-colors text-white"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                  {loadingLogs && accessLogs.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20 text-gray-400">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#0B4DA2] mb-3"></div>
                      <span className="text-sm font-medium">Fetching access records...</span>
                    </div>
                  ) : accessLogs.length === 0 ? (
                    <div className="text-center py-20 text-gray-400">
                      <Shield className="w-12 h-12 mx-auto mb-3 opacity-30 text-gray-500" />
                      <p className="text-sm font-medium">No login logs found for this portal.</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {accessLogs.map((log: any) => {
                        const loginDate = new Date(log.loginTime);
                        const logoutDate = log.logoutTime ? new Date(log.logoutTime) : null;
                        
                        return (
                          <div 
                            key={log._id} 
                            className="p-4 bg-gray-50 rounded-2xl border border-gray-150 flex flex-col hover:bg-gray-100/50 transition-colors"
                          >
                            <div className="flex justify-between items-start">
                              <div>
                                <h4 className="text-sm font-bold text-gray-900">{log.userName}</h4>
                                <p className="text-xs text-gray-500 font-semibold">{log.userEmpId}</p>
                              </div>
                              {logoutDate ? (
                                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-gray-200 text-gray-600">
                                  Logged Out
                                </span>
                              ) : (
                                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-green-50 text-green-700 border border-green-200 flex items-center gap-1 animate-pulse">
                                  <span className="w-1.5 h-1.5 bg-green-600 rounded-full"></span>
                                  Active Now
                                </span>
                              )}
                            </div>
                            
                            <div className="mt-3 pt-2.5 border-t border-gray-100 flex flex-col gap-1 text-[11px] text-gray-500">
                              <div className="flex justify-between">
                                <span className="font-medium">Checked In:</span>
                                <span className="font-bold text-gray-700">
                                  {loginDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} ({loginDate.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })})
                                </span>
                              </div>
                              <div className="flex justify-between">
                                <span className="font-medium">Checked Out:</span>
                                <span className="font-bold text-gray-700">
                                  {logoutDate ? (
                                    `${logoutDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} (${logoutDate.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })})`
                                  ) : (
                                    '--:--'
                                  )}
                                </span>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }


  // Login screen - CU-IMS style with SMG blue theme
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0B4DA2] via-[#042A5B] to-[#0B4DA2] relative overflow-hidden">
      {/* Animated Background Particles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-white/10 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}

      {/* Header with Logo */}
      <div className="relative z-10 pt-8 pb-6">
        <motion.div
          className="flex flex-col items-center justify-center"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Company Logo */}
          <div className="bg-white rounded-2xl px-8 py-4 shadow-2xl mb-6 flex items-center gap-4">
            <img
              src="/Company Logo.jpg"
              alt="SMG Logo"
              className="h-16 w-auto object-contain"
            />
            <div className="border-l-2 border-gray-200 pl-4">
              <span className="text-3xl font-extrabold text-[#0B4DA2] block">SMG Electric</span>
              <span className="text-sm font-medium text-gray-500">Scooter Ltd.</span>
            </div>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white text-center mb-2">
            Department Portals
          </h1>
          <p className="text-white/80 text-lg">Select your department to continue</p>
        </motion.div>
      </div>

      {/* Department Cards Grid */}
      <div className="relative z-10 px-4 md:px-6 lg:px-8 pb-8">
        <div className="max-w-[1600px] mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {departments.map((dept, index) => (
              <motion.div
                key={dept.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
                whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
              >
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden h-full flex flex-col hover:shadow-2xl transition-shadow duration-300">
                  {/* Card Content */}
                  <div className="p-6 flex-1 flex flex-col">
                    {/* Icon */}
                    <div className="flex justify-center mb-4">
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${dept.color} flex items-center justify-center shadow-lg`}>
                        <dept.icon className="w-8 h-8 text-white" />
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-[#1B254B] text-center mb-3">
                      {dept.name}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-500 text-sm text-center flex-1 leading-relaxed">
                      {dept.description}
                    </p>

                    {/* Login Button */}
                    <div className="mt-4">
                      <Button
                        onClick={() => handleDepartmentSelect(dept.id)}
                        className="w-full bg-gradient-to-r from-[#0B4DA2] to-[#042A5B] hover:from-[#0A3C8A] hover:to-[#031B3A] text-white font-bold py-3 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl"
                      >
                        Login Now
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 py-6 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <p className="text-white/60 text-sm">
            © 2025 SMG Electric Scooter Ltd. All rights reserved.
          </p>
          <p className="text-white/40 text-xs mt-2">
            Contact IT Support for access issues
          </p>
        </motion.div>
      </div>
    </div>
  );
}