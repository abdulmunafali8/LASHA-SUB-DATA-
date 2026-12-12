import React, { useState } from 'react';
import { supabase } from '../supabaseClient';
import { MdEmail, MdLock, MdVisibility, MdVisibilityOff, MdArrowBack, MdHeadsetMic } from 'react-icons/md';

export default function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        alert("An shiga cikin nasara!");
        // Nan zaka iya tura shi Dashboard daga baya
      } else {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        setMessage("An aika maka da email don tabbatar da asusunka!");
      }
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col p-6 relative overflow-hidden">
      
      {/* Blue Background Shape */}
      <div className="absolute top-0 left-0 w-full h-64 bg-brand-dark rounded-b-[40px] -z-10"></div>

      {/* Header */}
      <div className="flex justify-between items-center text-white pt-6 mb-8">
         <button><MdArrowBack className="text-2xl" /></button>
         <button className="flex items-center gap-1 text-xs bg-white/20 px-3 py-1 rounded-full">
            <MdHeadsetMic /> Live Chat
         </button>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-xl flex-1 flex flex-col justify-center border border-gray-100">
        
        <h1 className="text-2xl font-black text-brand-dark mb-1">
          {isLogin ? 'Sign in' : 'Create Account'}
        </h1>
        <p className="text-xs text-gray-500 mb-6">
          {isLogin ? 'Welcome back! Enter your details to continue.' : 'Join us today. Enter your details to register.'}
        </p>

        {message && (
          <div className="mb-4 text-xs p-3 rounded-lg bg-blue-50 text-brand-dark font-medium border border-blue-100">
            {message}
          </div>
        )}

        <form onSubmit={handleAuth} className="flex flex-col gap-4">
          
          {/* Email Input */}
          <div>
            <label className="text-xs font-bold text-gray-600 mb-1 block">Email Address</label>
            <div className="flex items-center bg-gray-50 border border-gray-200 rounded-xl px-3 py-3 focus-within:border-brand-dark focus-within:ring-1 focus-within:ring-brand-dark transition">
              <MdEmail className="text-gray-400 text-xl mr-3" />
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-transparent outline-none w-full text-sm text-gray-800"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Password Input */}
          <div>
            <label className="text-xs font-bold text-gray-600 mb-1 block">Password</label>
            <div className="flex items-center bg-gray-50 border border-gray-200 rounded-xl px-3 py-3 focus-within:border-brand-dark focus-within:ring-1 focus-within:ring-brand-dark transition">
              <MdLock className="text-gray-400 text-xl mr-3" />
              <input 
                type={showPassword ? "text" : "password"} 
                placeholder="Enter your password" 
                className="bg-transparent outline-none w-full text-sm text-gray-800"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button type="button" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <MdVisibilityOff className="text-gray-400 text-xl" /> : <MdVisibility className="text-gray-400 text-xl" />}
              </button>
            </div>
          </div>

          {/* Remember Me & Forgot Password */}
          <div className="flex justify-between items-center text-xs mt-1">
            <label className="flex items-center gap-2 text-gray-600 font-medium cursor-pointer">
              <input type="checkbox" className="accent-brand-dark w-4 h-4 rounded" /> Remember Me
            </label>
            <a href="#" className="text-brand-dark font-bold hover:underline">Forgot Password?</a>
          </div>

          {/* Submit Button */}
          <button 
            type="submit" 
            disabled={loading}
            className="mt-4 bg-brand-dark text-white font-bold py-3 rounded-xl shadow-lg hover:bg-blue-900 transition disabled:opacity-50"
          >
            {loading ? 'Processing...' : (isLogin ? 'Login' : 'Sign Up')}
          </button>
        </form>

        {/* Toggle Login/Sign Up */}
        <p className="text-center text-sm text-gray-600 mt-6">
          {isLogin ? "Don't have an Account?" : "Already have an Account?"} 
          <button 
            type="button"
            onClick={() => { setIsLogin(!isLogin); setMessage(''); }} 
            className="text-brand-dark font-bold ml-1 hover:underline"
          >
            {isLogin ? 'Sign up' : 'Sign in'}
          </button>
        </p>

      </div>
    </div>
  );
}
