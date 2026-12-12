import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient'; // Lura: muna cikin src, don haka '../supabaseClient' ne
import Login from './Login';
import { 
  MdHome, MdHistory, MdHeadsetMic, MdPerson, MdNotifications, 
  MdDarkMode, MdVisibility, MdAdd, MdAccountBalance, MdCreditCard, 
  MdSecurity, MdPhoneAndroid, MdLanguage, MdTv, MdFlashOn, 
  MdLocalOffer, MdSync, MdSchool, MdGridOn, MdArrowBack, 
  MdSearch, MdTune, MdVerifiedUser, MdReceipt, MdChevronRight
} from 'react-icons/md';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [session, setSession] = useState(null);

  // Wannan yana duba ko mutum ya shiga (login)
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  // Idan babu session (mutum bai shiga ba), nuna Login
  if (!session) {
    return <Login />;
  }

  // Idan ya shiga, nuna Dashboard
  return (
    <div className="max-w-md mx-auto min-h-screen bg-gray-50 pb-20 relative shadow-2xl overflow-hidden">
      
      {/* HEADER */}
      <div className="flex justify-between items-center p-4 pt-8 bg-transparent">
        <div className="flex items-center gap-3">
          <img src="https://i.pravatar.cc/150?img=11" alt="User" className="w-10 h-10 rounded-full border-2 border-white shadow-sm" />
          <div>
            <p className="text-xs text-gray-500">Hello,</p>
            <h1 className="font-bold text-gray-800 flex items-center gap-1 text-sm">
              Alkasim <MdVerifiedUser className="text-orange-500 text-xs" />
            </h1>
          </div>
        </div>
        <div className="flex gap-2 text-brand-dark">
          <button className="p-2 bg-blue-100 rounded-full"><MdHeadsetMic /></button>
          <button className="p-2 bg-gray-200 rounded-full"><MdNotifications /></button>
          <button className="p-2 bg-gray-200 rounded-full"><MdDarkMode /></button>
        </div>
      </div>

      {/* DASHBOARD VIEW */}
      {activeTab === 'home' && (
        <div className="px-4 pb-4">
          {/* Balance Card */}
          <div className="bg-brand-dark text-white p-5 rounded-2xl shadow-lg relative overflow-hidden mt-2">
            <div className="relative z-10">
              <p className="text-xs text-blue-200 mb-1">Total balance:</p>
              <h2 className="text-3xl font-bold mb-4 flex items-center gap-2">
                ₦0.00 <MdVisibility className="text-lg cursor-pointer text-blue-300" />
              </h2>
              <div className="flex justify-between items-center text-xs text-blue-200 mt-6 border-t border-blue-800 pt-3">
                <p>PalmPay <span className="text-white font-mono tracking-widest text-sm">6669162645</span></p>
                <span className="bg-white/20 px-2 py-1 rounded text-[10px]">Copy</span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex justify-between mt-6 px-2">
            {[
              { name: 'Fund', icon: <MdAdd /> },
              { name: 'Transfer', icon: <MdAccountBalance /> },
              { name: 'Withdrawal', icon: <MdCreditCard /> },
              { name: 'History', icon: <MdHistory /> }
            ].map((item, idx) => (
              <div key={idx} className="flex flex-col items-center gap-2 cursor-pointer">
                <div className="w-12 h-12 bg-brand-dark text-white rounded-full flex items-center justify-center text-xl shadow-md hover:bg-blue-800 transition">
                  {item.icon}
                </div>
                <span className="text-[11px] text-gray-600 font-medium">{item.name}</span>
              </div>
            ))}
          </div>

          {/* Services Grid */}
          <div className="mt-8 bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
            <div className="grid grid-cols-4 gap-y-6">
              {[
                { name: 'Airtime', icon: <MdPhoneAndroid /> },
                { name: 'Data', icon: <MdLanguage />, hot: true },
                { name: 'TV Cable', icon: <MdTv /> },
                { name: 'Electric', icon: <MdFlashOn /> },
                { name: 'Coupons', icon: <MdLocalOffer /> },
                { name: 'Airtime to c...', icon: <MdSync /> },
                { name: 'Exam pins', icon: <MdSchool /> },
                { name: 'More', icon: <MdGridOn /> }
              ].map((service, index) => (
                <div key={index} className="flex flex-col items-center gap-2 relative cursor-pointer">
                  {service.hot && <span className="absolute -top-2 right-0 bg-red-500 text-white text-[8px] px-1.5 py-0.5 rounded-full font-bold">HOT</span>}
                  <div className="w-11 h-11 bg-brand-dark text-white rounded-xl flex items-center justify-center text-xl shadow-sm">
                    {service.icon}
                  </div>
                  <span className="text-[10px] text-gray-600 text-center leading-tight font-medium">{service.name}</span>
                </div>
              ))}
            </div>
          </div>
          
          {/* Banner */}
          <div className="mt-6 rounded-xl overflow-hidden shadow-sm bg-white p-4 flex justify-center items-center border border-gray-100">
             <h2 className="text-brand-dark font-black text-xl italic tracking-tighter">CENTENARY CONNECT</h2>
          </div>
        </div>
      )}

      {/* PROFILE VIEW */}
      {activeTab === 'profile' && (
        <div className="px-4 pb-4">
           <div className="flex items-center justify-between mb-6 mt-2">
             <button className="p-2 bg-gray-100 rounded-full"><MdArrowBack /></button>
             <h1 className="font-bold text-gray-600 text-xs tracking-widest">SETTINGS</h1>
             <button className="p-2 bg-gray-100 rounded-full text-brand-dark"><MdVerifiedUser /></button>
           </div>

           <div className="flex flex-col items-center mb-6">
             <div className="w-20 h-20 bg-brand-dark rounded-3xl flex items-center justify-center text-3xl text-white font-bold shadow-lg mb-4 border-4 border-white">L</div>
             <h2 className="font-bold text-xl flex items-center gap-2">Test account <MdVerifiedUser className="text-orange-500"/></h2>
             <p className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full mt-2 font-mono">FJACVV@GMAIL.COM</p>
           </div>

           <div className="flex gap-4 mb-6">
             <div className="flex-1 bg-gray-50 p-4 rounded-xl border border-gray-100">
               <div className="flex justify-between items-center mb-2">
                 <MdSecurity className="text-orange-500" />
                 <span className="text-[10px] font-bold text-orange-500">UNVERIFIED</span>
               </div>
               <p className="text-[10px] text-gray-400 mb-1">IDENTITY</p>
               <p className="font-bold text-gray-800">TIER 1</p>
             </div>
             <div className="flex-1 bg-gray-50 p-4 rounded-xl border border-gray-100">
               <div className="flex justify-between items-center mb-2">
                 <MdPerson className="text-brand-dark" />
                 <span className="text-[10px] font-bold text-brand-dark">ACTIVE</span>
               </div>
               <p className="text-[10px] text-gray-400 mb-1">USER ROLE</p>
               <p className="font-bold text-gray-800">SUBSCRIBER</p>
             </div>
           </div>

           <p className="text-[10px] font-bold text-gray-400 tracking-wider mb-3 ml-2">ACCOUNT & VERIFICATION</p>
           <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-6">
             {[
               { title: 'Account Verifications', desc: 'Currently at Tier 0. Tap to upgrade', icon: <MdSecurity /> },
               { title: 'Personal Information', desc: 'Manage your profile and mobile', icon: <MdPerson /> }
             ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 p-4 border-b border-gray-50 hover:bg-gray-50 cursor-pointer">
                  <div className="w-10 h-10 bg-blue-50 text-brand-dark rounded-full flex items-center justify-center text-xl">{item.icon}</div>
                  <div className="flex-1">
                    <h3 className="font-bold text-sm text-gray-800">{item.title}</h3>
                    <p className="text-[10px] text-gray-400">{item.desc}</p>
                  </div>
                  <MdChevronRight className="text-gray-300" />
                </div>
             ))}
           </div>

           <p className="text-[10px] font-bold text-gray-400 tracking-wider mb-3 ml-2">SERVICES & PREFERENCES</p>
           <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
             <div className="flex items-center gap-4 p-4 hover:bg-gray-50 cursor-pointer">
                <div className="w-10 h-10 bg-blue-50 text-brand-dark rounded-full flex items-center justify-center text-xl"><MdVerifiedUser /></div>
                <div className="flex-1">
                  <h3 className="font-bold text-sm text-gray-800">Upgrade to Agent</h3>
                </div>
                <MdChevronRight className="text-gray-300" />
             </div>
           </div>
        </div>
      )}

      {/* HISTORY VIEW */}
      {activeTab === 'history' && (
        <div className="px-4 pb-4">
          <div className="flex items-center gap-4 mb-6 mt-2">
            <button className="p-2 bg-gray-100 rounded-full"><MdArrowBack /></button>
            <h1 className="font-bold text-gray-800 flex-1 text-center">History</h1>
            <button className="p-2 bg-gray-100 rounded-full text-brand-dark"><MdReceipt /></button>
          </div>

          <div className="bg-brand-dark text-white p-5 rounded-2xl mb-6 shadow-md">
            <p className="text-xs text-blue-200">Total Balance</p>
            <h2 className="text-2xl font-bold mb-4">₦0.00</h2>
            <div className="flex justify-between text-[10px] text-blue-300 font-medium">
              <span className="text-green-400 border-b-2 border-green-400 pb-1">0 Successful</span>
              <span>0 Pending</span>
              <span>0 Failed</span>
            </div>
          </div>

          <div className="flex gap-2 mb-8">
            <div className="flex-1 bg-white border border-gray-200 rounded-xl flex items-center px-3 py-2 text-gray-400">
              <MdSearch className="text-xl" />
              <input type="text" placeholder="Search transactions..." className="bg-transparent outline-none ml-2 text-sm w-full" />
            </div>
            <button className="bg-brand-dark text-white p-3 rounded-xl shadow-md"><MdTune /></button>
          </div>

          <div className="flex flex-col items-center justify-center mt-10 text-center">
            <div className="w-16 h-16 bg-blue-50 text-brand-dark rounded-full flex items-center justify-center mb-4 text-2xl">
              <MdReceipt />
            </div>
            <h3 className="font-bold text-gray-800">No Transactions Found</h3>
            <p className="text-xs text-gray-500 mt-1 mb-6 px-8">There are no transaction records matching your current filter criteria.</p>
            <button className="bg-gray-100 text-gray-700 px-6 py-2 rounded-full text-xs font-bold border border-gray-200">↻ Reset All Filters</button>
          </div>
        </div>
      )}

      {/* BOTTOM NAVIGATION */}
      <div className="absolute bottom-0 w-full bg-white border-t border-gray-200 flex justify-around py-3 px-2 rounded-t-2xl shadow-[0_-5px_10px_rgba(0,0,0,0.05)]">
        {[
          { id: 'home', name: 'Home', icon: <MdHome /> },
          { id: 'services', name: 'Services', icon: <MdGridOn /> },
          { id: 'history', name: 'History', icon: <MdHistory /> },
          { id: 'support', name: 'Support', icon: <MdHeadsetMic /> },
          { id: 'profile', name: 'Me', icon: <MdPerson /> }
        ].map((tab) => (
          <button 
            key={tab.id} 
            onClick={() => setActiveTab(tab.id)}
            className={`flex flex-col items-center w-16 transition-colors ${activeTab === tab.id ? 'text-brand-dark' : 'text-gray-400'}`}
          >
            <span className="text-2xl mb-1">{tab.icon}</span>
            <span className={`text-[9px] ${activeTab === tab.id ? 'font-bold' : 'font-medium'}`}>{tab.name}</span>
          </button>
        ))}
      </div>

    </div>
  );
}
