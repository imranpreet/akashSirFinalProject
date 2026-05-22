import { Home, Calendar, MapPin, MessageSquare, Users, BarChart3, Plus, CheckCircle2, Filter, Link2, Lock, Activity } from 'lucide-react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useState } from 'react'

export default function Sidebar({ open, currentUser }) {
  const navigate = useNavigate()
  const location = useLocation()
  const [filtersActive, setFiltersActive] = useState(true)

  const menuItems = [
    { icon: Home, label: 'Dashboard', subtext: 'Open page', path: '/dashboard', bgColor: 'bg-indigo-500' },
    { icon: Calendar, label: 'Group Scheduling', subtext: 'Open page', path: '/scheduling', bgColor: 'bg-emerald-400' },
    { icon: MapPin, label: 'Activities', subtext: 'Open page', path: '/activities', bgColor: 'bg-teal-400' },
    { icon: MessageSquare, label: 'Polls & Voting', subtext: 'Active view', path: '/polls', bgColor: 'bg-pink-500' },
    { icon: Users, label: 'Social Connections', subtext: 'Open page', path: '/social', bgColor: 'bg-cyan-400' },
  ]

  const adminItems = currentUser?.role === 'admin' ? [
    { icon: BarChart3, label: 'Admin Dashboard', subtext: 'Manage app', path: '/admin', bgColor: 'bg-red-500' },
  ] : []

  // Ensure current path matches or default to dashboard for highlighting
  const currentPath = location.pathname === '/' ? '/dashboard' : location.pathname

  return (
    <>
      {open && <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" />}

      <div className={`${open ? 'translate-x-0' : '-translate-x-full'} fixed lg:translate-x-0 left-0 top-0 h-screen w-[280px] bg-[#fbf9f6] text-gray-900 transition-transform duration-300 z-40 flex flex-col border-r border-gray-200 overflow-y-auto overflow-x-hidden`}>
        
        {/* Logo Section */}
        <div className="p-6 pt-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center font-bold text-white text-xl shadow-lg shadow-blue-500/30">
              G
            </div>
            <div>
              <div className="text-[9px] font-bold tracking-[0.2em] text-gray-500 uppercase mb-0.5">G A T H E R</div>
              <h2 className="font-black text-lg tracking-tight leading-none text-gray-900">Weekend Planner</h2>
            </div>
          </div>
        </div>

        {/* Main Navigation */}
        <nav className="flex-1 px-4 py-2 space-y-1">
          <p className="text-[10px] font-bold tracking-widest text-gray-400 uppercase px-4 mb-4 mt-2">MAIN MENU</p>
          
          {menuItems.map((item) => {
            const isActive = currentPath === item.path
            return (
              <button 
                key={item.path} 
                onClick={() => navigate(item.path)} 
                className={`w-full flex items-center gap-4 px-3 py-2.5 rounded-[1.5rem] transition-all group ${
                  isActive 
                    ? 'bg-white border-[2.5px] border-gray-900 shadow-sm' 
                    : 'hover:bg-white/60 border-[2.5px] border-transparent'
                }`}
              >
                <div className={`w-11 h-11 rounded-full flex items-center justify-center text-white shadow-inner flex-shrink-0 ${item.bgColor}`}>
                  <item.icon className="w-5 h-5" strokeWidth={2.5} />
                </div>
                <div className="text-left">
                  <div className={`font-bold text-[15px] ${isActive ? 'text-gray-900' : 'text-gray-700 group-hover:text-gray-900'}`}>{item.label}</div>
                  <div className={`text-xs ${isActive ? 'text-gray-500 font-medium' : 'text-gray-400'}`}>
                    {isActive ? item.subtext : 'Open page'}
                  </div>
                </div>
              </button>
            )
          })}

          {adminItems.length > 0 && (
            <>
              <p className="text-[10px] font-bold tracking-widest text-gray-400 uppercase px-4 mt-8 mb-4">ADMIN</p>
              {adminItems.map((item) => {
                const isActive = currentPath === item.path
                return (
                  <button 
                    key={item.path} 
                    onClick={() => navigate(item.path)} 
                    className={`w-full flex items-center gap-4 px-3 py-2.5 rounded-[1.5rem] transition-all group ${
                      isActive 
                        ? 'bg-white border-[2.5px] border-gray-900 shadow-sm' 
                        : 'hover:bg-white/60 border-[2.5px] border-transparent'
                    }`}
                  >
                    <div className={`w-11 h-11 rounded-full flex items-center justify-center text-white shadow-inner flex-shrink-0 ${item.bgColor}`}>
                      <item.icon className="w-5 h-5" strokeWidth={2.5} />
                    </div>
                    <div className="text-left">
                      <div className={`font-bold text-[15px] ${isActive ? 'text-gray-900' : 'text-gray-700 group-hover:text-gray-900'}`}>{item.label}</div>
                      <div className={`text-xs ${isActive ? 'text-gray-500 font-medium' : 'text-gray-400'}`}>
                        {isActive ? item.subtext : 'Open page'}
                      </div>
                    </div>
                  </button>
                )
              })}
            </>
          )}

          {/* Quick Actions */}
          <div className="mt-8 px-2">
            <div className="bg-white rounded-[2rem] p-5 shadow-sm border border-gray-100/50">
              <p className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-4">QUICK ACTIONS</p>
              
              <button 
                onClick={() => navigate('/activities')}
                className="w-full flex items-center justify-between bg-[#0f766e] text-white px-4 py-3.5 rounded-[1rem] hover:bg-teal-800 transition-colors mb-2 shadow-sm">
                <div className="flex items-center gap-2 font-bold text-sm">
                  <Plus className="w-4 h-4" /> New plan
                </div>
                <CheckCircle2 className="w-4 h-4 text-teal-200" />
              </button>
              
              <button 
                onClick={() => setFiltersActive(!filtersActive)}
                className={`w-full flex items-center justify-between px-4 py-3.5 rounded-[1rem] transition-colors border ${
                  filtersActive 
                    ? 'bg-gray-900 text-white border-gray-900 shadow-md' 
                    : 'bg-white border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-50'
                }`}>
                <div className="flex items-center gap-2 font-bold text-sm">
                  <Filter className={`w-4 h-4 ${filtersActive ? 'text-white' : 'text-gray-500'}`} /> Smart filters
                </div>
                <span className={`text-xs font-bold ${filtersActive ? 'text-[#FF5A1F] animate-pulse' : 'text-gray-400'}`}>
                  {filtersActive ? 'Active' : 'Off'}
                </span>
              </button>
            </div>
          </div>
        </nav>

        {/* Bottom User Card */}
        <div className="p-4 mt-auto mb-4">
          <div 
            onClick={() => alert("Profile settings opened")}
            className="bg-white rounded-[2rem] p-5 shadow-sm border border-gray-100/50 cursor-pointer hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center font-bold text-white text-lg shadow-sm flex-shrink-0">
                {currentUser?.name ? currentUser.name.charAt(0).toUpperCase() : 'A'}
              </div>
              <div className="overflow-hidden">
                <div className="font-bold text-gray-900 text-sm truncate">
                  {currentUser?.name || 'arsh1232'}
                </div>
                <div className="text-[10px] text-gray-500 font-medium truncate">
                  Premium planning mode
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center mb-5 text-[10px] font-bold text-gray-400">
              <div className="flex items-center gap-1.5">
                <Link2 className="w-3.5 h-3.5 text-teal-500" /> 8 synced
              </div>
              <div className="flex items-center gap-1.5">
                3 plans locked
              </div>
            </div>

            <div className="bg-[#fbf9f6] rounded-xl p-3 border border-gray-100">
              <div className="text-[10px] font-bold text-gray-900 mb-2">Workspace progress</div>
              <div className="w-full bg-gray-200 rounded-full h-1.5 mb-2 overflow-hidden">
                <div className="bg-gradient-to-r from-teal-500 to-blue-600 h-1.5 rounded-full w-[68%]"></div>
              </div>
              <div className="text-[9px] font-medium text-gray-500">68% setup complete</div>
            </div>
          </div>
        </div>

      </div>
    </>
  )
}
