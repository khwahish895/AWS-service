import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { 
  LayoutDashboard, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Wallet, 
  PieChart as PieChartIcon, 
  Clock, 
  Plus,
  ArrowRightLeft,
  Search,
  Settings,
  Bell,
  LogOut
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { api } from '@/lib/api';
import { motion, AnimatePresence } from 'motion/react';

// Mock data for charts
const BAR_DATA = [
  { name: 'Mon', income: 400, expense: 240 },
  { name: 'Tue', income: 300, expense: 139 },
  { name: 'Wed', income: 200, expense: 980 },
  { name: 'Thu', income: 278, expense: 390 },
  { name: 'Fri', income: 189, expense: 480 },
  { name: 'Sat', income: 239, expense: 380 },
  { name: 'Sun', income: 349, expense: 430 },
];

const PIE_DATA = [
  { name: 'Food', value: 400 },
  { name: 'Rent', value: 1200 },
  { name: 'Travel', value: 300 },
  { name: 'Utilities', value: 200 },
];

const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444'];

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = React.useState(false);
  const [loading, setLoading] = React.useState(true);
  const [stats, setStats] = React.useState<any>(null);
  const [transactions, setTransactions] = React.useState<any[]>([]);
  const [user, setUser] = React.useState<any>(null);

  // Auth check
  React.useEffect(() => {
    const token = localStorage.getItem('fintrack_token');
    const storedUser = localStorage.getItem('fintrack_user');
    if (token && storedUser) {
      setIsAuthenticated(true);
      setUser(JSON.parse(storedUser));
      fetchData();
    } else {
      setLoading(false);
    }
  }, []);

  const fetchData = async () => {
    try {
      const [statsData, transactionsData] = await Promise.all([
        api.dashboard.getStats(),
        api.dashboard.getTransactions()
      ]);
      setStats(statsData);
      setTransactions(transactionsData);
    } catch (err) {
      console.error('Failed to fetch data', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const { token, user } = await api.auth.login({ email: 'user@example.com', password: 'password123' });
      localStorage.setItem('fintrack_token', token);
      localStorage.setItem('fintrack_user', JSON.stringify(user));
      setIsAuthenticated(true);
      setUser(user);
      fetchData();
    } catch (err) {
      alert('Login failed. Use user@example.com / password123');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('fintrack_token');
    localStorage.removeItem('fintrack_user');
    setIsAuthenticated(false);
    setUser(null);
  };

  if (loading) {
    return <div className="h-screen w-full flex items-center justify-center font-mono text-xs tracking-widest text-[#404040]">_INITIALIZING_FINTRACK_CORE_</div>;
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] text-white flex flex-col p-10 md:p-20 font-sans">
        <header className="mb-20">
          <h1 className="max-w-[800px]">FinTrack Access</h1>
          <div className="status-pill mt-4">Security Protocol Active</div>
        </header>

        <Card className="w-full max-w-md border-2 border-white bg-transparent p-0 rounded-none self-start">
          <CardHeader className="pb-4">
            <span className="label-mono mb-0">Identity Gateway</span>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold text-[#404040] font-mono">_USER_ID</label>
                <Input type="email" placeholder="email@example.com" defaultValue="user@example.com" className="bg-transparent border-white text-white rounded-none h-12" required />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold text-[#404040] font-mono">_SECRET_KEY</label>
                <Input type="password" placeholder="••••••••" defaultValue="password123" className="bg-transparent border-white text-white rounded-none h-12" required />
              </div>
              <Button type="submit" className="w-full bg-[#00FF94] hover:bg-[#00FF94]/80 text-[#0A0A0A] rounded-none h-14 font-black uppercase text-[14px]">
                Establish Link
              </Button>
            </form>
          </CardContent>
        </Card>

        <footer className="mt-auto border-t border-[#404040] pt-10 flex justify-between font-mono text-[11px] text-[#404040] uppercase">
          <div>FINTRACK_PRO // V1.0.4</div>
          <div>ENCRYPTION: AES-256</div>
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white flex flex-col p-8 md:p-12 font-sans relative overflow-x-hidden">
      <div className="text-[160px] opacity-[0.03] fixed -bottom-10 -right-10 font-black pointer-events-none select-none leading-none tracking-tighter">01</div>
      
      {/* Header Section */}
      <header className="flex flex-col md:flex-row justify-between items-start mb-16 gap-8">
        <div>
          <h1 className="max-w-[700px]">FinTrack Pro</h1>
          <div className="flex gap-4 items-center">
            <div className="status-pill">Production Ready</div>
            <button onClick={handleLogout} className="font-mono text-[10px] uppercase text-[#404040] hover:text-[#00FF94]">_TERMINATE_SESSION</button>
          </div>
        </div>
        
        <div className="text-right">
          <span className="label-mono">Session Context</span>
          <div className="stat-large">{user?.email?.split('@')[0]}</div>
          <p className="text-[#404040] font-mono text-xs uppercase mt-1">AWS_US_EAST_1 // STABLE</p>
        </div>
      </header>

      {/* Main Grid */}
      <main className="grid grid-cols-1 lg:grid-cols-3 gap-12 flex-1 items-start">
        
        {/* Column 1: Core Metrics */}
        <div className="space-y-12">
          <section>
            <span className="label-mono text-primary border-primary">System Health</span>
            <div className="stat-large text-primary">STABLE</div>
            <div className="w-full h-1 bg-[#1A1A1A] mt-4 relative overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: "94%" }}
                className="h-full bg-primary" 
              />
            </div>
            <p className="text-[#404040] font-mono text-[10px] mt-2 uppercase tracking-widest">_Uptime_24h: 99.98%</p>
          </section>

          <section className="space-y-6">
            <span className="label-mono">Deployment Stack</span>
            <div className="arch-box">
               <span className="text-[10px] uppercase font-mono text-[#404040] absolute top-4 left-5">Frontend Edge</span>
               <div className="stat-large text-[28px]">CloudFront</div>
               <p className="text-[#404040] text-xs font-mono uppercase mt-1">S3_STATIC_ORIGIN</p>
               <div className="absolute -right-4 top-1/2 -translate-y-1/2 text-2xl text-[#404040]">→</div>
            </div>
            <div className="arch-box">
               <span className="text-[10px] uppercase font-mono text-[#404040] absolute top-4 left-5">Compute Layer</span>
               <div className="stat-large text-[28px]">EC2 Cluster</div>
               <p className="text-[#404040] text-xs font-mono uppercase mt-1">Auto-Scale.Active</p>
            </div>
          </section>
        </div>

        {/* Column 2: Data Visuals */}
        <div className="space-y-12">
          <section className="space-y-6">
            <span className="label-mono">Flow Analysis</span>
            <div className="h-[280px] w-full border border-[#1A1A1A] p-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={BAR_DATA} margin={{ top: 0, right: 0, left: -25, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="0" vertical={false} stroke="#1A1A1A" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#404040', fontFamily: 'monospace' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#404040', fontFamily: 'monospace' }} />
                  <Bar dataKey="income" fill="#00FF94" radius={0} barSize={16} />
                  <Bar dataKey="expense" fill="#FFFFFF" radius={0} barSize={16} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>

          <section className="space-y-4">
            <span className="label-mono">Asset Allocation</span>
            <div className="space-y-2">
              {PIE_DATA.map((item, idx) => (
                <div key={item.name} className="flex justify-between items-center py-4 border-b border-[#1A1A1A]">
                  <div className="flex items-center gap-4">
                    <span className="text-xl font-bold">{item.name}</span>
                    <span className="font-mono text-[10px] text-primary border border-primary px-2 py-0.5 rounded-sm">_TAG_{idx}</span>
                  </div>
                  <span className="stat-large text-[20px]">${item.value}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Column 3: Real-time Stats */}
        <div className="space-y-12">
          <section>
             <span className="label-mono">Available Balance</span>
             <div className="stat-large">${stats?.balance?.toLocaleString()}</div>
             <p className="text-[#404040] font-mono text-[10px] mt-1 uppercase">_LAST_SETTLED_SYNC_READY</p>
          </section>

          <section>
             <span className="label-mono">Cumulative Pay</span>
             <div className="stat-large text-primary">${stats?.totalIncome?.toLocaleString()}</div>
             <p className="text-[#404040] font-mono text-[10px] mt-1 uppercase">_TREND_POSITIVE_12.4%</p>
          </section>

          <section>
             <span className="label-mono">Network latency</span>
             <div className="stat-large text-white">142<span className="text-lg text-[#404040]">ms</span></div>
             <p className="text-[#404040] font-mono text-[10px] mt-1 uppercase">_CLOUD_PING_CRITICAL_PATH</p>
          </section>

          <section>
             <span className="label-mono">Auth Token Status</span>
             <div className="stat-large text-[24px] uppercase truncate">JWT_ACTIVE_SESSION</div>
             <p className="text-[#404040] font-mono text-[10px] mt-1 uppercase">_EXPIRES_IN_48_MIN</p>
          </section>
        </div>

      </main>

      {/* Footer Area */}
      <footer className="mt-20 border-t border-[#404040] pt-6 flex flex-col md:flex-row justify-between font-mono text-[11px] text-[#404040] uppercase items-center gap-4">
        <div className="flex gap-8">
          <span>PROJECT: FINTRACK_CORE_PROD</span>
          <span className="hidden md:inline">SYSTEM: ASIA_PACIFIC_1</span>
        </div>
        <div className="flex gap-8">
          <span>SECURITY: AES-256_ACTIVE</span>
          <span>DB: RDS_CONNECTED</span>
        </div>
      </footer>
    </div>
  );
}

function NavItem({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <button className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 ${active ? 'bg-black text-white shadow-lg shadow-black/10' : 'text-gray-500 hover:bg-gray-100 hover:text-black'}`}>
      {icon}
      <span className="text-sm font-semibold tracking-tight">{label}</span>
      {active && <motion.div layoutId="activeNav" className="ml-auto w-1.5 h-1.5 rounded-full bg-white" />}
    </button>
  );
}

function StatCard({ title, value, change, trend, icon }: { title: string, value: string, change: string, trend: 'up' | 'down', icon: React.ReactNode }) {
  return (
    <Card className="border-gray-200/60 shadow-sm hover:shadow-md transition-shadow duration-300">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-xs font-bold uppercase tracking-widest text-gray-400">{title}</CardTitle>
        <div className="p-2 bg-gray-50 rounded-xl">{icon}</div>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold tracking-tight">{value}</div>
        <div className="flex items-center gap-1.5 mt-2">
          <Badge variant="secondary" className={`text-[10px] font-bold ${trend === 'up' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
            {change}
          </Badge>
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">vs last period</span>
        </div>
      </CardContent>
    </Card>
  );
}
