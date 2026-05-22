import { Plus, Star, Search } from 'lucide-react'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function GroupScheduling({ currentUser }) {
  const navigate = useNavigate()
  const [venues, setVenues] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTag, setActiveTag] = useState(null)
  const [isAddedToPlan, setIsAddedToPlan] = useState(false)
  const [showVenueModal, setShowVenueModal] = useState(false)

  useEffect(() => {
    const fetchVenues = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/venues')
        const data = await res.json()
        setVenues(data)
      } catch (error) {
        console.error("Error fetching venues:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchVenues()
  }, [])

  const filters = ['COCKTAILS', 'OUTDOORS', 'ART', 'ACTIVE', 'LATE NIGHT', 'BRUNCH']

  const filteredVenues = venues.filter(v => {
    const matchesSearch = v.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (v.location && v.location.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesTag = activeTag ? v.tags.includes(activeTag) : true;
    return matchesSearch && matchesTag;
  })
  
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
            <span onClick={() => navigate('/activities')} className="hover:text-gray-900 cursor-pointer transition-colors">Sync</span>
            <span className="text-[#FF5A1F] cursor-pointer">Venues</span>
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

        {/* Header Section & Search */}
        <div className="mb-10">
          <div className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-4">
            117 Venues • Ranked by your circle's taste graph
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <h1 className="text-6xl md:text-7xl font-black tracking-tighter uppercase text-gray-900 leading-none">
              Shortlist
            </h1>
          </div>
          
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="flex-1 relative">
              <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search by vibe, name, or neighborhood..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-full py-3 pl-12 pr-6 text-sm font-medium focus:outline-none focus:border-[#FF5A1F] transition-colors shadow-sm"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button 
                key={filter} 
                onClick={() => setActiveTag(activeTag === filter ? null : filter)}
                className={`px-5 py-2.5 rounded-full text-[10px] font-bold tracking-widest uppercase transition-colors ${
                  activeTag === filter 
                    ? 'bg-gray-900 text-white shadow-md' 
                    : 'bg-white border border-gray-200 text-gray-600 hover:border-gray-300'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Section */}
        <div className="flex flex-col lg:flex-row gap-6 mb-12">
          <div className="lg:w-2/3 relative rounded-[2rem] overflow-hidden h-[480px] shadow-sm group">
            <img 
              src="https://images.unsplash.com/photo-1516997121675-4c2d1684aa3e?q=80&w=1600&auto=format&fit=crop" 
              alt="Gold-Line Vinyl Bar" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
            
            <div className="absolute top-6 left-6 flex gap-3">
              <div className="bg-white text-gray-900 px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1 shadow-md">
                $$ • 4.9 <Star className="w-3 h-3 fill-current" />
              </div>
              <div className="bg-[#FF5A1F] text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-md">
                96% MATCH
              </div>
            </div>

            <div className="absolute bottom-10 left-10">
              <div className="text-[10px] font-bold tracking-widest text-gray-300 uppercase mb-3">
                Top pick for Saturday
              </div>
              <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-white mb-3">
                Gold-Line Vinyl Bar
              </h2>
              <p className="text-gray-300 text-sm font-medium">
                Highland Park • Open til 2am
              </p>
            </div>
          </div>

          <div className="lg:w-1/3 bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100 flex flex-col justify-between">
            <div>
              <div className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-8">
                Why it scored 96
              </div>
              
              <div className="space-y-5">
                <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-8 pb-5 border-b border-gray-100">
                  <div className="text-[10px] font-bold tracking-widest text-gray-400 uppercase w-24 flex-shrink-0">Vibe Match</div>
                  <div className="text-sm font-medium text-gray-800 leading-snug">Low-light • cocktails • vinyl — top weighted edges</div>
                </div>
                
                <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-8 pb-5 border-b border-gray-100">
                  <div className="text-[10px] font-bold tracking-widest text-gray-400 uppercase w-24 flex-shrink-0">Distance</div>
                  <div className="text-sm font-medium text-gray-800">1.4 km from your group's centroid</div>
                </div>
                
                <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-8 pb-5 border-b border-gray-100">
                  <div className="text-[10px] font-bold tracking-widest text-gray-400 uppercase w-24 flex-shrink-0">Friends Keen</div>
                  <div className="text-sm font-medium text-gray-800">5 of 8 already swiped go</div>
                </div>
                
                <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-8 pb-5 border-b border-gray-100">
                  <div className="text-[10px] font-bold tracking-widest text-gray-400 uppercase w-24 flex-shrink-0">Capacity</div>
                  <div className="text-sm font-medium text-gray-800">Walk-in friendly until ~9:30pm</div>
                </div>
              </div>
            </div>

            <div className="flex gap-4 mt-8">
              <button 
                onClick={() => setIsAddedToPlan(!isAddedToPlan)}
                className={`flex-1 py-3.5 rounded-full text-xs font-bold tracking-wider uppercase transition-all hover:shadow-lg hover:-translate-y-0.5 ${
                  isAddedToPlan 
                    ? "bg-emerald-500 text-white shadow-emerald-500/20" 
                    : "bg-[#FF5A1F] text-white shadow-[#FF5A1F]/20"
                }`}>
                {isAddedToPlan ? "Added!" : "Add to Plan"}
              </button>
              <button 
                onClick={() => setShowVenueModal(true)}
                className="flex-1 bg-white border-2 border-gray-100 text-gray-800 py-3.5 rounded-full text-xs font-bold tracking-wider uppercase hover:border-gray-300 transition-colors">
                Open Page
              </button>
            </div>
          </div>
        </div>

        {/* Grid Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {filteredVenues.map((venue) => (
            <div key={venue.id} className="group cursor-pointer">
              <div className="relative rounded-[2rem] overflow-hidden aspect-[4/3] mb-6 shadow-sm border border-gray-100/50">
                <img 
                  src={venue.image} 
                  alt={venue.name} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors"></div>
                
                <div className="absolute top-4 left-4 flex gap-2">
                  <div className="bg-white/95 backdrop-blur-sm text-gray-900 px-3 py-1.5 rounded-full text-[11px] font-bold flex items-center gap-1 shadow-sm">
                    {venue.price || '$$'} {venue.rating ? `• ${venue.rating}` : ''} {venue.rating && <Star className="w-3 h-3 fill-current" />}
                  </div>
                </div>
                <div className="absolute top-4 right-4">
                  <div className="bg-[#111] text-white w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold shadow-md">
                    {venue.match}
                  </div>
                </div>

                <div className="absolute bottom-4 left-4 flex -space-x-2">
                  {venue.avatars.map((avatarClass, i) => (
                    <div key={i} className={`w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-[10px] font-bold ${avatarClass}`}>
                      {String.fromCharCode(65 + i)}
                    </div>
                  ))}
                  {venue.friendsCount && (
                    <div className="w-8 h-8 rounded-full border-2 border-white bg-[#FF5A1F] text-white flex items-center justify-center text-[10px] font-bold shadow-md">
                      {venue.friendsCount}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-[#FF5A1F] transition-colors">{venue.name}</h3>
                  <p className="text-sm text-gray-500 mb-3">{venue.location}</p>
                  <div className="flex gap-2">
                    {venue.tags.map(tag => (
                      <span key={tag} className="px-2.5 py-1 bg-gray-100 text-gray-500 rounded text-[9px] font-bold tracking-widest uppercase">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:border-gray-900 hover:text-gray-900 transition-colors">
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Connected Venues Graph */}
        <div className="bg-white rounded-[2rem] p-10 shadow-sm border border-gray-100 flex flex-col md:flex-row items-center gap-12 mb-20">
          <div className="md:w-1/3">
            <h3 className="text-3xl font-black uppercase tracking-tighter text-gray-900 mb-4">Connected Venues</h3>
            <p className="font-serif italic text-gray-500 text-lg leading-relaxed">
              Edges in the taste graph — places your circle pairs together most often.
            </p>
          </div>
          
          <div className="md:w-2/3 h-[250px] relative w-full flex items-center justify-center border border-gray-50 rounded-[2rem]">
            <svg className="w-full h-full absolute inset-0" viewBox="0 0 600 250">
              {/* Lines */}
              <line x1="200" y1="100" x2="350" y2="150" stroke="#e5e7eb" strokeWidth="2" />
              <line x1="350" y1="150" x2="250" y2="200" stroke="#e5e7eb" strokeWidth="2" />
              <line x1="350" y1="150" x2="450" y2="200" stroke="#e5e7eb" strokeWidth="2" />
              <line x1="350" y1="150" x2="500" y2="100" stroke="#e5e7eb" strokeWidth="2" />
              <line x1="250" y1="200" x2="450" y2="200" stroke="#e5e7eb" strokeWidth="2" />
              
              {/* Nodes */}
              <circle cx="200" cy="100" r="6" fill="#9ca3af" />
              <circle cx="500" cy="100" r="6" fill="#9ca3af" />
              <circle cx="350" cy="150" r="12" fill="#111827" />
              <circle cx="250" cy="200" r="8" fill="#6b7280" />
              <circle cx="450" cy="200" r="8" fill="#FF5A1F" />
            </svg>
            
            {/* Labels overlay */}
            <div className="absolute inset-0">
              <div className="absolute left-[180px] top-[210px] text-[9px] font-bold tracking-widest text-gray-500 uppercase flex items-center gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-gray-500"></div> Bar Flores
              </div>
              <div className="absolute left-[300px] top-[210px] text-[9px] font-bold tracking-widest text-gray-400 uppercase flex items-center gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-gray-500"></div> Sonora Taqueria
              </div>
              <div className="absolute left-[450px] top-[210px] text-[9px] font-bold tracking-widest text-[#FF5A1F] uppercase flex items-center gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F]"></div> Vista Theater
              </div>
            </div>
          </div>
        </div>

      </div>
      
      {/* Venue Detail Modal */}
      {showVenueModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl overflow-hidden w-full max-w-xl shadow-2xl relative">
            <button 
              onClick={() => setShowVenueModal(false)}
              className="absolute top-4 right-4 w-10 h-10 bg-black/50 text-white rounded-full flex items-center justify-center hover:bg-black transition-colors z-10"
            >
              ✕
            </button>
            <div className="h-64 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=1000&auto=format&fit=crop')" }}></div>
            <div className="p-8">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="flex gap-2 mb-2">
                    <span className="text-[10px] font-bold tracking-widest text-[#FF5A1F] uppercase">Cocktails</span>
                    <span className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">Outdoors</span>
                  </div>
                  <h2 className="text-3xl font-black tracking-tighter text-gray-900">Bar Flores Rooftop</h2>
                  <p className="text-sm font-medium text-gray-500 mt-1">1542 Sunset Blvd, Los Angeles</p>
                </div>
                <div className="w-14 h-14 rounded-full border-4 border-emerald-50 flex flex-col items-center justify-center bg-white shadow-sm">
                  <div className="text-[10px] font-black tracking-tighter text-emerald-500 leading-none">92</div>
                  <div className="text-[8px] font-bold text-gray-400 uppercase">Match</div>
                </div>
              </div>
              <p className="text-gray-600 mb-8 leading-relaxed">
                A vibrant rooftop spot perfect for sunset drinks. The laid-back atmosphere is ideal for our group's vibe, with great cocktails and enough space for 8 people without a strict reservation.
              </p>
              <div className="flex gap-4">
                <button 
                  onClick={() => { setIsAddedToPlan(true); setShowVenueModal(false); }}
                  className="flex-1 bg-[#FF5A1F] text-white py-4 rounded-full text-xs font-bold tracking-wider uppercase hover:shadow-lg transition-all"
                >
                  Add to Plan
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}
