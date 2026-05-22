import { ArrowUpRight, MapPin, Users, Clock, Sparkles } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function Dashboard({ currentUser }) {
  const navigate = useNavigate()
  return (
    <div className="min-h-screen bg-[#fbf9f6] text-gray-900 font-sans p-6 md:p-10">
      <div className="max-w-7xl mx-auto">
        {/* Navigation */}
        <nav className="flex justify-between items-center py-4 border-b border-gray-200 mb-12">
          <div className="text-3xl font-black tracking-tighter flex items-center">
            GATHER<span className="text-[#FF5A1F]">-</span>
          </div>
          <div className="hidden md:flex items-center gap-10 text-[11px] font-bold tracking-widest text-gray-400 uppercase">
            <span onClick={() => navigate('/dashboard')} className="text-[#FF5A1F] cursor-pointer">Overview</span>
            <span onClick={() => navigate('/activities')} className="hover:text-gray-900 cursor-pointer transition-colors">Sync</span>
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

        {/* Top Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-20 mb-24">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-8">
              <div className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F]"></div>
              Weekend in motion <span className="mx-2 text-gray-300">/</span> 8 friends synced
            </div>
            
            <div className="text-[120px] md:text-[180px] leading-[0.8] font-black tracking-tighter mb-10 text-gray-900">
              FRI<span className="text-[#FF5A1F]">18:00</span>
            </div>

            <p className="font-serif italic text-2xl md:text-3xl text-gray-500 max-w-2xl leading-snug mb-16">
              The weekend begins in 42 hours. Your circle is leaning toward East Side cocktails.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-10 border-t border-gray-200">
              <div>
                <div className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-3">(Confirmed)</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Rooftop Padel + Tacos</h3>
                <p className="text-sm text-gray-500 mb-5">Saturday, 11:00 — Padel Haus Williamsburg</p>
                <div className="flex -space-x-2">
                  {['MC', 'EL', 'JS', 'SK'].map((initials, i) => (
                    <div key={i} className={`w-8 h-8 rounded-full border-2 border-[#fbf9f6] flex items-center justify-center text-[10px] font-bold ${['bg-yellow-200', 'bg-green-200', 'bg-pink-200', 'bg-blue-200'][i]} text-gray-700`}>{initials}</div>
                  ))}
                  <div className="w-8 h-8 rounded-full border-2 border-[#fbf9f6] bg-orange-100 flex items-center justify-center text-[10px] font-bold text-orange-600">+3</div>
                </div>
              </div>
              <div>
                <div className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-3">(On Deck)</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Echo Park Art Walk</h3>
                <p className="text-sm text-gray-500 mb-5">Sunday, 14:00 — Waiting on Leo & Sam</p>
                <div className="flex -space-x-2">
                  {['MC', 'EL', 'JS', 'SK'].map((initials, i) => (
                    <div key={i} className={`w-8 h-8 rounded-full border-2 border-[#fbf9f6] flex items-center justify-center text-[10px] font-bold ${['bg-yellow-200', 'bg-green-200', 'bg-pink-200', 'bg-blue-200'][i]} text-gray-700`}>{initials}</div>
                  ))}
                  <div className="w-8 h-8 rounded-full border-2 border-[#fbf9f6] bg-orange-100 flex items-center justify-center text-[10px] font-bold text-orange-600">+3</div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-[2rem] p-8 shadow-sm">
              <div className="flex items-center gap-2 text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-8">
                <Sparkles className="w-3.5 h-3.5 text-[#FF5A1F]" /> Live Activity
              </div>
              <div className="space-y-6">
                {[
                  { initials: 'MC', name: 'Marcus', action: 'added Highland Park Bowl to the shortlist.', time: '2M AGO', color: 'bg-yellow-200 text-yellow-800' },
                  { initials: 'EL', name: 'Sarah', action: 'voted for Early dinner on Sunday.', time: '14M AGO', color: 'bg-green-200 text-green-800' },
                  { initials: 'JS', name: 'Leo', action: 'synced Google Calendar — 3 conflicts cleared.', time: '47M AGO', color: 'bg-pink-200 text-pink-800' },
                  { initials: 'SK', name: 'Elena', action: "RSVP'd to Padel + Tacos for Saturday.", time: '1H AGO', color: 'bg-blue-200 text-blue-800' }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-[10px] font-bold ${item.color}`}>
                      {item.initials}
                    </div>
                    <div>
                      <p className="text-sm text-gray-800 leading-snug">
                        <span className="font-bold text-gray-900">{item.name}</span> {item.action}
                      </p>
                      <p className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mt-2">{item.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#0f0f0f] rounded-[2rem] p-8 text-white shadow-xl">
              <div className="text-[10px] font-bold tracking-widest text-gray-500 uppercase mb-6">Vibe Check</div>
              <h3 className="text-[17px] font-medium mb-6">What's the energy for Saturday night?</h3>
              <div className="space-y-3">
                <div className="relative overflow-hidden rounded-xl bg-[#1c1c1c]">
                  <div className="absolute inset-y-0 left-0 bg-[#FF5A1F] w-[62%]"></div>
                  <div className="relative px-5 py-3.5 flex justify-between items-center text-sm font-medium">
                    <span>Low-key / Vinyl Bar</span>
                    <span>62%</span>
                  </div>
                </div>
                <div className="relative overflow-hidden rounded-xl bg-[#1c1c1c] border border-gray-800/60">
                  <div className="absolute inset-y-0 left-0 bg-gray-800/30 w-[28%]"></div>
                  <div className="relative px-5 py-3.5 flex justify-between items-center text-sm font-medium text-gray-300">
                    <span>All-out / Club Night</span>
                    <span>28%</span>
                  </div>
                </div>
                <div className="relative overflow-hidden rounded-xl bg-[#1c1c1c] border border-gray-800/60">
                  <div className="absolute inset-y-0 left-0 bg-gray-800/30 w-[10%]"></div>
                  <div className="relative px-5 py-3.5 flex justify-between items-center text-sm font-medium text-gray-400">
                    <span>Stay In / Movie & Pizza</span>
                    <span>10%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Middle Section */}
        <div className="pt-10 mb-8 border-t border-gray-200">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <div className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-4">
                Insights / Week 20
              </div>
              <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-gray-900 uppercase">
                The numbers behind the plans
              </h2>
            </div>
            <div className="font-serif italic text-gray-400 mt-4 md:mt-0 mb-2">
              updated just now
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="col-span-2 bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100/50">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <div className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-2">Activity Pulse</div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-black tracking-tighter text-gray-900">284</span>
                    <span className="text-gray-500 text-sm">interactions this week</span>
                  </div>
                </div>
                <div className="px-3 py-1 bg-orange-50 text-[#FF5A1F] text-[11px] font-bold rounded-full">
                  +38%
                </div>
              </div>
              
              <div className="h-[200px] w-full relative">
                <svg className="w-full h-full" viewBox="0 0 400 150" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#FF5A1F" stopOpacity="0.15" />
                      <stop offset="100%" stopColor="#FF5A1F" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path d="M0,130 Q100,120 200,80 T350,40 Q380,30 400,50 L400,150 L0,150 Z" fill="url(#chartGradient)" />
                  <path d="M0,130 Q100,120 200,80 T350,40 Q380,30 400,50" fill="none" stroke="#FF5A1F" strokeWidth="2.5" />
                </svg>
                <div className="absolute bottom-0 left-0 w-full flex justify-between text-[11px] font-medium text-gray-400 mt-4 px-2">
                  <span>Mon</span>
                  <span>Tue</span>
                  <span>Wed</span>
                  <span>Thu</span>
                  <span>Fri</span>
                  <span>Sat</span>
                  <span>Sun</span>
                </div>
              </div>
            </div>

            <div className="col-span-1 bg-[#0f0f0f] rounded-[2rem] p-8 text-white flex flex-col shadow-xl">
              <div className="text-[10px] font-bold tracking-widest text-gray-500 uppercase mb-8">Plan Completion</div>
              <div className="flex flex-col items-center justify-center flex-1">
                <div className="relative w-44 h-44">
                  <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                    <circle cx="50" cy="50" r="40" stroke="#262626" strokeWidth="10" fill="none" />
                    <circle cx="50" cy="50" r="40" stroke="#FF5A1F" strokeWidth="10" fill="none" strokeDasharray="251.2" strokeDashoffset={251.2 * 0.22} strokeLinecap="round" />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-5xl font-black text-white">78%</span>
                    <span className="text-[10px] text-gray-400 font-bold tracking-widest mt-1">GOALS MET</span>
                  </div>
                </div>
              </div>
              <p className="text-sm text-gray-400 mt-8 font-medium">7 of 9 weekend plans confirmed.</p>
            </div>
          </div>

          <div className="bg-white rounded-[2rem] p-10 shadow-sm border border-gray-100/50 flex flex-col md:flex-row items-center gap-12 mb-20">
            <div className="flex-1">
              <div className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-3">Interest Mix</div>
              <h3 className="text-3xl font-black uppercase tracking-tighter text-gray-900 mb-3">What the circle wants</h3>
              <p className="font-serif italic text-gray-500 text-lg">Based on the last 30 days of votes, RSVPs and shortlists.</p>
            </div>
            
            <div className="flex items-center gap-16 w-full md:w-1/2 justify-center md:justify-end">
              <div className="relative w-40 h-40">
                <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                  <circle cx="50" cy="50" r="32" stroke="#10B981" strokeWidth="16" fill="none" strokeDasharray="65.3 185.9" strokeDashoffset="0" />
                  <circle cx="50" cy="50" r="32" stroke="#FF5A1F" strokeWidth="16" fill="none" strokeDasharray="80.3 170.9" strokeDashoffset="-65.3" />
                  <circle cx="50" cy="50" r="32" stroke="#F59E0B" strokeWidth="16" fill="none" strokeDasharray="50.2 201" strokeDashoffset="-145.6" />
                  <circle cx="50" cy="50" r="32" stroke="#111" strokeWidth="16" fill="none" strokeDasharray="55.2 196" strokeDashoffset="-195.8" />
                </svg>
              </div>

              <div className="space-y-5 flex-1 max-w-[220px]">
                {[
                  { label: 'Dining', value: '32%', color: 'bg-[#FF5A1F]' },
                  { label: 'Outdoors', value: '26%', color: 'bg-[#10B981]' },
                  { label: 'Nightlife', value: '22%', color: 'bg-[#111]' },
                  { label: 'Culture', value: '20%', color: 'bg-[#F59E0B]' },
                ].map(item => (
                  <div key={item.label} className="flex justify-between items-center text-[15px] border-b border-gray-100 pb-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-2.5 h-2.5 rounded-full ${item.color}`}></div>
                      <span className="font-bold text-gray-800">{item.label}</span>
                    </div>
                    <span className="text-gray-500 font-medium">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-200 pt-16 pb-24">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20 border-b border-gray-200 pb-16">
            <div>
              <div className="flex items-center gap-2 text-[10px] font-bold tracking-widest text-gray-500 uppercase mb-4">
                <Users className="w-3.5 h-3.5" /> Active Friends
              </div>
              <div className="text-5xl font-black tracking-tighter text-gray-900 mb-2">08</div>
              <div className="text-sm text-gray-500 font-medium">of 12 in circle</div>
            </div>
            <div>
              <div className="flex items-center gap-2 text-[10px] font-bold tracking-widest text-gray-500 uppercase mb-4">
                <Clock className="w-3.5 h-3.5" /> Hours of overlap
              </div>
              <div className="text-5xl font-black tracking-tighter text-gray-900 mb-2">14</div>
              <div className="text-sm text-gray-500 font-medium">this weekend</div>
            </div>
            <div>
              <div className="flex items-center gap-2 text-[10px] font-bold tracking-widest text-gray-500 uppercase mb-4">
                <MapPin className="w-3.5 h-3.5" /> Shortlisted venues
              </div>
              <div className="text-5xl font-black tracking-tighter text-gray-900 mb-2">07</div>
              <div className="text-sm text-gray-500 font-medium">3 within 2km</div>
            </div>
            <div>
              <div className="flex items-center gap-2 text-[10px] font-bold tracking-widest text-gray-500 uppercase mb-4">
                <Sparkles className="w-3.5 h-3.5" /> Decisions pending
              </div>
              <div className="text-5xl font-black tracking-tighter text-gray-900 mb-2">02</div>
              <div className="text-sm text-gray-500 font-medium">poll closes 6pm</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div onClick={() => navigate('/activities')} className="bg-white rounded-[2rem] p-10 shadow-sm border border-gray-100/50 flex flex-col h-full group hover:shadow-md transition-shadow cursor-pointer">
              <div className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-6">Step 01</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Find the overlap</h3>
              <p className="text-[15px] text-gray-500 mb-10 flex-1 leading-relaxed">See every calendar in one grid. Greedy match locks the best window.</p>
              <ArrowUpRight className="w-6 h-6 text-gray-400 group-hover:text-gray-900 transition-colors" />
            </div>

            <div onClick={() => navigate('/scheduling')} className="bg-white rounded-[2rem] p-10 shadow-sm border border-gray-100/50 flex flex-col h-full group hover:shadow-md transition-shadow cursor-pointer">
              <div className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-6">Step 02</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Pick a venue</h3>
              <p className="text-[15px] text-gray-500 mb-10 flex-1 leading-relaxed">Curated by the vibes your group actually shows up for.</p>
              <ArrowUpRight className="w-6 h-6 text-gray-400 group-hover:text-gray-900 transition-colors" />
            </div>

            <div onClick={() => navigate('/polls')} className="bg-[#0f0f0f] rounded-[2rem] p-10 shadow-xl flex flex-col h-full group hover:shadow-2xl transition-shadow cursor-pointer">
              <div className="text-[10px] font-bold tracking-widest text-[#FF5A1F] uppercase mb-6">Step 03</div>
              <h3 className="text-2xl font-bold text-white mb-4">Lock it in</h3>
              <p className="text-[15px] text-gray-400 mb-10 flex-1 leading-relaxed">Notifications fire. RSVPs roll in. Calendars update themselves.</p>
              <ArrowUpRight className="w-6 h-6 text-gray-400 group-hover:text-white transition-colors" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
