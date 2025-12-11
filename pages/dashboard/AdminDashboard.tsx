import React from 'react';
import { Link } from 'react-router-dom';
import { Users, MapPin, Thermometer, Bell, ClipboardList, AlertTriangle, ArrowRight, Settings } from 'lucide-react';
import Card from '../../components/ui/Card';
import StatCard from '../../components/dashboard/StatCard';
import AlertItem from '../../components/dashboard/AlertItem';
import Button from '../../components/ui/Button';
import { mockCustomers, mockLocations, mockAlerts, mockRequests } from '../../utils/mockData';

const AdminDashboard: React.FC = () => {
  // Calculate Stats
  const totalCustomers = mockCustomers.length;
  const totalLocations = mockLocations.length;
  const totalSensors = mockLocations.reduce((acc, loc) => acc + loc.subStores.reduce((sAcc, sub) => sAcc + sub.sensors.length, 0), 0);
  const pendingRequests = mockRequests.filter(r => r.status === 'pending').length;
  const activeAlerts = mockAlerts.filter(a => a.status === 'active');

  const ActionCard = ({ icon: Icon, title, desc, to, colorClass }: { icon: any, title: string, desc: string, to: string, colorClass: string }) => (
    <Link to={to} className="group block h-full">
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-100 dark:border-slate-700 shadow-sm hover:shadow-lg dark:hover:shadow-glow/20 transition-all duration-300 h-full relative overflow-hidden">
        <div className={`absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110 duration-500`}>
           <Icon className="w-24 h-24" />
        </div>
        
        <div className="relative z-10 flex flex-col h-full">
           <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${colorClass} shadow-sm group-hover:scale-110 transition-transform duration-300`}>
              <Icon className="w-6 h-6" />
           </div>
           <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1 group-hover:text-primary transition-colors">{title}</h3>
           <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 flex-grow">{desc}</p>
           
           <div className="flex items-center text-xs font-bold text-primary dark:text-blue-400 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
             Open Action <ArrowRight className="ml-1 w-3 h-3" />
           </div>
        </div>
      </div>
    </Link>
  );

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">System Overview</h2>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Real-time status of all client systems.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <StatCard 
          title="Total Customers" 
          value={totalCustomers} 
          icon={<Users className="h-5 w-5" />} 
        />
        <StatCard 
          title="Total Locations" 
          value={totalLocations} 
          icon={<MapPin className="h-5 w-5" />} 
        />
        <StatCard 
          title="Total Sensors" 
          value={totalSensors} 
          icon={<Thermometer className="h-5 w-5" />} 
        />
        <StatCard 
          title="Pending Requests" 
          value={pendingRequests} 
          icon={<ClipboardList className="h-5 w-5" />} 
          trend="+3" trendUp={false}
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Active Alerts Section */}
        <div className="xl:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center">
              <AlertTriangle className="h-5 w-5 text-red-500 mr-2" />
              Active System Alerts
            </h2>
            <Link to="/admin/alerts">
              <Button size="sm" variant="outline">View All Alerts</Button>
            </Link>
          </div>
          
          <div className="space-y-4">
            {activeAlerts.length === 0 ? (
              <Card className="p-8 text-center text-gray-500 dark:text-gray-400 border-dashed">No active alerts. System is healthy.</Card>
            ) : (
              activeAlerts.map(alert => (
                <AlertItem key={alert.id} alert={alert} />
              ))
            )}
          </div>
        </div>

        {/* Quick Actions Grid */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Quick Actions</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-1 gap-4">
            <ActionCard 
               title="Review Requests" 
               desc="Check pending sensor installations." 
               icon={ClipboardList} 
               to="/admin/requests"
               colorClass="bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400"
            />
            <ActionCard 
               title="Resolve Alerts" 
               desc="Manage active critical alarms." 
               icon={Bell} 
               to="/admin/alerts"
               colorClass="bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400"
            />
            <ActionCard 
               title="Manage Sensors" 
               desc="Assign or troubleshoot units." 
               icon={Thermometer} 
               to="/admin/sensors"
               colorClass="bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400"
            />
             <ActionCard 
               title="System Settings" 
               desc="Configure global parameters." 
               icon={Settings} 
               to="/admin/settings"
               colorClass="bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;