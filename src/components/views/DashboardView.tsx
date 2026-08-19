import React from 'react';
import { 
  Car, 
  SquareParking, 
  IndianRupee, 
  AlertTriangle, 
  Sparkles, 
  ShieldCheck, 
  Activity, 
  Zap 
} from 'lucide-react';
import { useParking } from '../../context/ParkingContext';
import { StatCard } from '../dashboard/StatCard';
import { CameraFeed } from '../dashboard/CameraFeed';
import { ParkingMap } from '../dashboard/ParkingMap';
import { ActivityFeed } from '../dashboard/ActivityFeed';
import { ViolationCenter } from '../dashboard/ViolationCenter';
import { AnalyticsSection } from '../dashboard/AnalyticsSection';
import { QuickActions } from '../dashboard/QuickActions';
import { ParkingTable } from '../dashboard/ParkingTable';

export const DashboardView: React.FC = () => {
  const { stats, setActiveView } = useParking();

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* 4 Major Statistics Cards as specified in Requirement #5 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Currently Parked */}
        <StatCard
          title="Currently Parked"
          value={stats.currentlyParked}
          subtitle={`/ ${stats.totalSpaces} cap`}
          icon={Car}
          accentColor="cyan"
          progress={stats.occupancyRate}
          trend={{
            value: '+12%',
            isPositive: true,
            label: 'vs yesterday peak',
          }}
          onClick={() => setActiveView('vehicles')}
        />

        {/* Card 2: Available Spaces */}
        <StatCard
          title="Available Spaces"
          value={stats.availableSpaces}
          subtitle="Real-time Free"
          icon={SquareParking}
          accentColor="emerald"
          progress={Math.round((stats.availableSpaces / stats.totalSpaces) * 100)}
          trend={{
            value: '36%',
            isPositive: true,
            label: 'current availability',
          }}
          onClick={() => setActiveView('parking')}
        />

        {/* Card 3: Today's Revenue */}
        <StatCard
          title="Today's Revenue"
          value={`₹${stats.todayRevenue.toLocaleString()}`}
          subtitle="FASTag + App"
          icon={IndianRupee}
          accentColor="emerald"
          trend={{
            value: '+24.2%',
            isPositive: true,
            label: 'exceeding daily target',
          }}
          onClick={() => setActiveView('billing')}
        />

        {/* Card 4: Active Violations */}
        <StatCard
          title="Active Violations"
          value={stats.activeViolations < 10 ? `0${stats.activeViolations}` : stats.activeViolations}
          subtitle="Needs Audit"
          icon={AlertTriangle}
          accentColor="amber"
          trend={{
            value: '-3',
            isPositive: false,
            label: 'pending verification',
          }}
          onClick={() => setActiveView('violations')}
        />
      </div>

      {/* Quick Action Shortcuts */}
      <QuickActions />

      {/* Grid: Live AI Camera Feed & Interactive Parking Map */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Left Column: Live AI Camera Section (6 cols) */}
        <div className="xl:col-span-6">
          <CameraFeed />
        </div>

        {/* Right Column: Interactive Parking Map Section (6 cols) */}
        <div className="xl:col-span-6">
          <ParkingMap />
        </div>
      </div>

      {/* AI Violation Center Section */}
      <ViolationCenter />

      {/* Grid: Analytics Charts & Live Parking Activity Feed */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Analytics Section (7 cols) */}
        <div className="xl:col-span-7">
          <AnalyticsSection />
        </div>

        {/* Live Parking Activity Stream (5 cols) */}
        <div className="xl:col-span-5">
          <ActivityFeed />
        </div>
      </div>

      {/* Recent Parking Data Table Section */}
      <ParkingTable />
    </div>
  );
};
