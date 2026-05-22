import { Plus, Clock, Target, CalendarDays, Ticket, Share, Download, MessageSquare, FastForward, TrendingUp, BarChart } from 'lucide-react'
import { useState, useEffect } from 'react'

export default function PollsVoting({ currentUser }) {
  const [polls, setPolls] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('active')
  const [showModal, setShowModal] = useState(false)
  const [showScheduleModal, setShowScheduleModal] = useState(false)
  const [newPoll, setNewPoll] = useState({ question: '', options: ['', ''] })
  const [scheduledPoll, setScheduledPoll] = useState({ question: '', time: '' })
  const [showComments, setShowComments] = useState(false)
  const [commentText, setCommentText] = useState('')
  const [shareText, setShareText] = useState('Share Poll')

  const fetchPolls = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/polls')
      const data = await res.json()
      setPolls(data)
    } catch (error) {
      console.error("Error fetching polls:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPolls()
  }, [])

  const handleVote = async (pollId, optionId) => {
    try {
      const res = await fetch(`http://localhost:5000/api/polls/${pollId}/vote/${optionId}`, { method: 'POST' })
      const data = await res.json()
      if (data.success) {
        // Refresh polls after voting
        fetchPolls()
      } else {
        alert(data.error || 'Failed to vote')
      }
    } catch (error) {
      console.error("Voting error", error)
    }
  }

  const handleCreatePoll = async (e) => {
    e.preventDefault()
    // Filter out empty options
    const validOptions = newPoll.options.filter(o => o.trim() !== '')
    if (!newPoll.question || validOptions.length < 2) {
      alert("Please enter a question and at least 2 options.")
      return
    }

    try {
      const res = await fetch('http://localhost:5000/api/polls', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: newPoll.question, options: validOptions })
      })
      const data = await res.json()
      if (data.success) {
        setShowModal(false)
        setNewPoll({ question: '', options: ['', ''] })
        fetchPolls()
      }
    } catch (error) {
      console.error("Create poll error", error)
    }
  }

  const filteredPolls = polls.filter(p => p.status === activeTab)

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText("https://gather-weekend.app/poll/share/1234")
      setShareText("Copied!")
      setTimeout(() => setShareText("Share Poll"), 2000)
    } catch (err) {
      console.error('Failed to copy', err)
    }
  }

  const handleExport = () => {
    // Generate CSV from polls data
    let csvContent = "data:text/csv;charset=utf-8,Question,Options,Total Votes,Leader\n";
    polls.forEach(p => {
      const optionsString = p.options.map(o => `${o.text}(${o.votes})`).join(' | ');
      csvContent += `"${p.question}","${optionsString}",${p.totalVotes},"${p.leader}"\n`;
    });
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "gather_polls_export.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  const handleScheduleSubmit = (e) => {
    e.preventDefault()
    if(!scheduledPoll.question || !scheduledPoll.time) {
      alert("Please enter a question and time.")
      return
    }
    // Simulate scheduling
    alert(`Scheduled poll: "${scheduledPoll.question}" for ${scheduledPoll.time}`)
    setShowScheduleModal(false)
    setScheduledPoll({ question: '', time: '' })
  }

  return (
    <div className="min-h-screen bg-[#fbf9f6] text-gray-900 font-sans p-6 md:p-10 flex justify-center">
      <div className="w-full max-w-4xl">
        
        {/* Navigation - simplified for modal style */}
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

        <div className="bg-white rounded-[2rem] shadow-xl p-8 md:p-12 mb-10 border border-gray-100">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-10">
            <div>
              <div className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-3">
                Collective Decisions
              </div>
              <h1 className="text-4xl font-black tracking-tighter text-gray-900 mb-2">
                Polls and Voting
              </h1>
              <p className="text-gray-500 font-medium">
                Run quick votes and see momentum in real time.
              </p>
            </div>
            <button 
              onClick={() => setShowModal(true)}
              className="flex items-center gap-2 px-5 py-2.5 bg-teal-600 text-white rounded-full text-xs font-bold tracking-widest uppercase hover:bg-teal-700 hover:shadow-lg hover:-translate-y-0.5 transition-all">
              <Plus className="w-4 h-4" /> Create Poll
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
            <div className="bg-[#fdfbf7] border border-gray-100 rounded-2xl p-6">
              <div className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-2">Active Polls</div>
              <div className="text-3xl font-black text-gray-900">2</div>
            </div>
            <div className="bg-[#fdfbf7] border border-gray-100 rounded-2xl p-6">
              <div className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-2">Total Votes</div>
              <div className="text-3xl font-black text-gray-900">64</div>
            </div>
            <div className="bg-[#fdfbf7] border border-gray-100 rounded-2xl p-6">
              <div className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-2">Fastest Decision</div>
              <div className="text-3xl font-black text-gray-900">11 min</div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 mb-8">
            <button 
              onClick={() => setActiveTab('active')}
              className={`px-5 py-2 rounded-full text-[10px] font-bold tracking-widest uppercase transition-colors ${activeTab === 'active' ? 'bg-gray-900 text-white' : 'bg-white border border-gray-200 text-gray-500 hover:text-gray-900'}`}>
              Active
            </button>
            <button 
              onClick={() => setActiveTab('closed')}
              className={`px-5 py-2 rounded-full text-[10px] font-bold tracking-widest uppercase transition-colors ${activeTab === 'closed' ? 'bg-gray-900 text-white' : 'bg-white border border-gray-200 text-gray-500 hover:text-gray-900'}`}>
              Closed
            </button>
          </div>

          {/* Polls List */}
          <div className="space-y-10">
            {filteredPolls.map((poll, idx) => (
              <div key={poll.id} className={idx !== polls.length - 1 ? "pb-10 border-b border-gray-100" : ""}>
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900 mb-1">{poll.question}</h2>
                    <p className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">By Circle</p>
                  </div>
                  <div className="text-right">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-bold tracking-widest uppercase mb-1">
                      <Clock className="w-3 h-3" /> {poll.timeLeft}
                    </div>
                    <div className="text-xs text-gray-400 font-medium">{poll.totalVotes} votes</div>
                  </div>
                </div>

                <div className="space-y-5">
                  {poll.options.map((opt, i) => {
                    const percent = poll.totalVotes > 0 ? (opt.votes / poll.totalVotes) * 100 : 0;
                    return (
                      <div key={i} onClick={() => handleVote(poll.id, opt.id)} className="cursor-pointer group">
                        <div className="flex justify-between text-sm font-bold text-gray-700 mb-2 group-hover:text-blue-600 transition-colors">
                          <span>{opt.text} <span className="text-gray-400 text-xs ml-1">({opt.votes} votes)</span></span>
                          <span>{percent.toFixed(1)}%</span>
                        </div>
                        <div className="w-full bg-gray-100 rounded-full h-2">
                          <div className="bg-blue-600 h-2 rounded-full transition-all duration-500" style={{width: `${percent}%`}}></div>
                        </div>
                      </div>
                    )
                  })}
                </div>

                <div className="flex justify-between items-center mt-6">
                  <div className="text-xs font-medium text-gray-500 flex items-center gap-2">
                    <BarChart className="w-3.5 h-3.5 text-gray-400" /> Current leader: <span className="font-bold text-gray-700">{poll.leader}</span>
                  </div>
                  <div className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">
                    Tap option to vote
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Second Card: Templates, Insights, Scheduling */}
        <div className="bg-white rounded-[2rem] shadow-xl p-8 md:p-12 mb-20 border border-gray-100">
          
          {/* Poll Templates */}
          <div className="mb-12">
            <div className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-2">
              Quick Start
            </div>
            <div className="flex justify-between items-start mb-6">
              <h2 className="text-2xl font-black tracking-tighter text-gray-900">Poll Templates</h2>
              <button 
                onClick={() => setShowModal(true)}
                className="px-4 py-2 bg-blue-600 text-white rounded-full text-[10px] font-bold tracking-widest uppercase hover:bg-blue-700 transition-colors">
                + New Poll
              </button>
            </div>
            <p className="text-sm text-gray-500 mb-6 font-medium">Use templates to quickly create common poll types.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="border border-gray-100 rounded-2xl p-5 hover:border-gray-200 hover:shadow-sm cursor-pointer transition-all">
                <Target className="w-6 h-6 text-red-500 mb-4" />
                <h3 className="font-bold text-gray-900 mb-1">Venue Choice</h3>
                <p className="text-xs text-gray-500 mb-4">Where should we go?</p>
                <p className="text-[10px] font-bold tracking-widest text-blue-500 uppercase">Used 3x this week</p>
              </div>
              <div className="border border-gray-100 rounded-2xl p-5 hover:border-gray-200 hover:shadow-sm cursor-pointer transition-all">
                <Clock className="w-6 h-6 text-blue-400 mb-4" />
                <h3 className="font-bold text-gray-900 mb-1">Time Selector</h3>
                <p className="text-xs text-gray-500 mb-4">When should we meet?</p>
                <p className="text-[10px] font-bold tracking-widest text-blue-500 uppercase">Used 2x this week</p>
              </div>
              <div className="border border-gray-100 rounded-2xl p-5 hover:border-gray-200 hover:shadow-sm cursor-pointer transition-all">
                <Ticket className="w-6 h-6 text-orange-500 mb-4" />
                <h3 className="font-bold text-gray-900 mb-1">Activity Poll</h3>
                <p className="text-xs text-gray-500 mb-4">What activity?</p>
                <p className="text-[10px] font-bold tracking-widest text-blue-500 uppercase">Used 1x this week</p>
              </div>
            </div>
          </div>

          <div className="w-full h-px bg-gray-100 mb-12"></div>

          {/* Poll Insights */}
          <div className="mb-12">
            <h2 className="flex items-center gap-2 text-2xl font-black tracking-tighter text-gray-900 mb-8">
              <TrendingUp className="w-6 h-6 text-emerald-500" /> Poll Insights
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <div className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-6">Decision Speed</div>
                <div className="space-y-5">
                  <div>
                    <div className="flex justify-between text-xs font-bold text-gray-700 mb-2">
                      <span>Fastest Decision</span>
                      <span className="text-emerald-500">8 min</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2"><div className="bg-emerald-500 h-2 rounded-full w-[20%]"></div></div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-bold text-gray-700 mb-2">
                      <span>Average Decision</span>
                      <span className="text-blue-500">24 min</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2"><div className="bg-blue-500 h-2 rounded-full w-[45%]"></div></div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-bold text-gray-700 mb-2">
                      <span>Slowest Decision</span>
                      <span className="text-red-500">2H 15m</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2"><div className="bg-red-500 h-2 rounded-full w-[85%]"></div></div>
                  </div>
                </div>
              </div>

              <div>
                <div className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-6">Most Popular Options</div>
                <div className="space-y-5">
                  <div>
                    <div className="flex justify-between text-xs font-bold text-gray-700 mb-2">
                      <span>Rooftop dinner</span>
                      <span className="text-emerald-500">18 votes</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2"><div className="bg-emerald-500 h-2 rounded-full w-[60%]"></div></div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-bold text-gray-700 mb-2">
                      <span>Live music + drinks</span>
                      <span className="text-emerald-500">22 votes</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2"><div className="bg-emerald-500 h-2 rounded-full w-[80%]"></div></div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-bold text-gray-700 mb-2">
                      <span>Movie + dessert</span>
                      <span className="text-emerald-500">15 votes</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2"><div className="bg-emerald-500 h-2 rounded-full w-[45%]"></div></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full h-px bg-gray-100 mb-12"></div>

          {/* Scheduled Polls */}
          <div className="mb-12">
            <div className="flex items-center gap-2 text-[10px] font-bold tracking-widest text-purple-500 uppercase mb-2">
              <CalendarDays className="w-3.5 h-3.5" /> Scheduling
            </div>
            <div className="flex justify-between items-start mb-8">
              <h2 className="text-2xl font-black tracking-tighter text-gray-900">Scheduled Polls</h2>
              <button 
                onClick={() => setShowScheduleModal(true)}
                className="px-4 py-2 bg-purple-600 text-white rounded-full text-[10px] font-bold tracking-widest uppercase hover:bg-purple-700 transition-colors">
                + Schedule
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="border border-gray-100 rounded-2xl p-6">
                <h3 className="font-bold text-gray-900 mb-3">What time Friday?</h3>
                <p className="text-xs text-gray-500 font-medium mb-1">📅 Schedule: Tomorrow 9am</p>
                <p className="text-xs text-purple-500 font-medium">Auto closes: 2h after posting</p>
              </div>
              <div className="border border-gray-100 rounded-2xl p-6">
                <h3 className="font-bold text-gray-900 mb-3">Saturday venue</h3>
                <p className="text-xs text-gray-500 font-medium mb-1">📅 Schedule: Friday 5pm</p>
                <p className="text-xs text-purple-500 font-medium">Auto closes: 12h before event</p>
              </div>
            </div>
          </div>

          <div className="w-full h-px bg-gray-100 mb-12"></div>

          {/* Sharing & Export */}
          <div>
            <div className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-6">
              Sharing & Export
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <button 
                onClick={handleShare}
                className={`flex justify-center items-center gap-2 border py-4 rounded-xl text-[10px] font-bold tracking-widest uppercase transition-colors ${
                  shareText === "Copied!" ? "bg-emerald-50 border-emerald-200 text-emerald-600" : "border-rose-100 bg-rose-50/50 text-rose-500 hover:bg-rose-50"
                }`}>
                <Share className="w-4 h-4" /> {shareText}
              </button>
              <button 
                onClick={handleExport}
                className="flex justify-center items-center gap-2 border border-red-100 bg-red-50/50 text-red-500 py-4 rounded-xl text-[10px] font-bold tracking-widest uppercase hover:bg-red-50 transition-colors">
                <Download className="w-4 h-4" /> Export Results
              </button>
              <button 
                onClick={() => setShowComments(!showComments)}
                className="flex justify-center items-center gap-2 border border-red-100 bg-red-50/50 text-red-500 py-4 rounded-xl text-[10px] font-bold tracking-widest uppercase hover:bg-red-50 transition-colors">
                <MessageSquare className="w-4 h-4" /> Add Comments
              </button>
            </div>
            
            {showComments && (
              <div className="mt-4 p-4 border border-gray-200 rounded-2xl bg-gray-50 animate-in slide-in-from-top-2">
                <textarea 
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Type your comment here..." 
                  className="w-full bg-white border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:border-red-400 resize-none h-20 mb-3"
                ></textarea>
                <div className="flex justify-end">
                  <button 
                    onClick={() => { setCommentText(''); setShowComments(false); }}
                    className="px-5 py-2 bg-red-500 text-white text-[10px] font-bold tracking-widest uppercase rounded-full hover:bg-red-600 transition-colors">
                    Post Comment
                  </button>
                </div>
              </div>
            )}
            
            <p className="text-center text-xs text-gray-400 font-medium mt-4">
              Vote on an option to update totals instantly.
            </p>
          </div>

        </div>
      </div>

      {/* Create Poll Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-8 w-full max-w-lg shadow-2xl">
            <h2 className="text-2xl font-black tracking-tight text-gray-900 mb-6">Create New Poll</h2>
            <form onSubmit={handleCreatePoll}>
              <div className="mb-6">
                <label className="block text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-2">Question</label>
                <input 
                  type="text" 
                  value={newPoll.question}
                  onChange={e => setNewPoll({...newPoll, question: e.target.value})}
                  placeholder="What are we voting on?"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-medium focus:outline-none focus:border-teal-500"
                />
              </div>
              <div className="mb-8 space-y-3">
                <label className="block text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-2">Options</label>
                {newPoll.options.map((opt, i) => (
                  <input 
                    key={i}
                    type="text" 
                    value={opt}
                    onChange={e => {
                      const newOpts = [...newPoll.options]
                      newOpts[i] = e.target.value
                      setNewPoll({...newPoll, options: newOpts})
                    }}
                    placeholder={`Option ${i+1}`}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-medium focus:outline-none focus:border-teal-500"
                  />
                ))}
                <button 
                  type="button"
                  onClick={() => setNewPoll({...newPoll, options: [...newPoll.options, '']})}
                  className="text-xs font-bold text-teal-600 uppercase tracking-widest hover:text-teal-700">
                  + Add Option
                </button>
              </div>
              <div className="flex gap-4">
                <button 
                  type="button" 
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-3 rounded-full text-xs font-bold tracking-widest uppercase text-gray-500 hover:bg-gray-100 transition-colors">
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 py-3 rounded-full text-xs font-bold tracking-widest uppercase bg-teal-600 text-white hover:bg-teal-700 transition-colors shadow-lg">
                  Launch Poll
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* Schedule Poll Modal */}
      {showScheduleModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-8 w-full max-w-lg shadow-2xl">
            <h2 className="text-2xl font-black tracking-tight text-gray-900 mb-6">Schedule a Poll</h2>
            <form onSubmit={handleScheduleSubmit}>
              <div className="mb-6">
                <label className="block text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-2">Question / Topic</label>
                <input 
                  type="text" 
                  value={scheduledPoll.question}
                  onChange={e => setScheduledPoll({...scheduledPoll, question: e.target.value})}
                  placeholder="E.g., What time on Friday?"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-medium focus:outline-none focus:border-purple-500"
                />
              </div>
              <div className="mb-8">
                <label className="block text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-2">When to auto-post</label>
                <input 
                  type="datetime-local" 
                  value={scheduledPoll.time}
                  onChange={e => setScheduledPoll({...scheduledPoll, time: e.target.value})}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-medium focus:outline-none focus:border-purple-500"
                />
              </div>
              <div className="flex gap-4">
                <button 
                  type="button" 
                  onClick={() => setShowScheduleModal(false)}
                  className="flex-1 py-3 rounded-full text-xs font-bold tracking-widest uppercase text-gray-500 hover:bg-gray-100 transition-colors">
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 py-3 rounded-full text-xs font-bold tracking-widest uppercase bg-purple-600 text-white hover:bg-purple-700 transition-colors shadow-lg">
                  Schedule
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
