import { MapPin, MessageSquare, Heart, Search, Users, Activity, Target, Zap, Globe, Calendar, Plus, Link2, CheckCircle2, ChevronRight, UserPlus, TrendingUp } from 'lucide-react'
import { useState, useEffect } from 'react'

export default function SocialConnections({ currentUser }) {
  const [data, setData] = useState({
    peopleNearby: [],
    compatibilities: [],
    activities: [],
    conversations: []
  })
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('ALL')
  const [interactionState, setInteractionState] = useState({}) // track connected/messaged states
  
  const [joinedCircles, setJoinedCircles] = useState({ 'Beach Lovers': true, 'Food Circuit': true })
  const [joinedActivities, setJoinedActivities] = useState({})

  const toggleJoinCircle = (circleName) => {
    setJoinedCircles(prev => ({...prev, [circleName]: !prev[circleName]}))
  }

  const toggleJoinActivity = (activityName) => {
    setJoinedActivities(prev => ({...prev, [activityName]: !prev[activityName]}))
  }
  
  const [profileComplete, setProfileComplete] = useState(false)
  const [endorsementsActive, setEndorsementsActive] = useState(false)
  const [inviteText, setInviteText] = useState("Invite Friends")

  const handleInvite = async () => {
    try {
      await navigator.clipboard.writeText("https://gather-weekend.app/invite/arsh1232")
      setInviteText("Copied!")
      setTimeout(() => setInviteText("Invite Friends"), 2000)
    } catch (err) {
      console.error('Failed to copy', err)
    }
  }

  const handleNewChat = () => {
    const newChat = {
      name: "New Group " + Math.floor(Math.random() * 100),
      msg: "You: Let's start planning!",
      time: "Just now",
      unread: 0
    }
    setData(prev => ({
      ...prev,
      conversations: [newChat, ...prev.conversations]
    }))
  }

  useEffect(() => {
    const fetchConnections = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/connections')
        const json = await res.json()
        setData(json)
      } catch (error) {
        console.error("Error fetching connections:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchConnections()
  }, [])

  const { compatibilities, activities, conversations } = data

  const filteredPeople = data.peopleNearby.filter(person => {
    if (activeTab === 'ALL') return true;
    if (activeTab === 'CONNECTED') return person.status === 'connected';
    if (activeTab === 'SUGGESTED') return person.status === 'suggested';
    return true;
  })

  const handleInteract = (personName, action) => {
    setInteractionState(prev => ({
      ...prev,
      [`${personName}-${action}`]: true
    }))
  }

  return (
    <div className="min-h-screen bg-[#fbf9f6] text-gray-900 font-sans p-6 md:p-10 flex justify-center">
      <div className="w-full max-w-5xl">
        
        {/* Navigation */}
        <nav className="flex justify-between items-center py-4 mb-8">
          <div className="text-3xl font-black tracking-tighter flex items-center">
            GATHER<span className="text-[#FF5A1F]">-</span>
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

        {/* First Main Card */}
        <div className="bg-white rounded-[2rem] shadow-xl p-8 md:p-10 mb-10 border border-gray-100">
          {/* Header */}
          <div className="mb-8">
            <div className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-2">People and Circles</div>
            <h1 className="text-4xl font-black tracking-tighter text-gray-900 mb-2">Social Connections</h1>
            <p className="text-gray-500 font-medium text-sm">Grow your planning network with compatibility-first suggestions.</p>
          </div>

          {/* Top Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
            <div className="bg-[#fdfbf7] border border-gray-100 rounded-2xl p-6">
              <div className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-2">Connected</div>
              <div className="text-3xl font-black text-gray-900">2</div>
            </div>
            <div className="bg-[#fdfbf7] border border-gray-100 rounded-2xl p-6">
              <div className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-2">Suggestions</div>
              <div className="text-3xl font-black text-gray-900">2</div>
            </div>
            <div className="bg-[#fdfbf7] border border-gray-100 rounded-2xl p-6">
              <div className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-2">Shared Circles</div>
              <div className="text-3xl font-black text-gray-900">3</div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column: People nearby */}
            <div className="lg:col-span-2 bg-[#fdfbf7] rounded-3xl p-6 border border-gray-100">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900">People nearby</h2>
                <div className="flex gap-2">
                  <button 
                    onClick={() => setActiveTab('ALL')}
                    className={`px-4 py-1.5 rounded-full text-[10px] font-bold tracking-widest uppercase transition-colors ${activeTab === 'ALL' ? 'bg-gray-900 text-white' : 'text-gray-500 hover:text-gray-900'}`}>ALL</button>
                  <button 
                    onClick={() => setActiveTab('CONNECTED')}
                    className={`px-4 py-1.5 rounded-full text-[10px] font-bold tracking-widest uppercase transition-colors ${activeTab === 'CONNECTED' ? 'bg-gray-900 text-white' : 'text-gray-500 hover:text-gray-900'}`}>CONNECTED</button>
                  <button 
                    onClick={() => setActiveTab('SUGGESTED')}
                    className={`px-4 py-1.5 rounded-full text-[10px] font-bold tracking-widest uppercase transition-colors ${activeTab === 'SUGGESTED' ? 'bg-gray-900 text-white' : 'text-gray-500 hover:text-gray-900'}`}>SUGGESTED</button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredPeople.map((person, idx) => (
                  <div key={idx} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 flex flex-col hover:shadow-md transition-shadow">
                    <div className="h-16 bg-gradient-to-r from-teal-400 to-blue-500 relative"></div>
                    <div className="p-5 pt-4 flex-1 flex flex-col">
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="font-bold text-gray-900">{person.name}</h3>
                        <span className="text-[9px] font-bold tracking-wider text-teal-600 bg-teal-50 px-2 py-0.5 rounded-full">{person.match} match</span>
                      </div>
                      <p className="text-xs text-gray-500 mb-3">{person.role}</p>
                      
                      <div className="flex gap-1.5 mb-3">
                        {person.tags.map(tag => (
                          <span key={tag} className="text-[9px] border border-gray-200 text-gray-500 px-2 py-0.5 rounded-full font-medium">{tag}</span>
                        ))}
                      </div>
                      
                      <div className="flex items-center gap-1 text-[10px] text-gray-400 mb-4 font-medium">
                        <MapPin className="w-3 h-3" /> {person.dist}
                      </div>

                      <div className="mt-auto flex gap-2">
                        {person.status === 'connected' ? (
                          <>
                            <button 
                              onClick={() => handleInteract(person.name, 'message')}
                              className={`flex-1 py-2 rounded-full text-[10px] font-bold tracking-widest uppercase flex items-center justify-center gap-1.5 transition-colors ${interactionState[`${person.name}-message`] ? 'bg-green-500 text-white' : 'bg-gray-900 text-white hover:bg-gray-800'}`}>
                              <MessageSquare className="w-3.5 h-3.5" /> 
                              {interactionState[`${person.name}-message`] ? 'Sent!' : 'Message'}
                            </button>
                            <button className="flex-1 bg-white border border-gray-200 text-gray-500 py-2 rounded-full text-[10px] font-bold tracking-widest uppercase">
                              Connected
                            </button>
                          </>
                        ) : (
                          <>
                            <button 
                              onClick={() => handleInteract(person.name, 'connect')}
                              className={`flex-1 py-2 rounded-full text-[10px] font-bold tracking-widest uppercase flex items-center justify-center gap-1.5 transition-colors ${interactionState[`${person.name}-connect`] ? 'bg-green-500 text-white' : 'bg-gradient-to-r from-blue-600 to-blue-500 text-white'}`}>
                              <UserPlus className="w-3.5 h-3.5" /> 
                              {interactionState[`${person.name}-connect`] ? 'Request Sent' : 'Connect'}
                            </button>
                            <button 
                              onClick={() => handleInteract(person.name, 'heart')}
                              className={`w-10 h-10 flex-shrink-0 flex items-center justify-center border rounded-full transition-colors ${interactionState[`${person.name}-heart`] ? 'bg-rose-50 border-rose-200 text-rose-500' : 'border-gray-200 text-gray-400 hover:text-rose-500 hover:border-rose-200'}`}>
                              <Heart className={`w-4 h-4 ${interactionState[`${person.name}-heart`] ? 'fill-current' : ''}`} />
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Pulse & Circles */}
            <div className="space-y-4">
              <div className="bg-[#0B0F19] rounded-3xl p-6 text-white shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 opacity-10">
                  <Activity className="w-32 h-32 -mt-4 -mr-4" />
                </div>
                <div className="relative z-10">
                  <div className="text-[9px] font-bold tracking-widest text-indigo-400 uppercase mb-2">Network Pulse</div>
                  <h2 className="text-2xl font-black tracking-tight mb-2">High Activity</h2>
                  <p className="text-xs text-gray-300 font-medium">Your circles are most active between Friday 7pm and Saturday 11am.</p>
                </div>
              </div>

              <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm">
                <h3 className="font-bold text-gray-900 mb-5">Activity Circles</h3>
                
                <div className="space-y-4">
                  <div className="border border-gray-100 rounded-2xl p-4">
                    <div className="flex justify-between items-center mb-3">
                      <div className="font-bold text-sm text-gray-900">Beach Lovers</div>
                      <div className="text-[10px] text-gray-400 font-medium">{joinedCircles['Beach Lovers'] ? 13 : 12} members</div>
                    </div>
                    <button 
                      onClick={() => toggleJoinCircle('Beach Lovers')}
                      className={`w-full py-2 rounded-xl text-[10px] font-bold tracking-widest uppercase transition-colors ${
                        joinedCircles['Beach Lovers'] ? 'bg-[#f4f4f5] text-gray-600' : 'bg-[#0f766e] text-white hover:bg-teal-800'
                      }`}>
                      {joinedCircles['Beach Lovers'] ? 'Member' : 'Join Circle'}
                    </button>
                  </div>

                  <div className="border border-gray-100 rounded-2xl p-4">
                    <div className="flex justify-between items-center mb-3">
                      <div className="font-bold text-sm text-gray-900">Food Circuit</div>
                      <div className="text-[10px] text-gray-400 font-medium">{joinedCircles['Food Circuit'] ? 29 : 28} members</div>
                    </div>
                    <button 
                      onClick={() => toggleJoinCircle('Food Circuit')}
                      className={`w-full py-2 rounded-xl text-[10px] font-bold tracking-widest uppercase transition-colors ${
                        joinedCircles['Food Circuit'] ? 'bg-[#f4f4f5] text-gray-600' : 'bg-[#0f766e] text-white hover:bg-teal-800'
                      }`}>
                      {joinedCircles['Food Circuit'] ? 'Member' : 'Join Circle'}
                    </button>
                  </div>

                  <div className="border border-gray-100 rounded-2xl p-4">
                    <div className="flex justify-between items-center mb-3">
                      <div className="font-bold text-sm text-gray-900">Trail Club</div>
                      <div className="text-[10px] text-gray-400 font-medium">{joinedCircles['Trail Club'] ? 16 : 15} members</div>
                    </div>
                    <button 
                      onClick={() => toggleJoinCircle('Trail Club')}
                      className={`w-full py-2 rounded-xl text-[10px] font-bold tracking-widest uppercase transition-colors ${
                        joinedCircles['Trail Club'] ? 'bg-[#f4f4f5] text-gray-600' : 'bg-[#0f766e] text-white hover:bg-teal-800'
                      }`}>
                      {joinedCircles['Trail Club'] ? 'Member' : 'Join Circle'}
                    </button>
                  </div>
                </div>

                <button className="w-full mt-4 border border-dashed border-gray-300 text-gray-500 py-3 rounded-2xl text-[10px] font-bold tracking-widest uppercase flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors">
                  <Search className="w-3.5 h-3.5" /> Discover More
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Second Card: Smart Matching */}
        <div className="bg-white rounded-[2rem] shadow-xl p-8 md:p-10 mb-10 border border-gray-100">
          <div className="mb-10">
            <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-widest text-blue-500 uppercase mb-2">
              <Zap className="w-3 h-3" /> Smart Matching
            </div>
            <h2 className="text-3xl font-black tracking-tighter text-gray-900 mb-2">Compatibility Scores</h2>
            <p className="text-sm text-gray-500 font-medium">See how well you match with people based on interests</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {compatibilities.map((comp, idx) => (
              <div key={idx} className="border border-gray-100 rounded-2xl p-6 hover:shadow-md transition-shadow cursor-pointer flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">{comp.name}</h3>
                  <div className="flex items-center gap-1.5 text-[10px] text-gray-400 font-medium mb-4">
                    <Users className="w-3 h-3" /> {comp.mutual} mutual connections
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {comp.tags.map(tag => (
                      <span key={tag} className="text-[9px] font-bold tracking-wider text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full">{tag}</span>
                    ))}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-black text-blue-600">{comp.match}</div>
                  <div className="text-[9px] font-bold tracking-widest text-gray-400 uppercase">Match</div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-[#f2faeb] rounded-3xl p-6 md:p-8 border border-[#e5f5da]">
            <h3 className="flex items-center gap-2 text-xl font-black tracking-tight text-gray-900 mb-6">
              <TrendingUp className="w-5 h-5 text-green-500" /> Suggested Group Activities
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {activities.map((act, idx) => (
                <div key={idx} className="bg-white rounded-2xl p-5 shadow-sm">
                  <h4 className="font-bold text-gray-900 mb-1">{act.name}</h4>
                  <div className="flex items-center gap-1 text-[10px] text-gray-500 font-medium mb-4">
                    <Users className="w-3 h-3" /> {act.count} people interested
                  </div>
                  <div className="flex gap-1.5 mb-5">
                    {act.tags.map(tag => (
                      <span key={tag} className="text-[9px] font-medium border border-green-200 text-green-600 bg-green-50 px-2 py-0.5 rounded-full">{tag}</span>
                    ))}
                  </div>
                  <button 
                    onClick={() => toggleJoinActivity(act.name)}
                    className={`w-full py-2 rounded-xl text-[10px] font-bold tracking-widest uppercase transition-colors ${
                      joinedActivities[act.name] 
                        ? 'bg-gray-100 text-gray-500' 
                        : 'bg-[#16a34a] text-white hover:bg-green-700'
                    }`}>
                    {joinedActivities[act.name] ? 'Joined' : 'Join'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Third Card: Network Growth & Messaging */}
        <div className="bg-white rounded-[2rem] shadow-xl p-8 md:p-10 mb-20 border border-gray-100">
          
          <div className="mb-12">
            <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-widest text-indigo-500 uppercase mb-2">
              <TrendingUp className="w-3 h-3" /> Network Growth
            </div>
            <h2 className="text-2xl font-black tracking-tighter text-gray-900 mb-6">Your Network Stats</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="border border-gray-100 rounded-2xl p-5">
                <Users className="w-6 h-6 text-blue-500 mb-3" />
                <div className="text-3xl font-black text-gray-900 mb-1">24</div>
                <div className="text-[9px] font-bold tracking-widest text-gray-400 uppercase mb-2">Total Connections</div>
                <div className="text-[10px] font-bold text-emerald-500">+3 this week</div>
              </div>
              <div className="border border-gray-100 rounded-2xl p-5">
                <Target className="w-6 h-6 text-rose-500 mb-3" />
                <div className="text-3xl font-black text-gray-900 mb-1">5</div>
                <div className="text-[9px] font-bold tracking-widest text-gray-400 uppercase mb-2">Active Circles</div>
                <div className="text-[10px] font-bold text-emerald-500">+1 joined</div>
              </div>
              <div className="border border-gray-100 rounded-2xl p-5">
                <Calendar className="w-6 h-6 text-orange-500 mb-3" />
                <div className="text-3xl font-black text-gray-900 mb-1">12</div>
                <div className="text-[9px] font-bold tracking-widest text-gray-400 uppercase mb-2">Shared Events</div>
                <div className="text-[10px] font-bold text-emerald-500">+5 this month</div>
              </div>
              <div className="border border-gray-100 rounded-2xl p-5">
                <Globe className="w-6 h-6 text-cyan-500 mb-3" />
                <div className="text-3xl font-black text-gray-900 mb-1">142</div>
                <div className="text-[9px] font-bold tracking-widest text-gray-400 uppercase mb-2">Network Reach</div>
                <div className="text-[10px] font-bold text-emerald-500">+28 indirect</div>
              </div>
            </div>
          </div>

          <div className="w-full h-px bg-gray-100 mb-12"></div>

          <div className="mb-12">
            <div className="flex justify-between items-start mb-6">
              <div>
                <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-widest text-rose-500 uppercase mb-2">
                  <MessageSquare className="w-3 h-3" /> Messaging
                </div>
                <h2 className="text-2xl font-black tracking-tighter text-gray-900">Group Conversations</h2>
              </div>
              <button 
                onClick={handleNewChat}
                className="flex items-center gap-1.5 px-4 py-2 bg-rose-500 text-white rounded-full text-[10px] font-bold tracking-widest uppercase hover:bg-rose-600 transition-colors shadow-sm">
                <MessageSquare className="w-3.5 h-3.5" /> New Chat
              </button>
            </div>

            <div className="space-y-3">
              {conversations.map((chat, idx) => (
                <div key={idx} className="flex justify-between items-center p-4 border border-rose-50 bg-[#fff5f6] rounded-2xl hover:border-rose-100 transition-colors cursor-pointer">
                  <div>
                    <h3 className="font-bold text-gray-900 text-sm mb-1">{chat.name}</h3>
                    <p className="text-[11px] text-gray-500 font-medium mb-1">{chat.msg}</p>
                    <p className="text-[9px] font-medium text-gray-400">{chat.time}</p>
                  </div>
                  {chat.unread > 0 && (
                    <div className="w-6 h-6 rounded-full bg-rose-500 text-white flex items-center justify-center text-[10px] font-bold">
                      {chat.unread}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="w-full h-px bg-gray-100 mb-10"></div>

          {/* Quick Actions */}
          <div className="bg-[#fbf9f6] rounded-2xl p-6 border border-gray-100">
            <div className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-5">Quick Actions</div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
              <button 
                onClick={() => setEndorsementsActive(!endorsementsActive)}
                className={`flex items-center justify-center gap-2 border py-3 rounded-xl text-[10px] font-bold tracking-widest uppercase transition-colors shadow-sm ${
                  endorsementsActive 
                    ? "bg-yellow-50 border-yellow-200 text-yellow-700" 
                    : "bg-white border-gray-200 text-gray-700 hover:bg-gray-50"
                }`}>
                <div className="w-4 h-4 rounded-full border-[1.5px] border-yellow-500 flex items-center justify-center">
                  {endorsementsActive && <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full"></div>}
                </div>
                {endorsementsActive ? "Endorsed" : "Endorsements"}
              </button>
              <button 
                onClick={handleInvite}
                className={`flex items-center justify-center gap-2 border py-3 rounded-xl text-[10px] font-bold tracking-widest uppercase transition-colors shadow-sm ${
                  inviteText === "Copied!" 
                    ? "bg-emerald-50 border-emerald-200 text-emerald-600" 
                    : "bg-white border-gray-200 text-gray-700 hover:bg-gray-50"
                }`}>
                <Link2 className={`w-4 h-4 ${inviteText === "Copied!" ? "text-emerald-500" : "text-orange-500"}`} />
                {inviteText}
              </button>
              <button 
                onClick={() => setProfileComplete(!profileComplete)}
                className={`flex items-center justify-center gap-2 border py-3 rounded-xl text-[10px] font-bold tracking-widest uppercase transition-colors shadow-sm ${
                  profileComplete 
                    ? "bg-red-50 border-red-200 text-red-600" 
                    : "bg-white border-gray-200 text-gray-700 hover:bg-gray-50"
                }`}>
                <CheckCircle2 className={`w-4 h-4 ${profileComplete ? "text-red-500" : "text-gray-400"}`} />
                {profileComplete ? "Profile Completed" : "Complete Profile"}
              </button>
            </div>
            <p className="text-[10px] text-gray-500 font-medium">Connect with people nearby to grow your planning network.</p>
          </div>

        </div>
      </div>
    </div>
  )
}
