import { Sparkles, CheckCircle2, Shield, Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function AuthPage({ onLogin }) {
  const navigate = useNavigate()
  const [isSignUp, setIsSignUp] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: 'arsh1232@gmail.com', password: 'arsh234@' })
  
  const handleSubmit = async (e) => {
    e.preventDefault()
    
    try {
      const endpoint = !isSignUp ? '/api/auth/login' : '/api/auth/register'
      const payload = !isSignUp 
        ? { email: formData.email, password: formData.password }
        : { name: formData.name, email: formData.email, password: formData.password }

      const response = await fetch(`http://localhost:5000${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })

      const data = await response.json()

      if (data.success) {
        onLogin(data.user)
        navigate('/dashboard')
      } else {
        alert(data.error || 'Authentication failed')
      }
    } catch (error) {
      console.error('Auth error:', error)
      alert('Could not connect to server')
    }
  }

  return (
    <div className="min-h-screen bg-[#fdfbf7] flex items-center justify-center p-4 lg:p-8 font-sans">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
        
        {/* Left Column */}
        <div className="bg-white rounded-[2.5rem] p-8 lg:p-12 shadow-sm w-full max-w-lg mx-auto lg:mr-0">
          <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-gray-500 uppercase mb-8">
            <Sparkles className="w-4 h-4 text-teal-600" />
            Premium Workspace
          </div>
          
          <h1 className="text-5xl lg:text-6xl font-black text-gray-900 leading-[1.1] tracking-tight mb-6">
            Plan smarter<br />with your<br />people.
          </h1>
          
          <p className="text-gray-500 text-base mb-10 leading-relaxed">
            A focused experience for schedule overlap, activity discovery, and fast group decisions with clean visual insights.
          </p>

          <div className="flex flex-col gap-4 mb-10">
            {[
              'Live overlap heatmap across your group',
              'Personalized recommendations by taste',
              'One-tap voting with clear outcomes'
            ].map(text => (
              <div key={text} className="flex items-center gap-4 bg-white border border-gray-100/80 rounded-2xl px-5 py-3.5 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)]">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                <span className="text-gray-600 text-sm font-medium">{text}</span>
              </div>
            ))}
          </div>

          <div className="bg-[#0B0F19] rounded-3xl p-6 text-white mb-8">
            <div className="flex items-center gap-2 text-gray-400 text-[10px] font-bold tracking-widest uppercase mb-3">
              <Shield className="w-3.5 h-3.5" /> Security
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              All sessions are encrypted and your workspace activity is protected by strict access controls.
            </p>
          </div>

          <div>
            <div className="flex items-center gap-2 text-gray-400 text-[10px] font-bold tracking-widest uppercase mb-4">
              <CheckCircle2 className="w-3.5 h-3.5" /> Quick Access
            </div>
            <div className="grid grid-cols-2 gap-4">
              <button className="flex flex-col items-start p-4 bg-white border border-gray-200 rounded-2xl hover:border-gray-300 transition-colors text-left group">
                <span className="font-semibold text-gray-900 text-sm mb-1 group-hover:text-teal-600 transition-colors">Demo user</span>
                <span className="text-gray-500 text-xs">Open the regular workspace</span>
              </button>
              <button className="flex flex-col items-start p-4 bg-white border border-gray-200 rounded-2xl hover:border-gray-300 transition-colors text-left group">
                <span className="font-semibold text-gray-900 text-sm mb-1 group-hover:text-teal-600 transition-colors">Demo admin</span>
                <span className="text-gray-500 text-xs">Jump into operations view</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="w-full max-w-md mx-auto lg:ml-0">
          <div className="bg-white rounded-[2.5rem] p-8 lg:p-10 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] relative">
            <div className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-2">
              Welcome to Gather
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2 tracking-tight">
              {isSignUp ? 'Create account' : 'Sign in'}
            </h2>
            <p className="text-gray-500 text-sm mb-8">
              {isSignUp ? 'Start planning smarter today.' : 'Continue to your group workspace.'}
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              {isSignUp && (
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name</label>
                  <input 
                    type="text" 
                    value={formData.name} 
                    onChange={(e) => setFormData({...formData, name: e.target.value})} 
                    placeholder="John Doe" 
                    className="w-full px-4 py-3 bg-[#f0f4f8] border border-transparent rounded-xl text-gray-900 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all outline-none" 
                    required={isSignUp} 
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email</label>
                <input 
                  type="email" 
                  value={formData.email} 
                  onChange={(e) => setFormData({...formData, email: e.target.value})} 
                  placeholder="you@email.com" 
                  className="w-full px-4 py-3 bg-[#e8eef3] border border-transparent rounded-xl text-gray-900 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all outline-none" 
                  required 
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Password</label>
                <div className="relative">
                  <input 
                    type={showPassword ? "text" : "password"} 
                    value={formData.password} 
                    onChange={(e) => setFormData({...formData, password: e.target.value})} 
                    placeholder="•••••••" 
                    className="w-full px-4 py-3 bg-[#e8eef3] border border-transparent rounded-xl text-gray-900 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all outline-none pr-12" 
                    required 
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                
                {!isSignUp && (
                  <div className="mt-2">
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-[11px] font-medium text-gray-400">Password strength</span>
                      <span className="text-[11px] font-bold text-gray-700">Fair</span>
                    </div>
                    <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-red-500 via-orange-400 to-emerald-500 w-[45%] rounded-full"></div>
                    </div>
                  </div>
                )}
              </div>

              <button 
                type="submit" 
                className="w-full py-3.5 bg-gradient-to-r from-teal-700 to-blue-600 text-white text-sm font-bold rounded-xl hover:shadow-lg hover:shadow-blue-500/30 hover:-translate-y-0.5 transition-all mt-6"
              >
                {isSignUp ? 'Create Account' : 'Sign In'}
              </button>
            </form>

            {!isSignUp && (
              <div className="grid grid-cols-2 gap-3 mt-4">
                <button className="w-full py-3 bg-teal-50/50 border border-teal-100 text-teal-700 text-sm font-semibold rounded-xl hover:bg-teal-50 transition-colors">
                  Planner account
                </button>
                <button className="w-full py-3 bg-white border border-gray-200 text-gray-600 text-sm font-semibold rounded-xl hover:bg-gray-50 transition-colors">
                  Admin account
                </button>
              </div>
            )}

            <div className="mt-8 text-center text-sm">
              <span className="text-gray-500">
                {isSignUp ? 'Already have an account? ' : 'New to WeekendPlanning? '}
              </span>
              <button 
                onClick={() => {
                  setIsSignUp(!isSignUp); 
                  setFormData({name:'', email:'', password:''})
                }} 
                className="text-emerald-600 font-bold hover:text-emerald-700 transition-colors"
              >
                {isSignUp ? 'Sign in' : 'Create one'}
              </button>
              {!isSignUp && (
                <span className="text-gray-400 ml-2 font-medium hover:text-gray-600 cursor-pointer transition-colors">
                  Explore preview
                </span>
              )}
            </div>
          </div>
        </div>
        
      </div>
    </div>
  )
}
