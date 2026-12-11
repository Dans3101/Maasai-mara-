import React, { useEffect, useState } from 'react';
import {
  Bell,
  BookOpen,
  Building,
  Calendar,
  ChevronRight,
  CreditCard,
  FileText,
  HelpCircle,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Search,
  ShieldCheck,
  User,
  Users,
  Bookmark,
  Laptop,
  MoreVertical,
} from 'lucide-react';
import type { PortalView } from '../types/auth';

const OFFICIAL_LOGO_URL = '/assets/aistudio/Screenshot_20261211_073015_PDF_Reader_-_Hi_Read_344d78a8.jpg';

interface StudentDashboardViewProps {
  identifier: string;
  onSignOut: () => void;
  onNavigate: (view: PortalView) => void;
}

export const StudentDashboardView: React.FC<StudentDashboardViewProps> = ({
  identifier,
  onSignOut,
}) => {
  const [sidebarFolded, setSidebarFolded] = useState(false);
  const [activeMenu, setActiveMenu] = useState('Dashboard');
  const [displayName, setDisplayName] = useState('Musembi');
  const [feeBalance, setFeeBalance] = useState('295,063.12');

  useEffect(() => {
    try {
      const cleanId = identifier.trim().toUpperCase();
      const savedName = window.localStorage.getItem(`mmarau_name_${cleanId}`);
      if (savedName) {
        setDisplayName(savedName);
      } else if (identifier && !identifier.includes('/')) {
        const cap = identifier.charAt(0).toUpperCase() + identifier.slice(1).toLowerCase();
        setDisplayName(cap);
      } else if (identifier) {
        setDisplayName('Student');
      }

      const savedBalance = window.localStorage.getItem(`mmarau_balance_${cleanId}`);
      if (savedBalance) {
        setFeeBalance(savedBalance);
      }
    } catch {
      // fallback
    }
  }, [identifier]);

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard },
    { name: 'Socials', icon: Users },
    { name: 'Message', icon: MessageSquare },
    { name: 'Admission', icon: FileText },
    { name: 'Academic', icon: BookOpen },
    { name: 'Repository', icon: Search },
    { name: 'Financials', icon: CreditCard },
    { name: 'Timetable', icon: Calendar },
    { name: 'Online Survey', icon: FileText },
    { name: 'Evaluations', icon: ShieldCheck },
    { name: 'Complaints', icon: Inbox },
    { name: 'FAQs', icon: HelpCircle },
    { name: 'Virtual Assistant', icon: User },
  ];

  const registeredUnits = [
    {
      name: 'Ethics in Criminal Justice System',
      code: 'PHG 3138-1',
      status: 'Approved',
    },
    {
      name: 'Incarceration and Rehabilitation Process',
      code: 'CRP 3125-1',
      status: 'Approved',
    },
    {
      name: 'Juvenile Delinquency and Youth Crime',
      code: 'CRP 3123-1',
      status: 'Approved',
    },
    {
      name: 'Law of Evidence',
      code: 'CRP 3126-1',
      status: 'Approved',
    },
    {
      name: 'Prison Administration & Management',
      code: 'CRP 3124-1',
      status: 'Approved',
    },
    {
      name: 'Procedural Law and Admissibility of Evidence',
      code: 'CRP 3122-1',
      status: 'Approved',
    },
    {
      name: 'Rehabilitation of Mentally Disordered Offenders',
      code: 'CRP 3127-1',
      status: 'Approved',
    },
  ];

  return (
    <div className="flex min-h-screen w-full bg-[#F4F2EE] text-[#1C1917]">
      {/* Left Red Sidebar - Foldable with 3 dots toggle */}
      <aside
        aria-label="Student Portal Navigation"
        className={`flex flex-col justify-between bg-[#E63946] text-white transition-all duration-300 shrink-0 ${
          sidebarFolded ? 'w-16' : 'w-64'
        }`}
      >
        <div className="flex flex-col">
          {/* Sidebar Top Header with 3 dots fold toggle */}
          <div className="flex h-16 items-center justify-between border-b border-white/15 px-3">
            {!sidebarFolded ? (
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full border border-[#D4A373] bg-white">
                  <img
                    src={OFFICIAL_LOGO_URL}
                    alt="MMU Seal"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>
                <span className="font-serif text-xs font-bold tracking-tight truncate">
                  Maasai Mara University
                </span>
              </div>
            ) : (
              <div className="mx-auto">
                <div className="relative h-8 w-8 overflow-hidden rounded-full border border-[#D4A373] bg-white">
                  <img
                    src={OFFICIAL_LOGO_URL}
                    alt="MMU Seal"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => setSidebarFolded((prev) => !prev)}
              aria-label={sidebarFolded ? 'Expand Sidebar' : 'Fold Sidebar'}
              title="Fold / Unfold Menu"
              className="rounded-md p-1.5 text-white/80 transition-colors hover:bg-white/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <MoreVertical className="h-5 w-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="flex-1 space-y-1 px-2 py-4">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeMenu === item.name;
              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => setActiveMenu(item.name)}
                  title={item.name}
                  className={`flex w-full items-center rounded-lg px-2.5 py-2.5 text-sm font-medium transition-colors ${
                    sidebarFolded ? 'justify-center' : 'justify-between'
                  } ${
                    isActive
                      ? 'bg-[#C89B3C] text-white font-semibold shadow-sm'
                      : 'text-white/95 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {!sidebarFolded && <span className="truncate text-xs">{item.name}</span>}
                  </div>
                  {!sidebarFolded && item.name !== 'Dashboard' && (
                    <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer Copyright */}
        {!sidebarFolded && (
          <div className="border-t border-white/15 px-4 py-4 text-[11px] text-white/90 truncate">
            <p>©2026 - ABNO Softwares International</p>
          </div>
        )}
      </aside>

      {/* Main Content Wrapper */}
      <div className="flex flex-1 flex-col min-w-0">
        {/* Top Navbar */}
        <header className="sticky top-0 z-35 flex h-16 items-center justify-between border-b border-[#E7E5E4] bg-white px-6 shadow-xs">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setSidebarFolded((prev) => !prev)}
              aria-label="Toggle Sidebar Folding"
              className="rounded-lg p-2 text-[#57534E] hover:bg-[#F5F5F4] hover:text-[#1C1917] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B3C]"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="relative">
                <button
                  type="button"
                  aria-label="Notifications"
                  className="relative rounded-full p-2 text-[#57534E] hover:bg-[#F5F5F4] hover:text-[#1C1917] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B3C]"
                >
                  <Bell className="h-5 w-5" />
                  <span className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#E63946] text-[10px] font-bold text-white">
                    0
                  </span>
                </button>
              </div>

              <div className="flex items-center gap-2 rounded-full border border-[#E7E5E4] bg-[#FCFAF7] py-1 pl-1 pr-3 shadow-2xs">
                <span className="text-xs font-semibold text-[#E63946]">Hi, {displayName}</span>
                <span className="text-xs text-[#57534E]">▼</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onSignOut}
              title="Sign Out"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#D6D3D1] bg-white px-3 py-1.5 text-xs font-semibold text-[#E63946] transition-colors hover:bg-[#E63946] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B3C]"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </header>

        {/* Main Dashboard Content Area */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {/* Top Breadcrumb & Finance / View Statement Layout */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <span className="font-serif text-base font-bold text-[#E63946]">
              Dashboard
            </span>

            <div className="flex flex-col items-end">
              <span className="text-xs font-semibold text-[#E63946]">Finance</span>
              <button
                type="button"
                onClick={() => alert('Viewing fee statement ledger for ' + identifier)}
                className="text-xs font-bold text-[#E63946] hover:underline"
              >
                View Statement
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
            {/* Left & Center Columns */}
            <div className="space-y-6 lg:col-span-8 min-w-0">
              {/* Welcome Card */}
              <div className="relative overflow-hidden rounded-2xl border border-[#E7E5E4] bg-white p-6 shadow-xs">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="max-w-md">
                    <h2 className="font-serif text-2xl font-bold tracking-tight text-[#E63946] sm:text-3xl">
                      Welcome<br />back, {displayName}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
                      We&apos;re delighted to have you. Need help on system walk through? Navigate to virtual assistant on the side menu
                    </p>
                  </div>
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-[#E63946]/10 text-[#E63946]">
                    <Laptop className="h-10 w-10" />
                  </div>
                </div>
              </div>

              {/* Current Registered Units */}
              <div className="rounded-2xl border border-[#E7E5E4] bg-white shadow-xs overflow-hidden">
                <div className="flex items-center justify-between border-b border-[#E7E5E4] px-6 py-4">
                  <h3 className="font-serif text-base font-bold text-[#E63946]">
                    Current Registered Units
                  </h3>
                  <button
                    type="button"
                    onClick={() => alert('All units registered for Semester I 2026/2027.')}
                    className="text-xs font-semibold text-[#E63946] hover:underline"
                  >
                    View All
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-[#E7E5E4] bg-[#FCFAF7] text-xs font-semibold text-[#57534E]">
                      <tr>
                        <th scope="col" className="px-6 py-3">Unit Name</th>
                        <th scope="col" className="px-6 py-3">Unit Code</th>
                        <th scope="col" className="px-6 py-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E7E5E4]">
                      {registeredUnits.map((unit) => (
                        <tr key={unit.code} className="hover:bg-[#FCFAF7]/50">
                          <td className="px-6 py-3.5 font-medium text-[#1C1917]">
                            {unit.name}
                          </td>
                          <td className="px-6 py-3.5 font-mono text-xs text-[#57534E]">
                            {unit.code}
                          </td>
                          <td className="px-6 py-3.5">
                            <span className="font-semibold text-[#1C1917]">
                              {unit.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Right Column (Pure Blue Fee Balance, Session, Hostel Info) */}
            <div className="space-y-6 lg:col-span-4 min-w-0">
              {/* Fee Balance Card - Pure Vibrant Blue displaying dynamic fee balance */}
              <div className="relative overflow-hidden rounded-2xl bg-[#0056B3] p-6 text-white shadow-md">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-serif text-base font-bold leading-snug">
                      Fee<br />Balance
                    </h3>
                  </div>
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#0056B3] shadow-sm">
                    <Bookmark className="h-4 w-4 fill-current" />
                  </div>
                </div>
                <div className="mt-6">
                  <p className="text-xl font-bold tracking-tight sm:text-2xl font-mono">
                    KES<br />{feeBalance}
                  </p>
                </div>
              </div>

              {/* Current Session Card */}
              <div className="rounded-2xl border border-[#E7E5E4] bg-[#1B263B] p-6 text-white shadow-md">
                <div className="space-y-3">
                  <div>
                    <p className="font-serif text-sm font-bold tracking-wide">
                      SEMESTER 1<br />2026/2027
                    </p>
                    <p className="mt-1 text-[11px] leading-relaxed text-white/80 uppercase">
                      BACHELOR OF ARTS IN CRIMINOLOGY AND PENOLOGY
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#C89B3C]">
                      Current Session Progress
                    </p>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/20">
                      <div className="h-full bg-[#0056B3]" style={{ width: '83%' }} />
                    </div>
                    <p className="mt-1 text-right text-[10px] text-white/70">83%</p>
                  </div>
                </div>
              </div>

              {/* Hostel Info Card */}
              <div className="rounded-2xl border border-[#E7E5E4] bg-white p-6 shadow-xs">
                <h3 className="font-serif text-base font-bold text-[#E63946]">
                  Hostel<br />info
                </h3>
                <div className="mt-4 flex items-center justify-center rounded-xl border border-[#E7E5E4] bg-[#FCFAF7] p-6 text-[#E63946]">
                  <Building className="h-10 w-10" />
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
