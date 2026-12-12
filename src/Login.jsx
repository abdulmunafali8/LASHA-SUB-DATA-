import React, { useState } from 'react';
import { supabase } from '../supabaseClient';
import { MdEmail, MdLock, MdVisibility, MdVisibilityOff, MdArrowBack, MdHeadsetMic, MdPerson, MdPhone, MdFace } from 'react-icons/md';

export default function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // States don Login
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // States don Sign Up
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [phone, setPhone] = useState('');
  const [gender, setGender] = useState('Male');
  const [referral, setReferral] = useState('');

  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      if (isLogin) {
        // LOGIN
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      } else {
        // SIGN UP (Muna aika bayanan zuwa 'profiles' table)
        const { data: authData, error: authError } = await supabase.auth.signUp({ 
          email, 
          password,
          options: {
            data: {
              full_name: fullName,
              username: username,
              phone: phone,
              gender: gender,
              referral_code: referral
            }
          }
        });
        
        if (authError) throw authError;
        setMessage("An yi nasarar kirkirar asusu! Duba email dinka don tabbatarwa.");
      }
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col p-6 relative overflow-y-auto">
      
      <div className="absolute top-0 left-0 w-full h-64 bg-brand-dark rounded-b-[40px] -z-10"></div>

      <div className="flex justify-between items-center text-white pt-6 mb-8">
         <button><MdArrowBack className="text-2xl" /></button>
         <button className="flex items-center gap-1 text-xs bg-white/20 px-3 py-1 rounded-full">
            <MdHeadsetMic /> Live Chat
         </button>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-xl flex-1 border border-gray-100 mb-6">
        
        <h1 className="text-2xl font-black text-brand-dark mb-1 text-center">
          {isLogin ? 'Sign in' : 'Create Account'}
        </h1>
        <p className="text-xs text-gray-500 mb-6 text-center">
          {isLogin ? 'Welcome back! Enter your details.' : 'Join us today. Fill your details.'}
        </p>

        {message && (
          <div className="mb-4 text-xs p-3 rounded-lg bg-blue-50 text-brand-dark font-medium border border-blue-100 text-center">
            {message}
          </div>
        )}

        <form onSubmit={handleAuth} className="flex flex-col gap-4">
          
          {!isLogin && (
            <>
              <div>
                <label className="text-xs font-bold text-gray-600 mb-1 block">FULL NAME</label>
                <div className="flex items-center bg-gray-50 border border-gray-200 rounded-xl px-3 py-3">
                  <MdPerson className="text-gray-400 text-xl mr-3" />
                  <input type="text" placeholder="Enter full name" className="bg-transparent outline-none w-full text-sm" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-600 mb-1 block">SELECT GENDER</label>
                <div className="flex gap-4">
                  <label className="flex-1 flex items-center gap-2 bg-gray-50 border border-gray-200 p-3 rounded-xl cursor-pointer">
                    <input type="radio" name="gender" value="Male" checked={gender === 'Male'} onChange={(e) => setGender(e.target.value)} className="accent-brand-dark" /> Male
                  </label>
                  <label className="flex-1 flex items-center gap-2 bg-gray-50 border border-gray-200 p-3 rounded-xl cursor-pointer">
                    <input type="radio" name="gender" value="Female" checked={gender === 'Female'} onChange={(e) => setGender(e.target.value)} className="accent-brand-dark" /> Female
                  </label>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-600 mb-1 block">USERNAME</label>
                <div className="flex items-center bg-gray-50 border border-gray-200 rounded-xl px-3 py-3">
                  <MdFace className="text-gray-400 text-xl mr-3" />
                  <input type="text" placeholder="Choose username" className="bg-transparent outline-none w-full text-sm" value={username} onChange={(e) => setUsername(e.target.value)} required />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-600 mb-1 block">PHONE NUMBER</label>
                <div className="flex items-center bg-gray-50 border border-gray-200 rounded-xl px-3 py-3">
                  <MdPhone className="text-gray-400 text-xl mr-3" />
                  <input type="tel" placeholder="Phone number" className="bg-transparent outline-none w-full text-sm" value={phone} onChange={(e) => setPhone(e.target.value)} required />
                </div>
              </div>
            </>
          )}

          <div>
            <label className="text-xs font-bold text-gray-600 mb-1 block">EMAIL ADDRESS</label>
            <div className="flex items-center bg-gray-50 border border-gray-200 rounded-xl px-3 py-3">
              <MdEmail className="text-gray-400 text-xl mr-3" />
              <input type="email" placeholder="Enter email" className="bg-transparent outline-none w-full text-sm" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
          </div>

          {!isLogin && (
             <div>
             <label className="text-xs font-bold text-gray-600 mb-1 block">REFERRAL CODE (OPTIONAL)</label>
             <div className="flex items-center bg-gray-50 border border-gray-200 rounded-xl px-3 py-3">
               <span className="text-gray-400 text-xl mr-3">🎁</span>
               <input type="text" placeholder="Referral code" className="bg-transparent outline-none w-full text-sm" value={referral} onChange={(e) => setReferral(e.target.value)} />
             </div>
           </div>
          )}

          <div>
            <label className="text-xs font-bold text-gray-600 mb-1 block">PASSWORD</label>
            <div className="flex items-center bg-gray-50 border border-gray-200 rounded-xl px-3 py-3">
              <MdLock className="text-gray-400 text-xl mr-3" />
              <input type={showPassword ? "text" : "password"} placeholder="Enter password" className="bg-transparent outline-none w-full text-sm" value={password} onChange={(e) => setPassword(e.target.value)} required />
              <button type="button" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <MdVisibilityOff className="text-gray-400 text-xl" /> : <MdVisibility className="text-gray-400 text-xl" />}
              </button>
            </div>
          </div>

          <button type="submit" disabled={loading} className="mt-4 bg-brand-dark text-white font-bold py-3 rounded-xl shadow-lg hover:bg-blue-900 transition disabled:opacity-50">
            {loading ? 'Processing...' : (isLogin ? 'Login' : 'Create Account')}
          </button>
        </form>

        <p className="text-center text-sm text-gray-600 mt-6">
          {isLogin ? "Don't have an Account?" : "Already have an Account?"} 
          <button type="button" onClick={() => { setIsLogin(!isLogin); setMessage(''); }} className="text-brand-dark font-bold ml-1 hover:underline">
            {isLogin ? 'Sign up' : 'Sign in'}
          </button>
        </p>

      </div>
    </div>
  );
}
