import { Lock, RefreshCw, Check, Clock, Loader2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'

export default function ActivitySuggestions({ currentUser }) {
  const navigate = useNavigate()
  const days = ['FRI 18', 'SAT 19', 'SUN 20', 'MON 21', 'TUE 22', 'WED 23', 'THU 24']
  const times = ['10:00', '12:00', '14:00', '16:00', '18:00', '20:00', '22:00']
  
  const [gridData, setGridData] = useState([
    [2, 4, 3, 2, 0, 1, 1], // 10:00
    [1, 6, 4, 1, 1, 1, 1], // 12:00
    [3, 8, 4, 1, 1, 0, 1], // 14:00
    [4, 6, 4, 1, 1, 1, 2], // 16:00
    [7, 4, 4, 3, 2, 1, 2], // 18:00
    [8, 8, 3, 3, 3, 3, 3], // 20:00
    [4, 6, 2, 1, 2, 2, 2], // 22:00
  ])

  const [selectedCell, setSelectedCell] = useState({ row: 5, col: 1 }) // Default SAT 20:00
  const [isSyncing, setIsSyncing] = useState(false)
  const [isLocking, setIsLocking] = useState(false)

  const handleSync = () => {
    setIsSyncing(true)
    setTimeout(() => {
      // Randomize some grid data slightly to simulate sync
      const newData = gridData.map(row => row.map(val => {
        const change = Math.floor(Math.random() * 3) - 1 // -1, 0, or 1
        return Math.max(0, Math.min(8, val + change))
      }))
      setGridData(newData)
      setIsSyncing(false)
    }, 1500)
  }

  const handleLock = () => {
    setIsLocking(true)
    setTimeout(() => {
      navigate('/polls')
    }, 1000)
  }

  const getCellColor = (val) => {
    if (val === 0) return 'bg-gray-100'
    if (val <= 2) return 'bg-[#ffe4d6]'
    if (val <= 4) return 'bg-[#ffc9b3]'
    if (val <= 6) return 'bg-[#ff9666]'
    if (val === 7) return 'bg-[#ff7a3e]'
    return 'bg-[#FF5A1F]' // 8
  }

  const syncMembers = [
    { name: 'Alex Rivera', status: 'GOOGLE CAL', dot: 'bg-emerald-500' },
    { name: 'Chloe Chen', status: 'GOOGLE CAL', dot: 'bg-emerald-500' },
    { name: 'Marcus Tate', status: 'SET BY HAND', dot: 'bg-yellow-500' },
    { name: 'Elena Vega', status: 'OUTLOOK', dot: 'bg-emerald-500' },
    { name: 'Jordan Sims', status: 'INVITE SENT', dot: 'bg-gray-300' },
    { name: 'Sami Park', status: 'GOOGLE CAL', dot: 'bg-emerald-500' },
    { name: 'Riley Knox', status: 'GOOGLE CAL', dot: 'bg-emerald-500' },
    { name: 'Leo Marsh', status: 'SET BY HAND', dot: 'bg-yellow-500' },
  ]

  return (
    <div className="min-h-screen bg-[#fbf9f6] text-gray-900 font-sans p-6 md:p-10">
      <div className="max-w-7xl mx-auto">
        {/* Navigation */}
        <nav className="flex justify-between items-center py-4 border-b border-gray-200 mb-12">
          <div className="text-3xl font-black tracking-tighter flex items-center">
            GATHER<span className="text-[#FF5A1F]">-</span>
          </div>
          <div className="hidden md:flex items-center gap-10 text-[11px] font-bold tracking-widest text-gray-400 uppercase">
            <span onClick={() => navigate('/dashboard')} className="hover:text-gray-900 cursor-pointer transition-colors">Overview</span>
            <span className="text-[#FF5A1F] cursor-pointer">Sync</span>
            <span onClick={() => navigate('/scheduling')} className="hover:text-gray-900 cursor-pointer transition-colors">Venues</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[11px] font-bold tracking-widest text-gray-400 uppercase hidden md:block">
              {currentUser?.name || 'Alex Rivera'}
            </span>
            <div className="w-10 h-10 rounded-full bg-[#FF5A1F] text-white flex items-center justify-center text-sm font-bold shadow-md">
              {currentUser?.name ? currentUser.name.substring(0,2).toUpperCase() : 'AR'}
            </div>
          </div>
        </nav>

        {/* Header Section */}
        <div className="mb-10">
          <div className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-4">
            Group • Tahoe Trip 2024
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="text-6xl md:text-7xl font-black tracking-tighter uppercase text-gray-900 leading-none mb-3">
                Overlap Grid
              </h1>
              <p className="font-serif italic text-2xl text-gray-400">
                Finding the perfect window for all 8 members.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={handleSync}
                disabled={isSyncing}
                className="flex items-center justify-center min-w-[160px] gap-2 px-5 py-3 rounded-full text-[10px] font-bold tracking-widest uppercase bg-white border border-gray-200 text-gray-600 hover:border-gray-300 transition-colors shadow-sm disabled:opacity-70">
                {isSyncing ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <RefreshCw className="w-3.5 h-3.5" />} 
                {isSyncing ? 'Syncing...' : 'Resync Calendars'}
              </button>
              <button 
                onClick={handleLock}
                className="flex items-center gap-2 px-6 py-3 rounded-full text-[10px] font-bold tracking-widest uppercase bg-[#FF5A1F] text-white shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all">
                {isLocking ? <Check className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                {isLocking ? 'Locked!' : `Lock ${days[selectedCell.col].split(' ')[0]} ${times[selectedCell.row]}`}
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-6 mb-16">
          {/* Overlap Grid */}
          <div className="lg:w-2/3 bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100/50 flex flex-col">
            <div className="overflow-x-auto flex-1">
              <div className="min-w-[600px]">
                {/* Header Row */}
                <div className="grid grid-cols-8 gap-3 mb-4">
                  <div className="col-span-1"></div>
                  {days.map(day => (
                    <div key={day} className="text-center text-[9px] font-bold tracking-widest text-gray-400 uppercase">
                      {day}
                    </div>
                  ))}
                </div>

                {/* Grid Rows */}
                <div className="space-y-3">
                  {times.map((time, rowIdx) => (
                    <div key={time} className="grid grid-cols-8 gap-3 items-center">
                      <div className="col-span-1 text-right text-[10px] font-bold tracking-widest text-gray-400 pr-2">
                        {time}
                      </div>
                      {gridData[rowIdx].map((val, colIdx) => {
                        const isMatch = rowIdx === selectedCell.row && colIdx === selectedCell.col
                        return (
                          <div key={colIdx} className="relative">
                            <div 
                              onClick={() => setSelectedCell({ row: rowIdx, col: colIdx })}
                              className={`w-full h-12 rounded-xl transition-transform hover:scale-105 cursor-pointer flex items-center justify-center text-[10px] font-bold ${getCellColor(val)} ${val >= 7 ? 'text-black/60' : 'text-transparent'} ${isMatch ? 'border-2 border-gray-900 shadow-md scale-105' : ''}`}
                            >
                              {val >= 7 ? `${val}/8` : ''}
                            </div>
                            {isMatch && (
                              <div className="absolute -top-2 -right-2 bg-gray-900 text-white text-[8px] font-bold tracking-widest px-2 py-0.5 rounded-full z-10 border border-white">
                                MATCH
                              </div>
                            )}
                          </div>
                        )
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Grid Footer/Legend */}
            <div className="mt-8 pt-8 border-t border-gray-100 flex justify-between items-center">
              <div className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">
                Friends Free
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-bold text-gray-300">0</span>
                <div className="flex gap-1.5">
                  {[0, 2, 4, 6, 7, 8].map(v => (
                    <div key={v} className={`w-3 h-3 rounded-full ${getCellColor(v)}`}></div>
                  ))}
                </div>
                <span className="text-[10px] font-bold text-gray-900">8</span>
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="lg:w-1/3 flex flex-col gap-6">
            <div className="bg-[#111] rounded-[2rem] p-8 shadow-xl text-white transition-all">
              <div className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-4">
                Selected Window
              </div>
              <h2 className="text-5xl font-black tracking-tighter mb-2">
                {days[selectedCell.col].split(' ')[0]} {times[selectedCell.row]}
              </h2>
              <p className="text-gray-400 text-sm mb-8 font-medium">
                {gridData[selectedCell.row][selectedCell.col]} of 8 free • 2-hour window
              </p>
              <button 
                onClick={handleLock}
                className={`w-full text-white py-4 rounded-xl text-xs font-bold tracking-wider uppercase flex justify-center items-center gap-2 transition-colors ${
                  isLocking ? 'bg-green-600' : 'bg-[#FF5A1F] hover:bg-[#e04c17]'
                }`}>
                <Check className="w-4 h-4" /> {isLocking ? 'Redirecting...' : 'Create Event'}
              </button>
            </div>

            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100/50">
              <div className="flex items-center gap-2 text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-6">
                <Clock className="w-3.5 h-3.5 text-[#FF5A1F]" /> Runner-up Windows
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-4 border-b border-gray-100">
                  <div>
                    <div className="font-bold text-gray-900 mb-0.5">Friday</div>
                    <div className="text-xs text-gray-400">18:00 — 20:00</div>
                  </div>
                  <div className="text-sm font-bold text-[#FF5A1F]">7/8</div>
                </div>
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-bold text-gray-900 mb-0.5">Sat</div>
                    <div className="text-xs text-gray-400">12:00 — 14:00</div>
                  </div>
                  <div className="text-sm font-bold text-[#FF5A1F]">7/8</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Connected Members */}
        <div className="mb-20">
          <div className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-6 pl-2">
            Calendar Sync • 6 of 8 connected
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {syncMembers.map((member, i) => (
              <div key={i} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100/50 flex items-center gap-4 hover:border-gray-300 transition-colors cursor-pointer">
                <div className={`w-2 h-2 rounded-full ${member.dot} flex-shrink-0`}></div>
                <div>
                  <div className="font-bold text-sm text-gray-900">{member.name}</div>
                  <div className="text-[9px] font-bold tracking-widest text-gray-400 uppercase mt-1">{member.status}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}
